(function () {
  "use strict";

  if (sessionStorage.getItem("hisihub-auth") === "granted") {
    return;
  }

  document.body.style.overflow = "hidden";

  var style = document.createElement("style");
  style.textContent =
    ".hisihub-auth-backdrop{position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;padding:24px;background:#eef4f3;font-family:Arial,sans-serif}.hisihub-auth-card{width:min(360px,100%);box-sizing:border-box;padding:32px;border:1px solid #d2dfdc;border-radius:12px;background:#fff;box-shadow:0 16px 40px rgba(20,44,66,.12)}.hisihub-auth-card h1{margin:0 0 8px;color:#142c42;font-size:24px}.hisihub-auth-card p{margin:0 0 20px;color:#526676}.hisihub-auth-card label{display:block;margin-bottom:8px;color:#142c42;font-weight:700}.hisihub-auth-card input{box-sizing:border-box;width:100%;height:44px;padding:10px 12px;border:1px solid #9fb0b7;border-radius:6px;font-size:16px}.hisihub-auth-card button{width:100%;height:44px;margin-top:12px;border:0;border-radius:6px;background:#0077a7;color:#fff;font-size:16px;font-weight:700;cursor:pointer}.hisihub-auth-card button:hover{background:#00658f}.hisihub-auth-error{min-height:20px;margin:10px 0 0!important;color:#b42318!important}";
  document.head.appendChild(style);

  var backdrop = document.createElement("div");
  backdrop.className = "hisihub-auth-backdrop";
  backdrop.innerHTML =
    '<section class="hisihub-auth-card" role="dialog" aria-modal="true" aria-labelledby="hisihub-auth-title">' +
    '<h1 id="hisihub-auth-title">HISIHUB</h1>' +
    '<p>Enter the password to view this website.</p>' +
    '<form><label for="hisihub-password">Password</label>' +
    '<input id="hisihub-password" type="password" autocomplete="current-password" required>' +
    '<button type="submit">View website</button><p class="hisihub-auth-error" aria-live="polite"></p></form>' +
    "</section>";
  document.body.appendChild(backdrop);

  var input = document.getElementById("hisihub-password");
  var error = backdrop.querySelector(".hisihub-auth-error");
  input.focus();

  backdrop.querySelector("form").addEventListener("submit", function (event) {
    event.preventDefault();
    if (input.value === "hisihub") {
      sessionStorage.setItem("hisihub-auth", "granted");
      backdrop.remove();
      document.body.style.overflow = "";
    } else {
      error.textContent = "Incorrect password.";
      input.select();
    }
  });
})();
