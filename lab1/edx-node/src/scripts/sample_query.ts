import 'dotenv/config';
import { AppDataSource } from '../data-source';
import { Enrollment } from '../entities/Enrollment';

async function main() {
  if (!AppDataSource.isInitialized) await AppDataSource.initialize();
  const enrollmentRepo = AppDataSource.getRepository(Enrollment);
  const items = await enrollmentRepo.find({ relations: ['user', 'course'], take: 10, order: { id: 'ASC' } });
  console.log(JSON.stringify(items.map(e => ({ id: e.id, user: e.user.username, course: e.course.title, enrolledAt: e.enrolledAt, progress: e.progressPercent })), null, 2));
}

main().catch(e => { console.error(e); process.exit(1); });
