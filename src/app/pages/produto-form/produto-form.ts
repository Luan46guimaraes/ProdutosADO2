import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProdutoService } from '../../core/services/produto';
import { Produto } from '../../core/services/types';

@Component({
  selector: 'app-produto-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './produto-form.html',
  styleUrls: ['./produto-form.css']
})
export class ProdutoFormComponent implements OnInit {

  // objeto base para criação/edição
  produto: Produto = { nome: '', descricao: '', preco: 0, estoque: 0 };

  // variável que guarda o ID caso esteja editando
  id: number | null = null;

  constructor(
    private produtoService: ProdutoService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // pega o id da URL (se existir)
    const idParam = this.route.snapshot.paramMap.get('id');
    this.id = idParam ? Number(idParam) : null;

    // se tiver id, estamos em modo "editar"
    if (this.id) {
      this.produtoService.buscarPorId(this.id).subscribe((prod) => {
        this.produto = prod;
      });
    }
  }

  salvar(): void {
    if (this.id) {
      // modo edição
      this.produtoService.atualizar(this.id, this.produto).subscribe(() => {
        alert('Produto atualizado com sucesso!');
        this.router.navigate(['/produtos']);
      });
    } else {
      // modo criação
      this.produtoService.criar(this.produto).subscribe(() => {
        alert('Produto cadastrado com sucesso!');
        this.router.navigate(['/produtos']);
      });
    }
  }

  voltar(): void {
    this.router.navigate(['/produtos']);
  }
}
