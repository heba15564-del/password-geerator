// العناصر من الـ DOM
const passwordBox = document.getElementById("password");
const generateBtn = document.getElementById("generate");
const copyBtn = document.getElementById("copy");

// الحروف والأرقام والرموز
const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+[]{}<>?";

function generatePassword() {
  let password = "";
  let length = 12; // طول الباسورد
  for (let i = 0; i < length; i++) {
    let randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }
  passwordBox.value = password;
}

function copyPassword() {
  if (passwordBox.value === "") {
    alert("Generate a password first!");
    return;
  }
  navigator.clipboard.writeText(passwordBox.value);
  alert("Password copied to clipboard!");
}

// الأحداث
generateBtn.addEventListener("click", generatePassword);
copyBtn.addEventListener("click", copyPassword);