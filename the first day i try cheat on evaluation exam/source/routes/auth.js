const express = require('express');
const router = express.Router();
const { render } = require('../state');

router.get('/login', (req, res) => {
  res.send(render('login', {}));
});

router.post('/login', (req, res) => {
  const name = (req.body.name || '').trim();
  if (!name) {
    return res.redirect('/login');
  }
  res.setHeader('Set-Cookie', `student=${encodeURIComponent(name)}; Path=/`);
  res.redirect('/dashboard');
});

router.get('/logout', (req, res) => {
  res.setHeader('Set-Cookie', 'student=; Path=/; Max-Age=0');
  res.redirect('/login');
});

module.exports = router;
