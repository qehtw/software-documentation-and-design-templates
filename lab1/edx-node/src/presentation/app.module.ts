import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { CsvReader } from '../csv/CsvReader';
import { TypeormUserRepo } from '../repos/TypeormUserRepo';
import { TypeormCourseRepo } from '../repos/TypeormCourseRepo';
import { TypeormEnrollmentRepo } from '../repos/TypeormEnrollmentRepo';
import { DataImportService } from '../services/DataImportService';
import { DataQueryService } from '../services/DataQueryService';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [
    { provide: 'ICsvReader', useClass: CsvReader },
    { provide: 'IUserRepo', useClass: TypeormUserRepo },
    { provide: 'ICourseRepo', useClass: TypeormCourseRepo },
    { provide: 'IEnrollmentRepo', useClass: TypeormEnrollmentRepo },
    { provide: 'IDataImportService', useClass: DataImportService },
    { provide: 'IDataQueryService', useClass: DataQueryService },
  ],
})
export class AppModule {}
