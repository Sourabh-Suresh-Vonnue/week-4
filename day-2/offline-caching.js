export function init() {
  /**
   *
   * @param {Array<IntersectionObserverEntry>} entries
   */
  function loadImage(entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const image = entry.target;
        image.src = image.dataset.src;
        imageObserver.unobserve(image);
      }
    });
  }
  const imageObserver = new IntersectionObserver(loadImage);

  const lazyImages = document.querySelectorAll('img[loading="lazy"]');

  lazyImages.forEach((lazyImage) => imageObserver.observe(lazyImage));
}

let installPrompt = null;
const installBtn = document.querySelector("#install-btn");
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  installBtn.removeAttribute("hidden");
});

installBtn.addEventListener("click", async () => {
  if (!installPrompt) return;
  const result = await installPrompt.prompt();
  console.log(`Install prompt was: ${result.outcome}`);
  disableInAppInstallPrompt();
});

function disableInAppInstallPrompt() {
  installPrompt = null;
  installBtn.setAttribute("hidden", "");
}
