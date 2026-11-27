import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReadingSessionComponent } from './reading-session';

describe('ReadingSession', () => {
  let component: ReadingSessionComponent;
  let fixture: ComponentFixture<ReadingSessionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReadingSessionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReadingSessionComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
