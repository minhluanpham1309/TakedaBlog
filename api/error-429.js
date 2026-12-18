// TC-2.4: Start URL trả về 429 Too Many Requests
// URL: https://takeda-blog.vercel.app/test/429  (rewrite trong vercel.json)
// Trang có sẵn link nội bộ để kiểm tra crawler KHÔNG đi theo các link này.

module.exports = function handler(req, res) {
  res.statusCode = 429;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Retry-After', '60');
  res.end(`<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>429 Too Many Requests</title>
  <style>
    body { font-family: sans-serif; max-width: 640px; margin: 80px auto; padding: 0 20px; color: #222; }
    h1 { font-size: 2.4rem; margin: 0 0 8px; color: #85310c; }
    p { color: #555; line-height: 1.7; }
    ul { padding-left: 20px; }
    li { margin: 6px 0; }
    a { color: #85310c; }
  </style>
</head>
<body>
  <h1>429 Too Many Requests</h1>
  <p>リクエストが多すぎます。60秒後に再度お試しください。</p>

  <p>テスト用リンク（クローラーはこれらのページにリクエストしてはいけません）:</p>
  <ul>
    <li><a href="/index.html">/index.html</a></li>
    <li><a href="/about.html">/about.html</a></li>
    <li><a href="/Portfolio.html">/Portfolio.html</a></li>
    <li><a href="/event/detail/?id=50off">/event/detail/?id=50off</a></li>
    <li><a href="/event/detail/?id=ehime">/event/detail/?id=ehime</a></li>
  </ul>
</body>
</html>`);
};
