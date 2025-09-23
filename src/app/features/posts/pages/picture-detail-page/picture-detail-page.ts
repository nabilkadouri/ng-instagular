import { Component, inject, input, signal } from '@angular/core';
import { PostService } from '../../api/post-service';
import { DatePipe, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CommentService } from '../../../comments/api/comment-service';
import { CommentsByPost } from "../../../comments/components/comments-by-post/comments-by-post";
import { PostComment } from '../../../comments/models/commentInterface';


@Component({
  selector: 'app-picture-detail-page',
  imports: [DatePipe, RouterLink, CommentsByPost, NgClass],
  templateUrl: './picture-detail-page.html',
  styleUrl: './picture-detail-page.css'
})
export class PictureDetailPage {

    private readonly postApi = inject(PostService);
    private readonly commentApi = inject(CommentService);
  
    readonly id = input.required<number>();
  
    protected readonly post = this.postApi.getOne(this.id);
    protected readonly comments = this.commentApi.getAllByIdPicture(this.id);

    protected readonly alertMessage = signal<string| null>('');
    protected readonly isError = signal<boolean>(false);
    
    addComment(formValue: PostComment) {
      this.commentApi.addComment(formValue).subscribe({
        next:() => {
        this.alertMessage.set(`Votre commentaire a été ajouté avec succès.`);
        this.isError.set(false);
        setTimeout(() => {
          this.alertMessage.set(null);
        }, 5000);
        },
        error: (error) => {
          console.error("Échec lors de la soumission", error);
          this.alertMessage.set('Échec, commentaire invalide. Veuillez réessayer.');
          this.isError.set(true);
          setTimeout(() => {
            this.alertMessage.set(null);
          }, 5000);
        }
      });
    }

}
