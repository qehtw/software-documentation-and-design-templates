import { Inject, Injectable } from '@nestjs/common';
import { ICsvReader } from "../interfaces/ICsvReader";
import { IDataImportService } from "../interfaces/IDataImportService";
import { IUserRepo } from "../repos/IUserRepo";
import { ICourseRepo } from "../repos/ICourseRepo";
import { IEnrollmentRepo } from "../repos/IEnrollmentRepo";
import { User } from "../entities/User";
import { Course } from "../entities/Course";


@Injectable()
export class DataImportService implements IDataImportService {
  constructor(
    @Inject('ICsvReader') private reader: ICsvReader,
    @Inject('IUserRepo') private userRepo: IUserRepo,
    @Inject('ICourseRepo') private courseRepo: ICourseRepo,
    @Inject('IEnrollmentRepo') private enrollmentRepo: IEnrollmentRepo,
  ) {}

  async importFromCsv(path: string): Promise<void> {
    // Ensure DB is initialized (TypeORM datasource)
    // AppDataSource is used by repository implementations

    for await (const row of this.reader.read(path)) {
      // Expect CSV has columns: username,email,courseTitle,courseDesc,durationDays,enrolledAt,progress
      const username = row.username || row.user || `user_${Math.random().toString(36).slice(2,8)}`;
      const email = row.email || `${username}@example.com`;
      const courseTitle = row.courseTitle || row.title || "Untitled Course";
      const courseDesc = row.courseDesc || row.description || "";
      const durationDays = parseInt(row.durationDays || "0") || 0;
      const enrolledAt = row.enrolledAt ? new Date(row.enrolledAt) : new Date();
      const progress = parseInt(row.progress || "0") || 0;

      let user = await this.userRepo.findByUsername(username);
      if (!user) {
        user = await this.userRepo.create({ username, email } as Partial<User>);
      }

      let course = await this.courseRepo.findByTitle(courseTitle);
      if (!course) {
        course = await this.courseRepo.create({ title: courseTitle, description: courseDesc, durationDays } as Partial<Course>);
      }

      await this.enrollmentRepo.create({ user, course, enrolledAt, progressPercent: progress });
    }
  }
}
