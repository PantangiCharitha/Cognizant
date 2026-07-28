import { Component } from '@angular/core';
import { Header } from './header/header';
import { Home } from './home/home';
import { CourseList } from './course-list/course-list';
import { StudentProfile } from './student-profile/student-profile';
import { EnrollmentForm } from './pages/enrollment-form/enrollment-form';
import { ReactiveEnrollment } from './pages/reactive-enrollment/reactive-enrollment';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
  Header,
  Home,
  CourseList,
  StudentProfile,
  EnrollmentForm,
  ReactiveEnrollment
],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}