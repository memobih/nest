import { Injectable, NotFoundException } from '@nestjs/common';
import { Course } from './courses.interface';

@Injectable()
export class CoursesService {
  private courses: Course[] = [];
  private idCounter = 1;

  create(createCourseDto: any): Course {
    const newCourse: Course = {
      id: this.idCounter++,
      name: createCourseDto.name,
      grade: createCourseDto.grade,
      students: createCourseDto.students || [],
    };
    this.courses.push(newCourse);
    return newCourse;
  }

  findAll(): Course[] {
    return this.courses;
  }

  findOne(id: number): Course {
    const course = this.courses.find((c) => c.id === id);
    if (!course) {
      throw new NotFoundException(`Course with ID ${id} not found`);
    }
    return course;
  }

  update(id: number, updateCourseDto: any): Course {
    const course = this.findOne(id);
    Object.assign(course, updateCourseDto);
    return course;
  }

  remove(id: number): Course {
    const index = this.courses.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new NotFoundException(`Course with ID ${id} not found`);
    }
    const removed = this.courses[index];
    this.courses.splice(index, 1);
    return removed;
  }
}
