import { Component, inject, signal } from '@angular/core';
import { AuthenticationApi } from '../../api/authentication-api';
import { Register } from '../../models/authInterface';
import { Router } from '@angular/router';
import { RegisterForm } from '../../components/register-form/register-form';

@Component({
  selector: 'app-register-page',
  imports: [RegisterForm],
  templateUrl: './register-page.html',
  styleUrl: './register-page.css'
})
export class RegisterPage {

  private readonly authApi = inject(AuthenticationApi)
  protected readonly router = inject(Router);
  
  protected readonly alertMessage = signal<string| null>('');
  protected readonly isError = signal<boolean>(false);



  register(formValue: Register) {
    this.authApi.register(formValue).subscribe({
      next: (response) => {
        this.alertMessage.set(`Félicitaion ${response.displayName}, Votre insciption est réussite ! Vous pouvez vous connecter.`);
        this.isError.set(false);
        this.router.navigate(['/login']);
      },
      error: (error) => {
        console.error("Échec de l'inscription", error);
        this.alertMessage.set('Échec de l\'inscription. Veuillez réessayer.');
        this.isError.set(true);
      }
    });
  }

}
