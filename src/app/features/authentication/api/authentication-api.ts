import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import {  User } from '../../posts/models/author';
import { Register } from '../models/authInterface';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationApi {
  private readonly http = inject(HttpClient);
  readonly user = signal<User | null>(null);
  readonly isLoggedIn = computed(() => this.user() != null);

  constructor() {
    try {
      this.user.set(JSON.parse(localStorage.getItem('user')!));
    } catch (e) {}
  }

  register(account: Register) {
    return this.http.post<User>(`/api/user`, account);
  }

  login(credentials: { email: string; password: string }) {
    return this.http
      .get<User>('/api/account', {
        headers: {
          Authorization: 'Basic ' + btoa(credentials.email + ':' + credentials.password),
        },
        withCredentials: true,
      })
      .pipe(
        tap((response) => {
          localStorage.setItem('user', JSON.stringify(response));
          this.user.set(response);
        })
      );
  }

  

  logout() {
    this.user.set(null);
    localStorage.clear();
  }
}
