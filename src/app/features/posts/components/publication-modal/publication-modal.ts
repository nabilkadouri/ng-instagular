import { Component, model, output } from '@angular/core';

@Component({
  selector: 'app-publication-modal',
  imports: [],
  templateUrl: './publication-modal.html',
  styleUrl: './publication-modal.css'
})
export class PublicationModal {

  open = model.required<boolean>();

  close() {
    this.open.set(false);
  }

}
