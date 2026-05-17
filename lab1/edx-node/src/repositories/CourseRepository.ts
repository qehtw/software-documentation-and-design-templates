import { Repository } from "typeorm";
import { Course } from "../entities/Course";
import { AppDataSource } from "../data-source";

export class CourseRepository {
  private repo: Repository<Course>;
  constructor() {
    this.repo = AppDataSource.getRepository(Course);
  }

  async findByTitle(title: string) {
    return this.repo.findOne({ where: { title } });
  }

  async save(course: Course) {
    return this.repo.save(course);
  }
}
