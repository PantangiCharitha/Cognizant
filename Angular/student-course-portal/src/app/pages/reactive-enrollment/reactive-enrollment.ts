import { Component } from '@angular/core';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormArray,
  FormGroup
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import {
  noCourseCode,
  simulateEmailCheck
} from '../../validators/course.validators';
@Component({
  selector: 'app-reactive-enrollment',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reactive-enrollment.html',
  styleUrl: './reactive-enrollment.css'
})
export class ReactiveEnrollment {

  enrollForm: FormGroup;

  constructor(private fb: FormBuilder) {

    this.enrollForm = this.fb.group({

      studentName: [
        '',
        [
          Validators.required,
          Validators.minLength(3)
        ]
      ],

     studentEmail: [
  '',
  {
    validators: [
      Validators.required,
      Validators.email
    ],
    asyncValidators: [
      simulateEmailCheck()
    ],
    updateOn: 'blur'
  }
],

      courseId: [
  '',
  [
    Validators.required,
    noCourseCode
  ]
],

      preferredSemester: [''],

      agreeToTerms: [
        false,
        Validators.requiredTrue
      ],

      additionalCourses: this.fb.array([])

    });

  }

  get additionalCourses(): FormArray {
    return this.enrollForm.get('additionalCourses') as FormArray;
  }

  addCourse() {
    this.additionalCourses.push(this.fb.control(''));
  }

  removeCourse(index: number) {
    this.additionalCourses.removeAt(index);
  }

  submit() {
    console.log(this.enrollForm.value);
  }

}