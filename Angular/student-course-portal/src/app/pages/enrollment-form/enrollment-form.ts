import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-enrollment-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './enrollment-form.html',
  styleUrl: './enrollment-form.css'
})
export class EnrollmentForm {

  student = {
    studentName: '',
    email: '',
    courseId: null,
    preferredSemester: '',
    agreeToTerms: false
  };

  submitted = false;

  onSubmit(form: NgForm) {

    console.log(form.value);

    this.submitted = true;

  }

  resetForm(form: NgForm) {

    form.resetForm();

    this.submitted = false;

  }

}