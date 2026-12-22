import { getAdminSession, loginAdmin } from "./services/auth.js";

const form = document.querySelector("#admin-login-form");
const usernameInput = document.querySelector("#admin-username");
const passwordInput = document.querySelector("#admin-password");
const errorMessage = document.querySelector("#admin-login-error");
const submitButton = document.querySelector("#admin-login-submit");
const togglePassword = document.querySelector("#toggle-password");
const EMAIL_ADDRESS = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
}

togglePassword.addEventListener("click", () => {
  const showPassword = passwordInput.type === "password";
  passwordInput.type = showPassword ? "text" : "password";
  togglePassword.textContent = showPassword ? "Hide" : "Show";
  togglePassword.setAttribute("aria-label", showPassword ? "Hide password" : "Show password");
  togglePassword.setAttribute("aria-pressed", String(showPassword));
});

form.addEventListener("submit", async event => {
  event.preventDefault();
  errorMessage.hidden = true;

  const username = usernameInput.value.trim().toLowerCase();
  const password = passwordInput.value;
  if (!username || !password) {
    showError("Enter your IDS administrator username and password.");
    return;
  }
  if (username.includes("@") && !EMAIL_ADDRESS.test(username)) {
    showError("Enter an email address in the format name@example.com, or use your username.");
    usernameInput.focus();
    return;
  }

  submitButton.disabled = true;
  submitButton.querySelector("span").textContent = "Signing in…";
  try {
    await loginAdmin(username, password);
    passwordInput.value = "";
    window.location.replace("/admin/index.html");
  } catch (error) {
    showError(error instanceof Error ? error.message : "Could not sign in. Please try again.");
    passwordInput.value = "";
    passwordInput.focus();
  } finally {
    submitButton.disabled = false;
    submitButton.querySelector("span").textContent = "Sign in to IDS Admin";
  }
});

getAdminSession()
  .then(session => {
    if (session?.account?.role === "ids_admin") {
      window.location.replace("/admin/index.html");
    } else {
      usernameInput.focus();
    }
  })
  .catch(error => showError(error instanceof Error ? error.message : "Could not verify the sign-in service."));
