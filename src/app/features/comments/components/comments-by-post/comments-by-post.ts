import { Component, inject, input, output} from '@angular/core';
import { Comment, PostComment } from '../../models/commentInterface';
import { DatePipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Post, PostRequest } from '../../../posts/models/postInterface';

@Component({
  selector: 'app-comments-by-post',
  imports: [DatePipe,ReactiveFormsModule],
  templateUrl: './comments-by-post.html',
  styleUrl: './comments-by-post.css'
})
export class CommentsByPost {
  private readonly fb = inject(FormBuilder);

  readonly comments = input.required<Comment[]>();
  readonly submitForm = output<PostComment>();

  readonly pictureId = input.required<number | undefined>();
  


  protected readonly form = this.fb.group({
    content: ['',[Validators.required]]
  });

  onSubmit() {
    if(this.form.invalid && !this.pictureId) {
      this.form.markAllAsDirty();
      return
    }
    const commentToEmit: PostComment = {
      content: this.form.value.content as string,
      createdAt: new Date().toISOString(),
      picture: {
        id: this.pictureId() as number 
      } as PostRequest 
    };
    this.submitForm.emit(commentToEmit);
    this.form.reset();

  }


}
