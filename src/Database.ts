import mysql, { Connection } from "mysql2";

class Database {
  // static instance property
  private static instance: Database;
  
  // public connection property to use in routes
  public connection: Connection;

  // private constructor prevents "new Database()" from outside
  private constructor() {
    this.connection = mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "",
      database: "testdb",
    });

    this.connection.connect((err) => {
      if (err) {
        console.log("Database connection failed");
      } else {
        console.log("MySQL Connected (Singleton)");
      }
    });
  }

  // static method
  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database(); // create only once
    }
    return Database.instance;
  }
}

export default Database;
