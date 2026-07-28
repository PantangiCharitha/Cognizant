import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseCard } from '../components/course-card/course-card';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, CourseCard],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css'
})
export class CourseList {

  isLoading = false;

  courses = [
    {
      id: 1,
      name: 'Angular',
      code: 'ANG101',
      credits: 4,
      gradeStatus: 'passed',
      enrolled: true
    },
    {
      id: 2,
      name: 'React',
      code: 'REA101',
      credits: 3,
      gradeStatus: 'pending',
      enrolled: false
    },
    {
      id: 3,
      name: 'Spring Boot',
      code: 'SPR101',
      credits: 5,
      gradeStatus: 'failed',
      enrolled: true
    }
  ];

  trackByCourse(index: number, course: any) {
    return course.id;
  }
}