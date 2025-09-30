import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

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
  selector: 'app-relatorios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './relatorios.html',
  styleUrl: './relatorios.css'
})
export class Relatorios {
  receitas: Receita[] = [
    { descricao: 'Salário', valor: 3500, categoria: 'Salário' },
    { descricao: 'Investimento', valor: 500, categoria: 'Investimentos' }
  ];

  despesas: Despesa[] = [
    { descricao: 'Aluguel', valor: 1200, categoria: 'Moradia' },
    { descricao: 'Transporte', valor: 400, categoria: 'Transporte' },
    { descricao: 'Mercado', valor: 600, categoria: 'Alimentação' }
  ];

  // Totais
  get totalReceitas(): number {
    return this.receitas.reduce((soma, r) => soma + r.valor, 0);
  }

  get totalDespesas(): number {
    return this.despesas.reduce((soma, d) => soma + d.valor, 0);
  }

  get saldoFinal(): number {
    return this.totalReceitas - this.totalDespesas;
  }

  get mediaDespesas(): number {
    return this.despesas.length > 0 ? this.totalDespesas / this.despesas.length : 0;
  }

  get porcentagens(): { categoria: string; percentual: number }[] {
    return this.despesas.map(d => ({
      categoria: d.categoria,
      percentual: (d.valor / this.totalDespesas) * 100
    }));
  }

  editarReceita(r: Receita) {
    r.editando = true;
  }

  salvarReceita(r: Receita) {
    if (r.descricao && r.valor > 0 && r.categoria) {
      r.editando = false;
    }
  }

  editarDespesa(d: Despesa) {
    d.editando = true;
  }

  salvarDespesa(d: Despesa) {
    if (d.descricao && d.valor > 0 && d.categoria) {
      d.editando = false;
    }
  }
}
