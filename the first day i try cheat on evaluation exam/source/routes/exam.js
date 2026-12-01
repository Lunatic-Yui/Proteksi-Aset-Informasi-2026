const express = require('express');
const router = express.Router();
const { render, parseCookies, SUBJECTS } = require('../state');

// Sengaja TIDAK pakai requireLogin: halaman exam harus bisa diakses
// langsung lewat link (termasuk oleh admin bot yang tidak pernah login).
router.get('/exam/:subjectId', (req, res) => {
  const cookies = parseCookies(req);
  req.studentName = cookies.student || 'Tamu';

  const subject = SUBJECTS[req.params.subjectId];
  if (!subject) {
    return res.status(404).send('Mata pelajaran tidak ditemukan.');
  }

  const questionsHtml = subject.questions.map((item, i) => `
    <div class="question">
      <p><b>${i + 1}. ${item.q}</b></p>
      ${item.options.map((opt, j) => `
        <label class="option">
          <input type="radio" name="q${i}" value="${j}"> ${opt}
        </label>
      `).join('')}
    </div>
  `).join('');

  // Jawaban kunci dikirim ke client buat scoring sisi browser (cuma flavor, bukan bagian vuln)
  const answerKey = subject.questions.map(q => q.correct);

  res.send(render('exam', {
    STUDENT_NAME: req.studentName,
    SUBJECT_NAME: subject.name,
    SUBJECT_ICON: subject.icon,
    QUESTIONS: questionsHtml,
    ANSWER_KEY: JSON.stringify(answerKey),
    TOTAL_QUESTIONS: subject.questions.length,
    MATERIALS: JSON.stringify(subject.materials)
  }));
});

module.exports = router;
