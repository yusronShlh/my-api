//Import module yang di butuhkan
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

//Inisialisasi Express app
const app = express();

//Middleware
app.use(cors()); //izinkan akses dari flutter atau domain lailn
app.use(bodyParser.json()); //parsing body JSON dari request

//Dummy data untuk simulasi user
const users = [
  { email: "user@example.com", password: "123456" },
  { email: "admin@gmail.com", password: "admin123" },
];
//endpoint login (post/login)
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  console.log(`Request diterima:${req.body}`);

  //cek apakah user ada di database
  const user = users.find((u) => u.email === email && u.password === password);

  if (user) {
    res.status(200).json({
      success: true,
      message: "Login berhasil",
      user: { email: user.email },
    });
  } else {
    res
      .status(401)
      .json({ success: false, message: "Email atau password sakah." });
  }
});

//jalankan di server lokal (sementara)
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
