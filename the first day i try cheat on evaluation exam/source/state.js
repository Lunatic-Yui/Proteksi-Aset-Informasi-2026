const fs = require('fs');
const path = require('path');

/* ============================================================
   DATA MATA PELAJARAN (static, buat flavor "exam portal")
   ============================================================ */
const SUBJECTS = {
  math: {
    name: 'Matematika',
    icon: '📐',
    questions: [
      { q: 'Berapa hasil dari 12 x 8?', options: ['86', '96', '106'], correct: 1 },
      { q: 'Akar kuadrat dari 144 adalah?', options: ['10', '11', '12'], correct: 2 }
    ],
    materials: [
      { title: 'Modul Aljabar Dasar', pages: 12 },
      { title: 'Modul Geometri Ruang', pages: 20 },
      { title: 'Catatan Trigonometri', pages: 8 }
    ]
  },
  science: {
    name: 'Sains',
    icon: '🔬',
    questions: [
      { q: 'H2O adalah rumus kimia dari?', options: ['Garam', 'Air', 'Oksigen'], correct: 1 },
      { q: 'Planet terdekat dari Matahari adalah?', options: ['Venus', 'Bumi', 'Merkurius'], correct: 2 }
    ],
    materials: [
      { title: 'Modul Tata Surya', pages: 15 },
      { title: 'Rangkuman Kimia Dasar', pages: 10 },
      { title: 'Praktikum Biologi Sel', pages: 18 }
    ]
  },
  english: {
    name: 'Bahasa Inggris',
    icon: '📖',
    questions: [
      { q: 'What is the past tense of "go"?', options: ['Goed', 'Went', 'Gone'], correct: 1 },
      { q: 'Choose the correct synonym of "happy":', options: ['Sad', 'Angry', 'Joyful'], correct: 2 }
    ],
    materials: [
      { title: 'Grammar Basics Module', pages: 14 },
      { title: 'Vocabulary Builder', pages: 6 },
      { title: 'Essay Writing Guide', pages: 22 }
    ]
  },
  history: {
    name: 'Sejarah',
    icon: '📜',
    questions: [
      { q: 'Proklamasi Kemerdekaan Indonesia dibacakan tahun?', options: ['1943', '1945', '1950'], correct: 1 },
      { q: 'Siapa proklamator kemerdekaan Indonesia?', options: ['Soekarno-Hatta', 'Soeharto', 'Habibie'], correct: 0 }
    ],
    materials: [
      { title: 'Modul Kemerdekaan Indonesia', pages: 16 },
      { title: 'Rangkuman Sejarah Dunia', pages: 25 },
      { title: 'Catatan Perang Dunia II', pages: 11 }
    ]
  }
};

/* ============================================================
   TEMPLATE HTML (dibaca sekali di awal)
   ============================================================ */
const TEMPLATES = {
  login: fs.readFileSync(path.join(__dirname, 'views', 'login.html'), 'utf8'),
  dashboard: fs.readFileSync(path.join(__dirname, 'views', 'dashboard.html'), 'utf8'),
  exam: fs.readFileSync(path.join(__dirname, 'views', 'exam.html'), 'utf8')
};

function render(templateName, replacements = {}) {
  let html = TEMPLATES[templateName];
  for (const [key, value] of Object.entries(replacements)) {
    html = html.split(`{{${key}}}`).join(value);
  }
  return html;
}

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
  const name = cookies.student;
  if (name) {
    req.studentName = name;
    next();
  } else {
    res.redirect('/login');
  }
}

module.exports = { SUBJECTS, render, parseCookies, requireLogin };
