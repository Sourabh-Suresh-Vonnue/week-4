const createUser = ({
  name,
  email,
  role = "viewer",
  createdAt = Date.now(),
}) => {
  if (!name || !email || !role || !createdAt) {
    throw new Error("Value is needed.");
  }
  if (typeof name != "string" || typeof email != "string") {
    throw new Error("Invalid input");
  }
  if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
    throw new Error("Invalid email");
  }

  return Object.freeze({
    id: crypto.randomUUID(),
    name,
    email,
    role,
    createdAt,
  });
};

try {
  let newUser = createUser({ name: "John", email: "john@email.com" });
  console.log(newUser);
  /*
  {
    id: 'd8c38f3d-e836-4759-b5dc-372ade934ca8',
    name: 'John',
    email: 'john@email.com',
    role: 'viewer',
    createdAt: 1783499101271
  }
  */
} catch (err) {
  console.log(err.message);
}

class QueryBuilder {
  constructor() {
    this.query = { select: null, from: null, where: null, limit: null };
  }
  from(table) {
    this.query.from = table;
    return this;
  }
  where(condition) {
    this.query.where = condition;
    return this;
  }
  select(fields) {
    this.query.select = fields;
    return this;
  }
  limit(n) {
    this.query.limit = n;
    return this;
  }
  build() {
    let queryString = "";
    if (this.query.select) {
      queryString += "SELECT ";
      this.query.select.forEach((field) => (queryString += field + ", "));
      queryString = queryString.slice(0, -2);
    }
    if (this.query.from) {
      queryString += " FROM " + this.query.from;
    }
    if (this.query.where) {
      queryString += " WHERE " + this.query.where;
    }
    if (this.query.limit) {
      queryString += " LIMIT " + this.query.limit;
    }
    return queryString;
  }
}

let qb = new QueryBuilder();
let qbQuery = qb
  .from("emp")
  .where("salary > 50000")
  .select(["id", "name"])
  .limit(3)
  .build();
console.log(qbQuery); // SELECT id, name FROM emp WHERE salary > 50000 LIMIT 3

function createNotification({
  type = "info",
  message = "hi",
  duration = 3000,
  dismissable = true,
}) {
  return {
    type,
    message,
    duration,
    dismissable,
    show() {
      console.log(
        `Notification: \nmessage: ${message} \ntype: ${type} \nThis notification will disappear after ${duration / 1000} seconds`,
      );
    },
  };
}

let notification = createNotification({});
notification.show();
/*
Notification: 
message: hi 
type: info 
This notification will disappear after 3 seconds
*/