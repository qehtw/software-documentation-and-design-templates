import { Injectable, Inject } from '@nestjs/common';
import { IDataQueryService } from "./IDataQueryService";
import { IEnrollmentRepo } from "../repos/IEnrollmentRepo";

@Injectable()
export class DataQueryService implements IDataQueryService {
  constructor(@Inject('IEnrollmentRepo') private enrollmentRepo: IEnrollmentRepo) {}

  async getSamples(): Promise<any[]> {
    // Enrollment repo implementation will return saved Enrollment entities
    // Here we rely on the repo to return relations or full objects.
    // For simplicity, use TypeORM-backed repo which uses AppDataSource.
    // The repo.create/save returns Enrollment with relations when saved.
    // We'll implement a direct find in the repo implementation earlier; but
    // since IEnrollmentRepo only has create(), we'll call AppDataSource in controller if needed.
    // To keep minimal, implement a simple approach by casting to any and using find here.
    // NOTE: This method assumes TypeORM is available; it's the business interface.
    const asAny: any = this.enrollmentRepo as any;
    if (typeof asAny.find === 'function') {
      const items = await asAny.find({ relations: ['user', 'course'], take: 10, order: { id: 'ASC' } });
      return items;
    }
    return [];
  }
}
