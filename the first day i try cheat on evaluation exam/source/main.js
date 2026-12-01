const express = require('express');
const path = require('path');

const app = express();
const port = 5000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => res.redirect('/dashboard'));

app.use(require('./routes/auth'));
app.use(require('./routes/dashboard'));
app.use(require('./routes/exam'));

app.listen(port, () => {
  console.log(`Evaluation Exam Portal jalan di http://localhost:${port}`);
});
