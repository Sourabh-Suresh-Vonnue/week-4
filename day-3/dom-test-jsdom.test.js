const { accordion } = require("./accordion");
const { FormValidator, rules } = require("./form-validator");
const { navDrawerInit } = require("./nav-drawer");

document.body.innerHTML = "<div id='app'></div>";
beforeEach(() => {
  document.body.innerHTML = "<div id='app'></div>";
});

describe("form validator", () => {
  const app = document.getElementById("app");
  let form = null;
  let registerationRules;
  beforeEach(() => {
    app.innerHTML = `<form id='form'>
        <fieldset>
          <legend>Personal Details</legend>
          <label for="name">Name *: </label>
          <input type="text" id="name" name="name" required /> <span class="field-error"></span>
          <br /><br />
          <label for="email">Email *: </label>
          <input type="email" id="email" name="email" required /> <span class="field-error"></span>
          <br /><br />
          <label for="phone">Phone: </label>
          <input type="tel" id="phone" name="phone" /> <br /><br />
          <label for="age">Age: </label>
          <input type="number" name="age" id="age" min="1" /> <span class="field-error"></span>
          <br /><br />
          <label for="dob">Date Of Birth: </label>
          <input type="date" name="dob" id="dob" />
        </fieldset>

        <fieldset>
          <legend>Account</legend>
          <label for="username">User Name *: </label>
          <input type="text" id="username" name="username" pattern="[A-Za-z0-9_]{3,20}" required />
          <span class="field-error"></span> <br /><br />
          <label for="password">Password *: </label>
          <input
            type="password"
            id="password"
            name="password"
            required
            minlength="8"
            maxlength="20"
          />
          <span class="field-error"></span> <br /><br />
          <label for="confirm-password">Confirm Password *: </label>
          <input
            type="password"
            id="confirm-password"
            name="confirm-password"
            required
            minlength="8"
            maxlength="20"
          />
          <span class="field-error"></span>
        </fieldset>
    </form>`;

    form = app.getElementsByTagName("form")[0];

    const pass = form.querySelector("#password");
    registerationRules = {
      name: [rules.required],
      email: [rules.email],
      username: [rules.required, rules.pattern(/^[A-Za-z0-9_]{3,20}$/)],
      password: [rules.required, rules.minLength(8), rules.maxLength(20)],
      "confirm-password": [rules.required, rules.match(pass)],
      age: [
        rules.custom(
          (num) => {
            return num >= 15;
          },
          (message = "minimum age should be 15"),
        ),
      ],
    };
  });

  describe("validate", () => {
    test("empty inputs", () => {
      let validator = new FormValidator(form, registerationRules);
      const blurEvent = new window.Event("blur");
      form.querySelector("input#name").dispatchEvent(blurEvent);
      const nameError =
        form.querySelector("#name").nextElementSibling.textContent;
      expect(nameError).toBe("Please fill this field");
    });

    test("error message apear and disappear", () => {
      let validator = new FormValidator(form, registerationRules);
      const submitEvent = new window.Event("submit");
      form.dispatchEvent(submitEvent);

      const nameInput = form.querySelector("input#name");

      let nameError = nameInput.nextElementSibling.textContent;
      expect(nameError).toBe("Please fill this field");

      nameInput.value = "John";

      form.dispatchEvent(submitEvent);
      nameError = nameInput.nextElementSibling.textContent;
      expect(nameError).toBe("✅");
    });

    test("password", () => {
      let validator = new FormValidator(form, registerationRules);
      const blurEvent = new window.Event("blur");
      const passwordInput = form.querySelector("input#password");
      let passwordError = passwordInput.nextElementSibling;

      passwordInput.value = 1;
      passwordInput.dispatchEvent(blurEvent);
      expect(passwordError.textContent).toBe(
        "minimum 8 characters is required",
      );

      passwordInput.value = 123456789012345678901;
      passwordInput.dispatchEvent(blurEvent);
      expect(passwordError.textContent).toBe("maximun 20 characters allowed");

      passwordInput.value = 1234567890;
      passwordInput.dispatchEvent(blurEvent);
      expect(passwordError.textContent).toBe("✅");
    });
  });
});

describe("accordion", () => {
  const app = document.getElementById("app");
  let accordionContainer = null;

  beforeEach(() => {
    app.innerHTML = `<div class="accordion-container">
        <div class="accordion">
          <button
            id="accordion-btn-1"
            class="accordion-button"
            aria-expanded="false"
            type="button"
            aria-controls="accordion-panel-1"
          >
            <span class="accordion-title">Accordion 1</span>
            <span class="accordion-icon">+</span>
          </button>
          <div class="accordion-content" id="accordion-panel-1" aria-labelledby="accordion-btn-1">
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam, repudiandae debitis!
              Perspiciatis dignissimos sapiente, blanditiis qui fugiat impedit nihil. Repudiandae
              optio, explicabo animi veniam praesentium quis facilis illo qui nemo?
            </p>
          </div>
        </div>

        <div class="accordion">
          <button
            id="accordion-btn-2"
            class="accordion-button"
            aria-expanded="false"
            type="button"
            aria-controls="accordion-panel-2"
          >
            <span class="accordion-title">Accordion 2</span>
            <span class="accordion-icon">+</span>
          </button>
          <div class="accordion-content" id="accordion-panel-2" aria-labelledby="accordion-btn-2">
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Numquam fuga earum
              repudiandae maiores cupiditate ab alias nihil eius consequatur, qui error nulla minima
              aspernatur repellendus quibusdam expedita dolorum necessitatibus? Nesciunt.
            </p>
          </div>
        </div>

        <div class="accordion">
          <button
            id="accordion-btn-3"
            class="accordion-button"
            aria-expanded="false"
            type="button"
            aria-controls="accordion-panel-3"
          >
            <span class="accordion-title">Accordion 3</span>
            <span class="accordion-icon">+</span>
          </button>
          <div class="accordion-content" id="accordion-panel-3" aria-labelledby="accordion-btn-3">
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Numquam fuga earum
              repudiandae maiores cupiditate ab alias nihil eius consequatur, qui error nulla minima
              aspernatur repellendus quibusdam expedita dolorum necessitatibus? Nesciunt.
            </p>
          </div>
        </div>
      </div>`;

    accordionContainer = app.querySelector(".accordion-container");
  });

  test("toogle on click", () => {
    accordion(accordionContainer);
    // const clickEvent = new MouseEvent("click");
    const accordion_1 = accordionContainer.querySelector("#accordion-btn-1");
    const panel_1 = accordionContainer.querySelector("#accordion-panel-1");

    // accordion_1.dispatchEvent(clickEvent);
    accordion_1.click();
    expect(accordion_1.getAttribute("aria-expanded")).toBe("true");
    expect(panel_1.style.display).toBe("block");

    accordion_1.click();
    expect(accordion_1.getAttribute("aria-expanded")).toBe("false");
    expect(panel_1.style.display).toBe("none");
  });

  test("no accordion is passed", () => {
    accordion(null);
    const accordion_1 = accordionContainer.querySelector("#accordion-btn-1");
    const panel_1 = accordionContainer.querySelector("#accordion-panel-1");

    accordion_1.click();
    expect(accordion_1.getAttribute("aria-expanded")).toBe("false");
  });

  test("click not on accordion button", () => {
    accordion(accordionContainer);
    const accordion_1 = accordionContainer.querySelector("#accordion-btn-1");
    const panel_1 = accordionContainer.querySelector("#accordion-panel-1");

    panel_1.click();
    expect(accordion_1.getAttribute("aria-expanded")).toBe("false");
  });
});

describe("mobile nav", () => {
  let app;
  beforeEach(() => {
    app = document.getElementById("app");
    app.innerHTML = `<header>
    <button id="hamburger-menu" aria-expanded="false">&#9776;</button>
    <nav id="main-nav" class="nav-drawer">
    <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="about.html">About</a></li>
          <li><a href="services.html">Services</a></li>
          <li><a href="team.html">Team</a></li>
          <li><a href="contact.html">Contact</a></li>
    </ul>
    </nav>
    </header>`;

    navDrawerInit();
  });

  test("drawer open on hamburger click", () => {
    const navDrawer = document.querySelector(".nav-drawer");
    const hamburgerMenuBtn = document.querySelector("#hamburger-menu");

    hamburgerMenuBtn.click();
    expect(navDrawer.classList).toContain("open");
  });

  test("focus trap", () => {
    const hamburgerMenuBtn = document.querySelector("#hamburger-menu");
    hamburgerMenuBtn.click();

    const tabKeyDown = new KeyboardEvent("keydown", {
      key: "Tab",
      code: "Tab",
    });
    const shiftTabKeyDown = new KeyboardEvent("keydown", {
      key: "Tab",
      code: "Tab",
      shiftKey: true,
    });

    const navDrawer = document.querySelector(".nav-drawer");
    const focusableElements = navDrawer.getElementsByTagName("a");
    let firstFocusEle = focusableElements[0];
    let lastFocusEle = focusableElements[focusableElements.length - 1];

    firstFocusEle.focus();
    expect(document.activeElement).toBe(firstFocusEle);
    navDrawer.dispatchEvent(shiftTabKeyDown);
    expect(document.activeElement).toBe(lastFocusEle);
    navDrawer.dispatchEvent(tabKeyDown);
    expect(document.activeElement).toBe(firstFocusEle);
  });

  test("drawer close on escape key", () => {
    const navDrawer = document.querySelector(".nav-drawer");
    const hamburgerMenuBtn = document.querySelector("#hamburger-menu");

    hamburgerMenuBtn.click();
    expect(navDrawer.classList).toContain("open");

    const escapeKeyDown = new KeyboardEvent("keydown", {
      key: "Escape",
      code: "Escape",
    });
    document.dispatchEvent(escapeKeyDown);
    expect(navDrawer.classList).not.toContain("open");
  });
});
