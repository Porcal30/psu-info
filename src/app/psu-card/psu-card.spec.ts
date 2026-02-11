import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PsuCard } from './psu-card';

describe('PsuCard', () => {
  let component: PsuCard;
  let fixture: ComponentFixture<PsuCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PsuCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PsuCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});