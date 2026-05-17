import { Controller, Get, Post, Render, Body, Param, Redirect, Query } from '@nestjs/common';
import { CourseService } from '../services/CourseService';
import { Inject } from '@nestjs/common';

@Controller('courses')
export class CoursesController {
  constructor(@Inject(CourseService) private courseService: CourseService) {}

  @Get()
  @Render('courses/list')
  async index() {
    const courses = await this.courseService.findAll();
    return { courses };
  }

  @Get('new')
  @Render('courses/form')
  newCourse() {
    return { course: null, action: '/courses' };
  }

  @Post()
  @Redirect('/courses')
  async create(@Body() body: any) {
    await this.courseService.create({ title: body.title, description: body.description, durationDays: parseInt(body.durationDays || '0') });
    return { url: '/courses' };
  }

  @Get(':id')
  @Render('courses/detail')
  async detail(@Param('id') id: string) {
    const course = await this.courseService.findById(parseInt(id));
    return { course };
  }

  @Get(':id/edit')
  @Render('courses/form')
  async edit(@Param('id') id: string) {
    const course = await this.courseService.findById(parseInt(id));
    return { course, action: `/courses/${id}/edit` };
  }

  @Post(':id/edit')
  @Redirect('/courses')
  async update(@Param('id') id: string, @Body() body: any) {
    await this.courseService.update(parseInt(id), { title: body.title, description: body.description, durationDays: parseInt(body.durationDays || '0') });
    return { url: '/courses' };
  }

  @Post(':id/delete')
  @Redirect('/courses')
  async remove(@Param('id') id: string) {
    await this.courseService.delete(parseInt(id));
    return { url: '/courses' };
  }
}
