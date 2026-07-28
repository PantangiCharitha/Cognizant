import { Injectable } from '@angular/core';
import { Course } from '../models/course.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  private courses: Course[] = [

    {
      id:1,
      name:'Angular',
      code:'ANG101',
      credits:4,
      gradeStatus:'passed',
      enrolled:true
    },

    {
      id:2,
      name:'React',
      code:'REA101',
      credits:3,
      gradeStatus:'pending',
      enrolled:false
    },

    {
      id:3,
      name:'Spring Boot',
      code:'SPR101',
      credits:5,
      gradeStatus:'failed',
      enrolled:true
    },

    {
      id:4,
      name:'Java',
      code:'JAV101',
      credits:4,
      gradeStatus:'passed',
      enrolled:false
    },

    {
      id:5,
      name:'Microservices',
      code:'MIC101',
      credits:3,
      gradeStatus:'pending',
      enrolled:false
    }

  ];

  getCourses(): Course[] {

    return this.courses;

  }

  getCourseById(id:number): Course | undefined {

    return this.courses.find(course => course.id === id);

  }

  addCourse(course: Course) {

    this.courses.push(course);

  }

}