const nodemailer = require('nodemailer');

// vercel側でサーバレス関数として自動認識
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();

  const { name, mail, message } = req.body;
  if (!name || !mail || !message) {
    return res.status(400).json({ error: '入力不足' });
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: 'achira0422@gmail.com',
    subject: 'ポートフォリオ コンタクトフォーム',
    text: `氏名：${name} メール：${mail} 本文：${message}`,
  });

  res.json({ ok: true });
};
