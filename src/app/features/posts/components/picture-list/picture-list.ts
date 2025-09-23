import { Component, input } from '@angular/core';
import { PictureCard } from './picture-card/picture-card';
import { Post } from '../../models/postInterface';

@Component({
  selector: 'app-picture-list',
  imports: [PictureCard],
  templateUrl: './picture-list.html',
  styleUrl: './picture-list.css',
})
export class PictureList {
  readonly pictures = input.required<Post[] | undefined>();
}
