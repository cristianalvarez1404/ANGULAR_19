import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IncrementalHidration } from './incremental-hidration';

describe('IncrementalHidration', () => {
  let component: IncrementalHidration;
  let fixture: ComponentFixture<IncrementalHidration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IncrementalHidration]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IncrementalHidration);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
