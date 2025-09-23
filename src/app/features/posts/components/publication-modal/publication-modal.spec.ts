import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PublicationModal } from './publication-modal';

describe('PublicationModal', () => {
  let component: PublicationModal;
  let fixture: ComponentFixture<PublicationModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PublicationModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PublicationModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
