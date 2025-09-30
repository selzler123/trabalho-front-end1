import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface Receita {
  descricao: string;
  valor: number;
  categoria: string;
  editando?: boolean;
}

interface Despesa {
  descricao: string;
  valor: number;
  categoria: string;
  editando?: boolean;
}

@Component({
  selector: 'app-lista-receitase-despesas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lista-receitase-despesas.html',
  styleUrl: './lista-receitase-despesas.css',
})
export class ListaReceitasDespesas {
  receitas: Receita[] = [
    { descricao: 'Salário', valor: 3500, categoria: 'Salário' },
    { descricao: 'Investimento', valor: 500, categoria: 'Investimentos' },
  ];

  despesas: Despesa[] = [
    { descricao: 'Aluguel', valor: 1200, categoria: 'Moradia' },
    { descricao: 'Transporte', valor: 400, categoria: 'Transporte' },
  ];

  filtro: string = '';

  novaReceita: Receita = { descricao: '', valor: 0, categoria: '' };
  novaDespesa: Despesa = { descricao: '', valor: 0, categoria: '' };
  mostrarFormReceita: boolean = false;
  mostrarFormDespesa: boolean = false;

  get receitasFiltradas() {
    return this.receitas.filter((r) =>
      r.descricao.toLowerCase().includes(this.filtro.toLowerCase())
    );
  }

  get despesasFiltradas() {
    return this.despesas.filter((d) =>
      d.descricao.toLowerCase().includes(this.filtro.toLowerCase())
    );
  }

  removerReceita(i: number) {
    this.receitas.splice(i, 1);
  }

  removerDespesa(i: number) {
    this.despesas.splice(i, 1);
  }

  adicionarReceita() {
    if (this.novaReceita.descricao && this.novaReceita.valor > 0 && this.novaReceita.categoria) {
      this.receitas.push({...this.novaReceita});
      this.novaReceita = { descricao: '', valor: 0, categoria: '' };
      this.mostrarFormReceita = false;
    }
  }

  adicionarDespesa() {
    if (this.novaDespesa.descricao && this.novaDespesa.valor > 0 && this.novaDespesa.categoria) {
      this.despesas.push({...this.novaDespesa});
      this.novaDespesa = { descricao: '', valor: 0, categoria: '' };
      this.mostrarFormDespesa = false;
    }
  }

  toggleFormReceita() {
    this.mostrarFormReceita = !this.mostrarFormReceita;
    this.mostrarFormDespesa = false;
  }

  toggleFormDespesa() {
    this.mostrarFormDespesa = !this.mostrarFormDespesa;
    this.mostrarFormReceita = false;
  }

  cancelarReceita() {
    this.mostrarFormReceita = false;
    this.novaReceita = { descricao: '', valor: 0, categoria: '' };
  }

  cancelarDespesa() {
    this.mostrarFormDespesa = false;
    this.novaDespesa = { descricao: '', valor: 0, categoria: '' };
  }

  constructor(private router: Router) {}
  voltar() {
    this.router.navigate(['/dashboard']);
  }
}
