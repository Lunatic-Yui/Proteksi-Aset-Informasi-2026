const express = require('express');
const fs = require('fs');
const path = require('path');

const port = 4000;
const app = express();

const users = JSON.parse(fs.readFileSync(path.join(__dirname, 'db', 'users.json'), 'utf8'));
const FLAG = fs.readFileSync(path.join(__dirname, 'flag.txt'), 'utf8').trim();

const TEMPLATES = {
  login: fs.readFileSync(path.join(__dirname, 'views', 'login.html'), 'utf8'),
  note: fs.readFileSync(path.join(__dirname, 'views', 'note.html'), 'utf8'),
  book: fs.readFileSync(path.join(__dirname, 'views', 'book.html'), 'utf8')
};

function render(templateName, replacements = {}) {
  let html = TEMPLATES[templateName];
  for (const [key, value] of Object.entries(replacements)) {
    html = html.split(`{{${key}}}`).join(value);
  }
  return html;
}

let entries = [];

const AUTO_CLEAR_MS = 30 * 1000;
setInterval(() => {
  entries = [];
  console.log(`[auto-clean] Semua entry direset (tiap ${AUTO_CLEAR_MS / 1000} detik)`);
}, AUTO_CLEAR_MS);

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

function parseCookies(req) {
  const header = req.headers.cookie || '';
  const out = {};
  header.split(';').forEach(part => {
    const [k, ...v] = part.trim().split('=');
    if (k) out[k] = decodeURIComponent(v.join('='));
  });
  return out;
}

function requireLogin(req, res, next) {
  const cookies = parseCookies(req);
  const username = cookies.user;
  if (username && users[username] !== undefined) {
    req.username = username;
    next();
  } else {
    res.redirect('/login');
  }
}

app.get('/', (req, res) => res.redirect('/note'));

app.get('/login', (req, res) => {
  const errorHtml = req.query.error ? '<p class="error">Username atau password salah.</p>' : '';
  res.send(render('login', { ERROR: errorHtml }));
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (users[username] !== undefined && users[username] === password) {
    res.setHeader('Set-Cookie', `user=${encodeURIComponent(username)}; Path=/`);
    res.redirect('/note');
  } else {
    res.redirect('/login?error=1');
  }
});

app.get('/logout', (req, res) => {
  res.setHeader('Set-Cookie', 'user=; Path=/; Max-Age=0');
  res.redirect('/login');
});

app.get('/note', requireLogin, (req, res) => {
  res.send(render('note', { USERNAME: req.username }));
});

app.post('/note', requireLogin, (req, res) => {
  const text = (req.body.text || '').trim();
  if (text) {
    entries.push({ username: req.username, text });
  }
  res.redirect('/note');
});

app.get('/book', requireLogin, (req, res) => {
  const entriesHtml = entries.map(e => {
    const isVictim = e.username !== req.username;
    const rendered = isVictim
      ? e.text.replace(/alert\s*\(\s*(['"`]?).*?\1\s*\)/i, `alert('${FLAG}')`)
      : e.text;
    return `<div class="entry"><div class="author">${e.username}</div>${rendered}</div>`;
  }).join('');

  res.send(render('book', { USERNAME: req.username, ENTRIES: entriesHtml }));
});

app.listen(port, () => {
  console.log(`When the Journey Come From the Book: http://localhost:${port}`);
});