import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HandleAreaComponent } from './handle-area.component';

describe('HandleAreaComponent', () => {
  let component: HandleAreaComponent;
  let fixture: ComponentFixture<HandleAreaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HandleAreaComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(HandleAreaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
