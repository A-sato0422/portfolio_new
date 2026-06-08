// ローカルでの操作確確認用

require('dotenv').config({ path: '.env.local' });
const path = require('path');
const express = require('express');
const nodemailer = require('nodemailer');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('src'));
app.use(express.static('.'));
app.use(express.static(path.join(__dirname, '..')));

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/src/index.html');
});

app.post('/api/send-mail', async (req, res) => {
  const { name, mail, message } = req.body;
  if (!name || !mail || !message) {
    return res.status(400).json({ error: '入力不足' });
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: 'achira0422@gmail.com',
      subject: 'ポートフォリオ コンタクトフォーム',
      text: `氏名：${name} メール：${mail} 本文：${message}`,
    });
    res.json({ ok: true });
  } catch (err) {
    console.error('sendMail error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
  console.log('SMTP_USER:', process.env.SMTP_USER);
  console.log('SMTP_PASS:', process.env.SMTP_PASS ? '設定済み' : '未設定');
});
