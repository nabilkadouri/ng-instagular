import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RouterPagination } from './router-pagination';

describe('RouterPagination', () => {
  let component: RouterPagination;
  let fixture: ComponentFixture<RouterPagination>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterPagination]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RouterPagination);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
