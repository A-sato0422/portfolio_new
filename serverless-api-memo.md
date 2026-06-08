# PHP → Vercel サーバーレスAPI 変更メモ

## なぜ変更したか
PHPのメール送信（`mb_send_mail`）はサーバーにPHP環境が必要。Vercelはそれを持たないため、Node.js（nodemailer）に移行した。

---

## サーバーレスAPIとは
- サーバーは存在する（Vercel側）が、**自分で管理しなくていい**
- リクエストが来たときだけ起動・処理が終わったら消える
- 常時起動のサーバー（`server.js`のようなもの）が不要になる

---

## Vercelのサーバーレス関数のルール
- `/api/` フォルダにファイルを置くだけで自動的にAPIとして認識される
- ファイル名がそのままURLになる（例：`api/send-mail.js` → `/api/send-mail`）
- `module.exports = async (req, res) => {}` の形式で書く
- Node.jsで動くので `process.env` や npmパッケージが使える

---

## フロントとの繋ぎ方（Ajax通信）
- `main.js`（ブラウザ）から `$.post()` でAPIを呼ぶ
- ページ遷移なしに裏で通信できる（= Ajax）
- `$.post()` はjQueryのショートカットで、内部的にXMLHttpRequestを使用

---

## 環境変数の扱い
- SMTP_PASSなどの秘密情報は `.env.local` に保存
- サーバー側（Node.js）は `process.env.○○` で読み込む
- ブラウザ側のJSには絶対に渡さない（ソースコードが誰でも見られるため）
- `.env.local` は必ず `.gitignore` に追加してgit管理外にする

---

## ローカル確認の方法
| コマンド | 用途 |
|---------|------|
| `npm run dev`（=`node server.js`）| 手軽な動作確認 |
| `vercel dev` | 本番環境に近い再現確認 |
