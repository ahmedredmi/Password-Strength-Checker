function checkPassword() {
  const password = document.getElementById("passwordInput").value.trim();
  const result = document.getElementById("result");

  const isStrong = (
    password.length >= 8 &&
    /\d/.test(password) &&           // At least one digit
    /[A-Z]/.test(password) &&        // At least one uppercase letter
    /[!@#$%^&*]/.test(password)      // At least one special character (added '!' for more flexibility)
  );

  if (isStrong) {
    result.textContent = "✅ Correct! You have a strong password.";
    result.className = "result success";
  } else {
    result.textContent = "❌ Try again! Your password is weak.";
    result.className = "result error";
  }
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");
  const icon = document.getElementById("toggleMode");
  icon.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
}

function refreshPage() {
  location.reload();
}

function applySystemTheme() {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (prefersDark) {
    document.body.classList.add("dark");
    document.getElementById("toggleMode").textContent = "☀️";
  } else {
    document.body.classList.remove("dark");
    document.getElementById("toggleMode").textContent = "🌙";
  }
}

// Call it on page load
applySystemTheme();
