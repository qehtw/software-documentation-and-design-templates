import { Controller, Get, Inject } from '@nestjs/common';
import { IDataQueryService } from '../services/IDataQueryService';

@Controller()
export class AppController {
  constructor(@Inject('IDataQueryService') private queryService: IDataQueryService) {}

  @Get('samples')
  async getSamples() {
    const items = await this.queryService.getSamples();
    return items.map((e: any) => ({
      id: e.id,
      user: { id: e.user.id, username: e.user.username, email: e.user.email },
      course: { id: e.course.id, title: e.course.title },
      enrolledAt: e.enrolledAt,
      progressPercent: e.progressPercent,
    }));
  }
}
