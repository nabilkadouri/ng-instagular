import { Component, inject, input, signal } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { PictureList } from '../../components/picture-list/picture-list';
import { PostService } from '../../api/post-service';
import { RouterPagination } from '../../components/router-pagination/router-pagination';
import { About } from '../../components/about/about';

@Component({
  selector: 'app-home',
  imports: [Hero, PictureList, RouterPagination, About],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly postApi = inject(PostService);

  readonly pageNumber = input(1, { transform: (val) => (val ? Number(val) : 1) });

  protected readonly posts = this.postApi.getAll(this.pageNumber);
}
