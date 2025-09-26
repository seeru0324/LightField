const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());
app.use(express.static(__dirname)); // index.html, script.js 제공

let users = {};
if (fs.existsSync("users.json")) {
  users = JSON.parse(fs.readFileSync("users.json"));
}

// 회원가입
app.post("/register", (req, res) => {
  const { id, pw, nick } = req.body;
  if (users[id]) return res.send("이미 존재하는 아이디!");
  users[id] = { pw, nick };
  fs.writeFileSync("users.json", JSON.stringify(users));
  res.send("회원가입 성공!");
});

// 로그인
app.post("/login", (req, res) => {
  const { id, pw } = req.body;
  if (!users[id]) return res.send("없는 아이디!");
  if (users[id].pw !== pw) return res.send("비밀번호 틀림!");
  res.send(`로그인 성공! ${users[id].nick}님 환영합니다!`);
});

app.listen(3000, () => console.log("서버 실행 중: http://localhost:3000"));
