import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Injectable, Signal } from '@angular/core';
import { Page, Post, Upload } from '../models/postInterface';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private readonly http = inject(HttpClient);

  getAll(page?: Signal<number>) {
    return httpResource<Page<Post>>(() => {
      const params: any = {
        pageNumber: page ? page() - 1 : 0,
      };
      return {
        url: environment.serverUrl + `/api/picture`,
        params,
      };
    });
  }

  getOne(id: Signal<number>) {
    return httpResource<Post>(() => environment.serverUrl + `/api/picture/${id()}`);
  }

  add(post: Post) {
    return this.http.post<Post>(`/api/picture`, post);
  }

  upload(picture: File) {
    const formData = new FormData();
    formData.append('image', picture);
    return this.http.post<Upload>('/api/picture/upload', formData);
  }

  addLike(id: Signal<number>) {
    return httpResource<Post>(()=> environment.serverUrl + `/api/picture/ ${id()}/like`);
  }
}
