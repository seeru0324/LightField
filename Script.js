function showLogin() {
  document.getElementById("form").innerHTML = `
    <input id="loginId" placeholder="아이디"><br>
    <input id="loginPw" type="password" placeholder="비밀번호"><br>
    <button onclick="login()">로그인하기</button>
  `;
}

function showRegister() {
  document.getElementById("form").innerHTML = `
    <input id="regId" placeholder="아이디"><br>
    <input id="regPw" type="password" placeholder="비밀번호"><br>
    <input id="regNick" placeholder="닉네임"><br>
    <button onclick="register()">회원가입하기</button>
  `;
}

function register() {
  let data = {
    id: document.getElementById("regId").value,
    pw: document.getElementById("regPw").value,
    nick: document.getElementById("regNick").value
  };
  fetch("/register", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data)
  })
    .then(res => res.text())
    .then(msg => alert(msg));
}

function login() {
  let data = {
    id: document.getElementById("loginId").value,
    pw: document.getElementById("loginPw").value
  };
  fetch("/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data)
  })
    .then(res => res.text())
    .then(msg => alert(msg));
}
