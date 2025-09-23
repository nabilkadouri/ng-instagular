import { Component, input} from '@angular/core';
import { Post } from '../../../models/postInterface';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';


@Component({
  selector: 'app-picture-card',
  imports: [RouterLink,DatePipe],
  templateUrl: './picture-card.html',
  styleUrl: './picture-card.css',
})
export class PictureCard {
  readonly picture = input.required<Post>();
}
