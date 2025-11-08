import { Routes } from '@angular/router';
import { ProdutoListagemComponent } from './pages/produto-listagem/produto-listagem';
import { ProdutoFormComponent } from './pages/produto-form/produto-form';

export const routes: Routes = [
  { path: '', redirectTo: '/produtos', pathMatch: 'full' },
  { path: 'produtos', component: ProdutoListagemComponent },
  { path: 'produtos/novo', component: ProdutoFormComponent },
  { path: 'produtos/:id/editar', component: ProdutoFormComponent }
];
