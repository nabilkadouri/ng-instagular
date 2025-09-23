import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommentsByPost } from './comments-by-post';

describe('CommentsByPost', () => {
  let component: CommentsByPost;
  let fixture: ComponentFixture<CommentsByPost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommentsByPost]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommentsByPost);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
