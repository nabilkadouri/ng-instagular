import { Component, inject, input, OnInit, signal} from '@angular/core';
import { Post } from '../../../models/postInterface';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { PostService } from '../../../api/post-service';
import { AuthenticationApi } from '../../../../authentication/api/authentication-api';



@Component({
  selector: 'app-picture-card',
  imports: [RouterLink,DatePipe],
  templateUrl: './picture-card.html',
  styleUrl: './picture-card.css',
})
export class PictureCard implements OnInit{
  readonly picture = input.required<Post>();

  private readonly postApi = inject(PostService);
  private readonly authApi =inject(AuthenticationApi);
 
  readonly isLikeByUser = signal(false);

  ngOnInit(): void {
    const currentUserId = this.authApi.user()?.id;

    if (currentUserId) {
      const hasLiked = this.picture().likes?.some(user => user.id === currentUserId) ?? false;
      this.isLikeByUser.set(hasLiked);
    }
  }

  toggleLike() {
    const pictureId = this.picture().id!;
    
    this.postApi.addLike(pictureId).subscribe({
      next: () => {
        this.isLikeByUser.update(value => !value);
        console.log("Like mis à jour avec succès.");
      },
      error: (err) => {
        console.error("Erreur lors de la mise à jour du like:", err);
      }
    });
  }
  
}
