import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaReceitaseDespesas } from './lista-receitase-despesas';

describe('ListaReceitaseDespesas', () => {
  let component: ListaReceitaseDespesas;
  let fixture: ComponentFixture<ListaReceitaseDespesas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaReceitaseDespesas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListaReceitaseDespesas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
