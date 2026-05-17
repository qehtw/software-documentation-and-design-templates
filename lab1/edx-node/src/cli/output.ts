import 'reflect-metadata';
import * as dotenv from 'dotenv';
dotenv.config();

import { AppDataSource } from '../data-source';
import { TypeormCourseRepo } from '../repos/TypeormCourseRepo';
import { CourseService } from '../services/CourseService';
import { createStrategyFromEnv } from '../strategies/strategyFactory';

async function main() {
  await AppDataSource.initialize();
  const courseRepo = new TypeormCourseRepo();
  const courseService = new CourseService(courseRepo);
  const strategy = createStrategyFromEnv();

  const courses = await courseService.findAll();
  // send as bulk
  await strategy.sendBulk(courses.map((c) => ({ id: c.id, title: c.title, description: c.description })));

  // close DB
  await AppDataSource.destroy();
}

main().catch((e) => {
  console.error('Error in output CLI:', e);
  process.exit(1);
});
