const CartModule = (() => {
  var items = [];
  return {
    addItem(item) {
      items.push(item);
    },
    removeItem(id) {
      items = items.filter((item) => item.id != id);
    },
    updateQuantity(id, quantity) {
      items.find((item) => item.id == id).quantity = quantity;
    },
    getItems() {
      return structuredClone(items);
    },
    getTotal() {
      return items.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
      );
    },
    clear() {
      items.length = 0;
    },
  };
})();

CartModule.addItem({ id: 101, name: "apple", price: 20, quantity: 1 });
CartModule.addItem({ id: 102, name: "banana", price: 15, quantity: 3 });
CartModule.addItem({ id: 103, name: "cherry", price: 30, quantity: 2 });
console.log(CartModule.getItems());
/*
[
  { id: 101, name: 'apple', price: 20, quantity: 1 },
  { id: 102, name: 'banana', price: 15, quantity: 3 },
  { id: 103, name: 'cherry', price: 30, quantity: 2 }
]
*/

CartModule.removeItem(103);
CartModule.updateQuantity(101, 4);
console.log(CartModule.getItems());
/*
[
  { id: 101, name: 'apple', price: 20, quantity: 4 },
  { id: 102, name: 'banana', price: 15, quantity: 3 }
]
*/

console.log(CartModule.getTotal()); // 125

CartModule.clear();
console.log(CartModule.getItems()); // []

CartModule.addItem({ id: 104, name: "mango", price: 20, quantity: 3 });
console.log(CartModule.getItems()); // [ { id: 104, name: 'mango', price: 20, quantity: 3 } ]

// items[0] = '';  // will throw error, ReferenceError: items is not defined
// console.log(CartModule.items);  // undefined
CartModule.items = ["a", "b", "c"]; // no change to original items array
// console.log(CartModule.items);  // [ 'a', 'b', 'c' ]

console.log(CartModule.getItems()); // [ { id: 104, name: 'mango', price: 20, quantity: 3 } ]
