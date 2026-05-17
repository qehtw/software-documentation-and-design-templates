import { Course } from "../entities/Course";

export interface ICourseRepo {
  findByTitle(title: string): Promise<Course | undefined>;
  create(course: Partial<Course>): Promise<Course>;
}
