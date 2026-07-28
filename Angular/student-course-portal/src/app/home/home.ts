import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CourseService } from '../services/course';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  searchText='';

  totalCourses=0;

  constructor(private courseService: CourseService){}

  ngOnInit(){

    this.totalCourses=this.courseService.getCourses().length;

  }

  enroll(){

    alert("Enrollment opened!");

  }

}