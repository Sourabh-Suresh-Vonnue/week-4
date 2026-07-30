function init() {
  const savedTheme = localStorage.getItem("theme");

  let darkModeBtn = document.getElementById("dark-mode-btn");
  if (savedTheme == "dark") {
    document.body.setAttribute("data-theme", "dark");
    if (darkModeBtn) darkModeBtn.setAttribute("aria-pressed", true);
  } else {
    document.body.setAttribute("data-theme", "light");
    if (darkModeBtn) darkModeBtn.setAttribute("aria-pressed", false);
  }

  // function darkMode() {
  //   let newTheme = "dark";
  //   let newText = "Light Mode";
  //   const currTheme = document.body.getAttribute("data-theme");
  //   let toggleBtn = document.getElementById("dark-mode-btn");
  //   let ariaPressed = true;

  //   if (currTheme == "dark") {
  //     newTheme = "light";
  //     newText = "Dark Mode";
  //     ariaPressed = false;
  //   }
  //   document.body.setAttribute("data-theme", newTheme);
  //   localStorage.setItem("theme", newTheme);
  //   if (!toggleBtn) return;
  //   toggleBtn.innerText = newText;
  //   toggleBtn.setAttribute("aria-pressed", ariaPressed);
  // }
  // if (darkModeBtn) darkModeBtn.addEventListener("click", darkMode);
}

module.exports = { init };
