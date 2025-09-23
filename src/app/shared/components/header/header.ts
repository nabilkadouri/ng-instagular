import { NgOptimizedImage } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthenticationApi } from '../../../features/authentication/api/authentication-api';


interface Link {
  path: string | undefined;
  name: any | undefined;
}

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  private readonly authApi = inject(AuthenticationApi)
  protected readonly router = inject(Router)

  protected readonly user = this.authApi.user;
  readonly isLoggedIn = computed(()=> this.authApi.isLoggedIn());
  

  protected readonly links = signal<Link[]>([
    { path: '/', name: 'Accueil' },
    
  ]);

  logout() {
    console.log("debut logoout()");
    if(this.authApi.isLoggedIn()) {
    this.authApi.logout();
    this.router.navigate(['/login']);
    }
    

  }

}
