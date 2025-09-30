import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { CadastroReceita } from './cadastro-receita/cadastro-receita';
import { CadastroDespesa } from './cadastro-despesa/cadastro-despesa';
import { ListaReceitasDespesas } from './lista-receitase-despesas/lista-receitase-despesas';
import { Relatorios } from './relatorios/relatorios';

export const routes: Routes = [
  { path: 'dashboard', component: Dashboard },
  { path: 'cadastro-receita', component: CadastroReceita },
  { path: 'cadastro-despesa', component: CadastroDespesa },
  { path: 'lista-receitase-despesas', component: ListaReceitasDespesas },
  { path: 'relatorios', component: Relatorios},
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
];
