import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface Despesa {
  descricao: string;
  valor: number | null;
  categoria: string;
}

@Component({
  selector: 'app-cadastro-despesa',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './cadastro-despesa.html',
  styleUrl: './cadastro-despesa.css',
})
export class CadastroDespesa {
  despesa: Despesa[] = [];
  novaDespesa: Despesa = { descricao: '', valor: null, categoria: '' };

  categorias = ['Alimentação', 'Transporte', 'Moradia', 'lazer', 'Outros'];

  adicionar() {
    if (this.novaDespesa.descricao && this.novaDespesa.valor && this.novaDespesa.valor > 0) {
      this.despesa.push({ ...this.novaDespesa });
      this.novaDespesa = { descricao: '', valor: null, categoria: '' };
    }
  }

  remover(i: number) {
    this.despesa.splice(i, 1);
  }

  constructor(private router: Router) {}

  voltar() {
    this.router.navigate(['/dashboard']);
  }
}
