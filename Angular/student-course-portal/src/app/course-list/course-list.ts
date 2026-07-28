import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseCard } from '../components/course-card/course-card';
import { CourseService } from '../services/course';
import { Course } from '../models/course.model';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, CourseCard],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css'
})
export class CourseList {

  courses: Course[] = [];

  constructor(private courseService: CourseService) {}

  ngOnInit() {

    this.courses = this.courseService.getCourses();

  }

  trackByCourse(index:number, course:Course) {

    return course.id;

  }

}