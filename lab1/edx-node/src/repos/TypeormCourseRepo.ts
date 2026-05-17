import { Injectable } from '@nestjs/common';
import { AppDataSource } from "../data-source";
import { Course } from "../entities/Course";
import { ICourseRepo } from "./ICourseRepo";

@Injectable()
export class TypeormCourseRepo implements ICourseRepo {
  async findByTitle(title: string): Promise<Course | undefined> {
    if (!AppDataSource.isInitialized) await AppDataSource.initialize();
    const res = await AppDataSource.getRepository(Course).findOne({ where: { title } });
    return res ?? undefined;
  }

  async create(course: Partial<Course>): Promise<Course> {
    if (!AppDataSource.isInitialized) await AppDataSource.initialize();
    const repo = AppDataSource.getRepository(Course);
    const e = repo.create(course as Course);
    return repo.save(e);
  }
}
