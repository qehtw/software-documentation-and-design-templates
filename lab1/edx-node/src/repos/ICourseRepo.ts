import { Course } from "../entities/Course";

export interface ICourseRepo {
  findByTitle(title: string): Promise<Course | undefined>;
  create(course: Partial<Course>): Promise<Course>;
  // Optional helpers for MVC
  findAll?(): Promise<Course[]>;
  findById?(id: number): Promise<Course | null | undefined>;
  delete?(id: number): Promise<void>;
}
