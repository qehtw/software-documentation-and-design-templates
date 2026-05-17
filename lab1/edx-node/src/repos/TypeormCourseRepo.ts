import { Injectable } from '@nestjs/common';
import { AppDataSource } from "../data-source";
import { Course } from "../entities/Course";
import { Enrollment } from "../entities/Enrollment";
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

  async findAll(): Promise<Course[]> {
    if (!AppDataSource.isInitialized) await AppDataSource.initialize();
    return AppDataSource.getRepository(Course).find({ relations: ['sections', 'enrollments'] });
  }

  async findById(id: number): Promise<Course | null> {
    if (!AppDataSource.isInitialized) await AppDataSource.initialize();
    return AppDataSource.getRepository(Course).findOne({ where: { id }, relations: ['sections', 'enrollments'] });
  }

  async delete(id: number): Promise<void> {
    if (!AppDataSource.isInitialized) await AppDataSource.initialize();
    // Safely remove enrollments referencing this course to avoid FK constraint errors.
    // Use repository find/remove to avoid relying on a specific DB column name.
    // Use raw SQL to remove enrollments referencing this course to ensure FK is cleared.
    await AppDataSource.manager.query('DELETE FROM "enrollment" WHERE "courseId" = $1', [id]);
    await AppDataSource.getRepository(Course).delete(id);
  }
}
