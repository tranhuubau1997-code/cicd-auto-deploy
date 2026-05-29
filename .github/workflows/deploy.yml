const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>CI/CD Auto Deploy</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: #f4f6f8;
          text-align: center;
          padding-top: 100px;
        }
        .card {
          background: white;
          padding: 40px;
          margin: auto;
          width: 500px;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        h1 {
          color: #2563eb;
        }
        p {
          color: #333;
          font-size: 18px;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>CI/CD Auto Deploy Project</h1>
        <p>Ứng dụng đã được deploy tự động lên AWS EC2 bằng GitHub Actions.</p>
        <p>Docker + GitHub Actions + AWS EC2</p>
      </div>
    </body>
    </html>
  `);
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});