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
