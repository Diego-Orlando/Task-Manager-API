import { EntitySchema } from "typeorm";

export const Users = new EntitySchema({
  name: "users",
  columns: {
    id: {
      primary: true,
      type: Number,
      generated: "increment",
    },
    name: {
      type: String,
      nullable: false,
    },
    password: {
      type: String,
      nullable: false,
    },
    email: {
      type: String,
      nullable: false,
      unique: true,
    },
    createdAt: {
      type: "timestamp",
      createDate: true,
    },
  },
  relations: {
    tasks: { type: "one-to-many", target: "tasks", inverseSide: "users" },
  },
});
