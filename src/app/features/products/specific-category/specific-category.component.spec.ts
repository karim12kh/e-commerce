import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecificCatergryComponent } from './specific-category.component';

describe('SpecificCatergryComponent', () => {
  let component: SpecificCatergryComponent;
  let fixture: ComponentFixture<SpecificCatergryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpecificCatergryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpecificCatergryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
