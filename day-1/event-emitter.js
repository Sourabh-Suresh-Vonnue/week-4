class EventEmitter {
  constructor() {
    this.events = {};
  }
  on(event, listener) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    // if (event === "*") {
    //   for (const event in this.events) {
    //     this.events[event].push(listener);
    //   }
    //   return;
    // }
    this.events[event].push(listener);
    // return this;
  }
  off(event, listener) {
    if (!this.events[event]) return;
    this.events[event] = this.events[event].filter((l) => l != listener);
  }
  emit(event, ...args) {
    this.events[event].forEach((listener) => listener(...args));
    this.events['*'].forEach((listener) => listener(...args));
  }
  once(event, listener) {
    const wrapper = (...args) => {
      this.off(event, wrapper);
      listener(...args);
    };
    this.on(event, wrapper);
  }
}

class UserStore extends EventEmitter {
  users = [];
  addUser(user) {
    this.users.push(user);
    this.emit("userAdded", user);
  }
  removeUser(id) {
    this.users = this.users.filter((user) => user.id != id);
    this.emit("userRemoved", id);
  }
  updateUser(id, updates) {
    let user = this.users.find((user) => user.id == id);
    Object.assign(user, updates);
    this.emit("userUpdated", id, updates);
  }
}

let userStore = new UserStore();
function userAdded(user) {
  console.log(`User added with id: ${user.id}`);
}
function userRemoved(id) {
  console.log(`User with id ${id} is removed`);
}
userStore.on("userAdded", userAdded);
userStore.on("userRemoved", userRemoved);
userStore.on("userUpdated", (id, updates) =>
  console.log(`User with id ${id} got updated`),
);
userStore.on("*", () => console.log("Current users: ", userStore.users, "\n"));

userStore.addUser({ id: 101, name: "John", age: 30 }); // User added with id: 101
/*
Current users:  [ { id: 101, name: 'John', age: 30 } ] 
*/
userStore.addUser({ id: 102, name: "George", age: 25 }); // User added with id: 102
/*
Current users:  [
  { id: 101, name: 'John', age: 30 },
  { id: 102, name: 'George', age: 25 }
] 
*/

userStore.off("userAdded", userAdded);
userStore.addUser({ id: 103, name: "Alice", age: 21 }); // (will not fire 'userAdded' event, since it was removed / turned off)
/*
Current users:  [
  { id: 101, name: 'John', age: 30 },
  { id: 102, name: 'George', age: 25 },
  { id: 103, name: 'Alice', age: 21 }
]
*/

userStore.removeUser(102); // User with id 102 is removed
/*
Current users:  [
  { id: 101, name: 'John', age: 30 },
  { id: 103, name: 'Alice', age: 21 }
] 
*/

userStore.updateUser(101, { age: 60 }); // User with id 101 got updated
/*
Current users:  [
  { id: 101, name: 'John', age: 60 },
  { id: 103, name: 'Alice', age: 21 }
] 
*/

userStore.once("onetimeEvent", () => console.log("This is a one time event"));
userStore.emit("onetimeEvent"); // This is a one time event
/*
Current users:  [
  { id: 101, name: 'John', age: 60 },
  { id: 103, name: 'Alice', age: 21 }
] 
*/
userStore.emit("onetimeEvent"); // (will not fire, since it was one time event (once) (removed after first fire))
/*
Current users:  [
  { id: 101, name: 'John', age: 60 },
  { id: 103, name: 'Alice', age: 21 }
] 
*/