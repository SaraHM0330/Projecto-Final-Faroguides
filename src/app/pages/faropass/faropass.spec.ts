import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Faropass } from './faropass';

describe('Faropass', () => {
  let component: Faropass;
  let fixture: ComponentFixture<Faropass>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Faropass]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Faropass);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
