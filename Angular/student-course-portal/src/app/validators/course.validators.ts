import {
  AbstractControl,
  ValidationErrors,
  AsyncValidatorFn
} from '@angular/forms';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';

export function noCourseCode(
  control: AbstractControl
): ValidationErrors | null {

  const value = control.value;

  if (value && value.startsWith('XX')) {
    return {
      noCourseCode: true
    };
  }

  return null;
}

export function simulateEmailCheck(): AsyncValidatorFn {

  return (
    control: AbstractControl
  ): Observable<ValidationErrors | null> => {

    return of(control.value).pipe(

      delay(800),

      map(email => {

        if (email === 'test@example.com') {

          return {
            emailTaken: true
          };

        }

        return null;

      })

    );

  };

}