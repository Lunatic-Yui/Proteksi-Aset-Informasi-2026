const express = require('express');
const router = express.Router();
const { render, requireLogin, SUBJECTS } = require('../state');

router.get('/dashboard', requireLogin, (req, res) => {
  const cardsHtml = Object.entries(SUBJECTS).map(([id, subject]) => `
    <a class="subject-card" href="/exam/${id}">
      <span class="icon">${subject.icon}</span>
      <span class="name">${subject.name}</span>
    </a>
  `).join('');

  res.send(render('dashboard', {
    STUDENT_NAME: req.studentName,
    SUBJECT_CARDS: cardsHtml
  }));
});

module.exports = router;
