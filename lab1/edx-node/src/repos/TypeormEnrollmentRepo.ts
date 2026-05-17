import { Injectable } from '@nestjs/common';
import { AppDataSource } from "../data-source";
import { Enrollment } from "../entities/Enrollment";
import { IEnrollmentRepo } from "./IEnrollmentRepo";

@Injectable()
export class TypeormEnrollmentRepo implements IEnrollmentRepo {
  async create(enrollment: Partial<Enrollment>): Promise<Enrollment> {
    if (!AppDataSource.isInitialized) await AppDataSource.initialize();
    const repo = AppDataSource.getRepository(Enrollment);
    const e = repo.create(enrollment as Enrollment);
    return repo.save(e);
  }

  async find(opts?: any): Promise<Enrollment[]> {
    if (!AppDataSource.isInitialized) await AppDataSource.initialize();
    const repo = AppDataSource.getRepository(Enrollment);
    return repo.find(opts || {});
  }
}
