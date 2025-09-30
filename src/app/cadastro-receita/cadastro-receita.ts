import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface Receita {
  descricao: string;
  valor: number |  null;
  categoria: string;
}

@Component({
  selector: 'app-cadastro-receita',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './cadastro-receita.html',
  styleUrl: './cadastro-receita.css'
})
export class CadastroReceita {
  receitas: Receita[] = [];
  novaReceita: Receita = {descricao: '', valor: null, categoria: ''};

  categorias = ['Salário', 'Freelance', 'Investimentos', 'Outros'];

  adicionar() {
    if (this.novaReceita.descricao && this.novaReceita.valor && this.novaReceita.valor > 0) {
      this.receitas.push({ ...this.novaReceita });
      this.novaReceita = { descricao: '', valor: null, categoria: '' };
    }
  }

  remover(i: number) {
    this.receitas.splice(i, 1);
  }

  constructor(private router: Router) {}

  voltar() {
    this.router.navigate(['/dashboard']);
  }
}


