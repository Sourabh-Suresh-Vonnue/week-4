const items = Array.from({ length: 1000 }, (_, index) => `Item: ${index + 1}`);

const domRenderContainer = document.querySelector("#dom-render-container");

// render 1000 DOM (to check performance)
const domRenderStart = performance.now();
domRenderContainer.innerHTML = items
  .map((item) => `<div class="item">${item}</div>`)
  .join("");
requestAnimationFrame(() => {
  const domRenderEnd = performance.now();
  console.log(
    "render 1000 DOM nodes, duraion: ",
    domRenderEnd - domRenderStart,
  ); // render 1000 DOM nodes, duraion:  21.899999998509884
});

// hide domRenderContainer, to make a shift in document, to get CLS.
setTimeout(() => {
  domRenderContainer.style.display = "none";
}, 2000);

const ITEM_HEIGHT = 80;
const BUFFER_SIZE = 10;

const itemsDOM = document.querySelector(".items");
const visibleArea = document.querySelector(".visible-area");
const totalItemsContainer = document.querySelector(".total-items-container");

const VISIBLE_AREA_HEIGHT = visibleArea.clientHeight;
totalItemsContainer.style.height = `${items.length * ITEM_HEIGHT}px`;

function renderItems() {
  const scrollTop = visibleArea.scrollTop;

  let startIndex = Math.floor(scrollTop / ITEM_HEIGHT) - BUFFER_SIZE;
  let endIndex =
    Math.ceil((scrollTop + VISIBLE_AREA_HEIGHT) / ITEM_HEIGHT) + BUFFER_SIZE;

  startIndex = Math.max(0, startIndex);
  endIndex = Math.min(items.length - 1, endIndex);

  const visiblePosition = startIndex * ITEM_HEIGHT;
  itemsDOM.style.transform = `translateY(${visiblePosition}px)`;

  const visibleItems = items.slice(startIndex, endIndex + 1);

  itemsDOM.innerHTML = visibleItems
    .map((visibleItem) => `<div class="item">${visibleItem}</div>`)
    .join("");
}

visibleArea.addEventListener("scroll", () => {
  requestAnimationFrame(renderItems);
});

const virtualScrollStart = performance.now();
renderItems();
requestAnimationFrame(() => {
  const virtualScrollEnd = performance.now();
  console.log(
    "virtual scroll 1000 items, duraion: ",
    virtualScrollEnd - virtualScrollStart,
  ); // virtual scroll 1000 items, duraion:  1.6000000014901161
});

const perfObserver = new PerformanceObserver((entryList) => {
  const entries = entryList.getEntries();
  const lastEntry = entries[entries.length - 1];
  console.log("LCP: ", lastEntry.startTime); // LCP:  204
});

perfObserver.observe({ type: "largest-contentful-paint", buffered: true });

let clsValue = 0;
const perfObserverCLS = new PerformanceObserver((entries) => {
  entries.getEntries().forEach((entry) => {
    if (!entry.hadRecentInput) {
      clsValue += entry.value;
    }
  });
  console.log("CLS: ", clsValue);
});

perfObserverCLS.observe({ type: "layout-shift", buffered: true });
