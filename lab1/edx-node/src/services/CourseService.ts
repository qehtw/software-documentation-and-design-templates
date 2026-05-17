import { Injectable, Inject } from '@nestjs/common';
import { ICourseRepo } from '../repos/ICourseRepo';
import { Course } from '../entities/Course';

@Injectable()
export class CourseService {
  constructor(@Inject('ICourseRepo') private courseRepo: ICourseRepo) {}

  async findAll(): Promise<Course[]> {
    return this.courseRepo.findAll ? await this.courseRepo.findAll() : [] as Course[];
  }

  async findById(id: number): Promise<Course | undefined> {
    if (this.courseRepo.findById) {
      const res = await this.courseRepo.findById(id);
      return res ?? undefined;
    }
    return undefined;
  }

  async create(data: Partial<Course>): Promise<Course> {
    return this.courseRepo.create(data);
  }

  async update(id: number, data: Partial<Course>): Promise<Course | undefined> {
    if (this.courseRepo.findById) {
      const existing = await this.courseRepo.findById(id);
      if (!existing) return undefined;
      Object.assign(existing, data);
      return this.courseRepo.create(existing as Partial<Course>);
    }
    return undefined;
  }

  async delete(id: number): Promise<void> {
    if (this.courseRepo.delete) {
      await this.courseRepo.delete(id);
      return;
    }
    // fallback: no-op
  }
}
