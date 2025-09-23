import { Component, inject, output } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { confirmPasswordValidator } from '../../validators';
import { Register } from '../../models/authInterface';

@Component({
  selector: 'app-register-form',
  imports: [ReactiveFormsModule],
  templateUrl: './register-form.html',
  styleUrl: './register-form.css',
})
export class RegisterForm {
  private readonly fb = inject(FormBuilder);

  protected readonly form = this.fb.group(
    {
      email: ['', [Validators.email, Validators.required]],
      displayName: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(64)]],
      repeatPassword: ['', [Validators.required]],
    },
    {
      validators: confirmPasswordValidator,
    }
  );

  readonly submitForm = output<Register>();

  get emailControl() {
    return this.form.get('email') as FormControl;
  }

  get displayNameControl() {
    return this.form.get('displayName') as FormControl;
  }

  get passwordControl() {
    return this.form.get('password') as FormControl;
  }

  get repeatPassword() {
    return this.form.get('repeatPassword') as FormControl;
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsDirty();
      return;
    }
    this.submitForm.emit({
      email: this.form.value.email as string,
      displayName: this.form.value.displayName as string,
      password: this.form.value.password as string,
    });
    this.form.reset();
  }
}
