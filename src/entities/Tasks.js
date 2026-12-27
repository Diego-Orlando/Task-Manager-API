import { EntitySchema } from "typeorm";
export const statusEnum = ["Pending", "In-progress", "Completed"];
export const Tasks = new EntitySchema({
  name: "tasks",
  columns: {
    id: {
      primary: true,
      type: Number,
      generated: "increment",
    },
    title: {
      type: String,
      nullable: false,
    },
    description: {
      type: "text",
    },
    status: {
      type: "enum",
      enum: statusEnum,
      nullable: false,
      default: "pending",
    },

    createdAt: {
      type: "timestamp",
      createDate: true,
    },
  },
  relations: {
    user: {
      type: "many-to-one",
      target: "users",
      inverseSide: "tasks",
      joinColumn: {
        name: "userId",
      },
      nullable: false,
      onDelete: "CASCADE",
    },
  },
});
