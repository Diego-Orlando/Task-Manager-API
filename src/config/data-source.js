import "reflect-metadata";
import { DataSource } from "typeorm";
import { Users } from "../entities/Users.js";
import { Tasks } from "../entities/Tasks.js";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: "mysql-db",
  port: 3306,
  username: "root",
  password: "rootpassword123",
  database: "taskManagerDB",
  synchronize: true,
  logging: false,
  entities: [Users, Tasks],
  migrations: [],
  subscribers: [],
});
