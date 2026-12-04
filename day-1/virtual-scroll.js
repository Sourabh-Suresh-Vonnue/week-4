const items = Array.from({ length: 10000 }, (_, index) => `Item: ${index + 1}`);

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
renderItems();
