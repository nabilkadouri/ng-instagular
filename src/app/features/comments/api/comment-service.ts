import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Injectable, Signal } from '@angular/core';

import { environment } from '../../../../environments/environment';
import { Comment, PostComment } from '../models/commentInterface';

@Injectable({
  providedIn: 'root',
})
export class CommentService {
  private readonly http = inject(HttpClient);

  getAllByIdPicture(id: Signal<number>) {
    return httpResource<Comment[]>(() => environment.serverUrl + `/api/picture/${id()}/comment`);
  }

  addComment(comment: PostComment) {
    return this.http.post<Comment>('/api/comment', comment);
  }
}
