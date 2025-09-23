import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthenticationApi } from '../../../authentication/api/authentication-api';
import { PublicationModal } from '../publication-modal/publication-modal';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PostService } from '../../api/post-service';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, PublicationModal, ReactiveFormsModule],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  private readonly authApi = inject(AuthenticationApi);
  private readonly postApi = inject(PostService);
  protected readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  readonly isLoggedIn = computed(() => this.authApi.isLoggedIn());
  readonly user = signal(this.authApi.user());
  protected readonly showModal = signal<boolean>(false);

  protected readonly alertMessage = signal<string | null>('');
  protected readonly isError = signal<boolean>(false);

  private pictureFile?: File;

  protected readonly form = this.fb.group({
    description: ['', [Validators.required]],
    title: ['', [Validators.required]],
  });

  onFileSelected(event: Event) {
    const target = event.target as HTMLInputElement;
    this.pictureFile = target.files?.[0];
  }

  submitPublication() {
    this.alertMessage.set(null);
    this.isError.set(false);

    if (this.form.invalid || !this.pictureFile) {
      this.alertMessage.set("Le formulaire est invalide ou l'image est manquante.");
      this.isError.set(true);
      return;
    }

    this.postApi
      .upload(this.pictureFile)
      .pipe(
        switchMap((uploadResponse: { filename: string }) => {
          const newPost = {
            title: this.form.value.title!,
            description: this.form.value.description!,
            image: uploadResponse.filename,
          };
          return this.postApi.add(newPost);
        })
      )
      .subscribe({
        next: (response) => {
          this.alertMessage.set('Publication créée avec succès !');
          this.router.navigate(['/picture', response.id]);
        },
        error: (error) => {
          console.error('Erreur lors de la publication', error);
          this.alertMessage.set('Erreur lors de la publication. Veuillez réessayer.');
          this.isError.set(true);
        },
      });
  }
}
