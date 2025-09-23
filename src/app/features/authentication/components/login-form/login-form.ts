import { Component, inject, output } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Login } from '../../models/authInterface';

@Component({
  selector: 'app-login-form',
  imports: [ReactiveFormsModule],
  templateUrl: './login-form.html',
  styleUrl: './login-form.css',
})
export class LoginForm {
  private readonly fb = inject(FormBuilder);

  protected readonly form = this.fb.group({
    email: ['', [Validators.email, Validators.required]],
    password: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(64)]],
  });

  readonly submitForm = output<Login>();

  get emailControl() {
    return this.form.get('email') as FormControl;
  }

  get passwordControl() {
    return this.form.get('password') as FormControl;
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsDirty();
      return;
    }
    this.submitForm.emit({
      username: this.form.value.email as string,
      password: this.form.value.password as string,
    });
    this.form.reset();
  }
}
