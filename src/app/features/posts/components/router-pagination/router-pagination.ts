import { Component, input } from '@angular/core';
import { Page } from '../../models/postInterface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-router-pagination',
  imports: [RouterLink],
  templateUrl: './router-pagination.html',
  styleUrl: './router-pagination.css'
})
export class RouterPagination {
  readonly paginated = input.required<Page<any>>();
  readonly pageNumber = input.required<number>();
}
