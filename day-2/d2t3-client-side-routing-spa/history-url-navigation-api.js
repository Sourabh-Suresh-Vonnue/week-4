const routes = {
  "/": home(),
  "/about": about(),
  "/contact": contact(),
  "/account": account(),
  "/account/settings": settings(),
  "/account/settings/edit": settingsEdit(),
  "/404": "<h1>Page Not Found</h1>",
};

function home() {
  return `<main>
        <h1>Hii... Welcome to our site.</h1>
    </main>`;
}

function about() {
  return `<section>
      <h2>About</h2>
      <p>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Adipisci fugit
        voluptatibus velit, optio repudiandae, amet voluptatum quidem voluptatem
        accusamus minus quos ea porro fuga quia vitae natus dolorem, veritatis
        recusandae!
      </p>
    </section>`;
}

function contact() {
  return `<section>
      <h2>Contact</h2>
      <p>
        contact us
      </p>
    </section>`;
}

function account() {
  return `<section>
      <h2>Account</h2>
      <form id="acc-user">
        <label for="name">Name: </label>
        <input type="text" name="name" id="name">
        <button type="submit">Enter</button>
      </form>
      <span id="welcome-message"></span>
      <p>go to <a href="/account/settings">settings</a></p>
    </section>`;
}

function settings() {
  return `<section>
      <h3>Settings</h3>
      <p>
      Current settings: <br>
        Lorem ips minus quos ea porro fuga quia vitae natus dolorem, veritatis
        recusandae!
      </p>
      <p>To change settings <a href="/account/settings/edit">click here. Edit</a></p>
    </section>`;
}

function settingsEdit() {
  return `<section>
      <h4>Edit settings</h4>
      <p>
        Lorem ips minus quos ea porro fuga quia vitae natus dolorem, veritatis
        recusandae!
      </p>
    </section>`;
}

function router() {
  const path = location.pathname;

  const content = routes[path] || routes["/404"];

  document.getElementById("app").innerHTML = content;

  navUl.querySelectorAll("li a").forEach((a) => {
    if (a.pathname == path) a.classList.add("active");
    else a.classList.remove("active");
  });

  const breadcrumb = document.querySelector("#breadcrumb");
  breadcrumb.innerHTML = "";
  let prevPath = "";

  path.split("/").forEach((link) => {
    if (link === "") return;
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = prevPath + "/" + link;
    prevPath += "/" + link;
    a.textContent = link;
    li.appendChild(a);
    breadcrumb.appendChild(li);
  });
}

function navigate(url) {
  history.pushState(null, null, url);
  router();
}

const navUl = document.querySelector("nav ul");
document.addEventListener("click", (event) => {
  const link = event.target.closest("li a");
  if (!link) return;

  event.preventDefault();

  navigate(link.href);
});

window.addEventListener("popstate", router);

document.addEventListener("DOMContentLoaded", () => {
  router();

  if (location.pathname == "/account") {
    const urlSearch = new URLSearchParams(location.search);
    if (urlSearch.size) {
      const qName = urlSearch.get("name");
      document.querySelector("#welcome-message").textContent = `Hello ${qName}`;
    }
  }
});
