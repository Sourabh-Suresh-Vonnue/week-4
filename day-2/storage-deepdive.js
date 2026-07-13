localStorage.setItem("itemKey", "apple");

let itemValue = localStorage.getItem("itemKey");
if (itemValue) {
  console.log("from localStorage: ", itemValue); // from localStorage:  apple
}

function storageManager() {
  function get(key) {
    const jsonData = sessionStorage.getItem(key);
    if (!jsonData) return null;
    const item = JSON.parse(jsonData);
    if (Date.now() > item.expiry) return null;
    return item.value;
  }
  function set(key, value, ttl) {
    const now = Date.now();
    const item = { value: value, expiry: now + ttl };
    sessionStorage.setItem(key, JSON.stringify(item));
  }
  function deleteKey(key) {
    sessionStorage.removeItem(key);
  }
  function clear() {
    sessionStorage.clear();
  }
  return { get, set, deleteKey, clear };
}

// let sM = storageManager();
// sM.set('name', 'John', 5000);
// console.log(sM.get('name'));

// const deleteRequest = indexedDB.deleteDatabase("dbStore");

// deleteRequest.onsuccess = () => {
//   console.log("Database deleted successfully!");
// };

// deleteRequest.onerror = (err) => {
//   console.error("Error deleting database:", err);
// };

let openRequest = indexedDB.open("dbStore", 1);
openRequest.onupgradeneeded = (event) => {
  let db = openRequest.result;
  if (!db.objectStoreNames.contains("books")) {
    db.createObjectStore("books", { keyPath: "id" });
  }
};

openRequest.onsuccess = (event) => {
  let db = openRequest.result;
  let transaction = db.transaction("books", "readwrite");
  let books = transaction.objectStore("books");

  let book = {
    id: 101,
    title: "Harry Potter",
    price: 2000,
  };
  let addRequest = books.add(book);
  addRequest.onsuccess = () => {
    console.log("Book added to the store", addRequest.result);
  };
  addRequest.onerror = () => {
    console.log("Error", addRequest.error);
  };

  const bookSearchResult = books.get(101);
  bookSearchResult.onsuccess = () => {
    console.log("Book is: ", bookSearchResult.result);
  };
  bookSearchResult.onerror = () => {
    console.log("Error while retriving book", bookSearchResult.error);
  };
};
openRequest.onerror = () => {
  console.log("Error: ", openRequest.error);
};
