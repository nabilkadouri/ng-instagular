import { Component, inject, signal } from '@angular/core';
import { LoginForm } from "../../components/login-form/login-form";
import { AuthenticationApi } from '../../api/authentication-api';
import { Router } from '@angular/router';
import { Login } from '../../models/authInterface';

@Component({
  selector: 'app-login-page',
  imports: [LoginForm],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css'
})
export class LoginPage {

  private readonly authApi = inject(AuthenticationApi);
  protected readonly router = inject(Router);

  protected readonly alertMessage = signal<string| null>('');
  protected readonly isError = signal<boolean>(false);

  login(formValue: Login) {
    this.authApi.login({
      email: formValue.username, 
      password: formValue.password
    }).subscribe({
      next: (response) => {
        this.alertMessage.set(`${response.displayName}, vous êtes maintenant connecté.`);
        this.isError.set(false);
        this.router.navigate(['/']);
    },
    error: (error) => {
      console.error("Échec de connection", error);
      this.alertMessage.set('Échec de connection. Veuillez réessayer.');
      this.isError.set(true);
    }
    });
  }

}
