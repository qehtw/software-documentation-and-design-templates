import "reflect-metadata";
import "dotenv/config";
import { DataSource } from "typeorm";
import { User } from "./entities/User";
import { Course } from "./entities/Course";
import { Section } from "./entities/Section";
import { Lesson } from "./entities/Lesson";
import { Enrollment } from "./entities/Enrollment";

const connection = process.env.EDX_CONNECTION || "postgres://edx:edx@localhost:5432/edx";

export const AppDataSource = new DataSource({
  type: "postgres",
  url: connection,
  synchronize: true,
  logging: false,
  entities: [User, Course, Section, Lesson, Enrollment],
});

export async function initializeDataSource() {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
}
