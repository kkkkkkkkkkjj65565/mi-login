const form = document.getElementById("login-form");
const registerBtn = document.getElementById("register-btn");
const message = document.getElementById("message");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = form.username.value.trim();
  const password = form.password.value;

  if (!username || !password) {
    message.textContent = "Completa ambos campos para iniciar sesión.";
    return;
  }

  message.textContent = `Iniciando sesión como ${username}...`;
});

registerBtn.addEventListener("click", () => {
  message.textContent = "Abriendo formulario de registro...";
  // Aquí puedes redirigir a otra página con: window.location.href = "registro.html";
});