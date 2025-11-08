import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import { ProdutoService } from '../../core/services/produto';
import { Produto } from '../../core/services/types';

@Component({
  selector: 'app-produto-listagem',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './produto-listagem.html',
  styleUrls: ['./produto-listagem.css']
})
export class ProdutoListagemComponent implements OnInit {
  produtos: Produto[] = [];

  constructor(
    private produtoService: ProdutoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.listarProdutos();
  }

  listarProdutos(): void {
    this.produtoService.listar().subscribe((dados) => {
      this.produtos = dados;
    });
  }

  novoProduto(): void {
    this.router.navigate(['/produtos/novo']);
  }

  editarProduto(id?: number): void {
    if (id) {
      this.router.navigate(['/produtos', id, 'editar']);
    }
  }

  excluirProduto(id?: number): void {
    console.log('Tentando excluir o produto com ID:', id);

    if (!id) {
      alert('ID inválido para exclusão.');
      return;
    }

    if (confirm('Tem certeza que deseja excluir este produto?')) {
      this.produtoService.excluir(id).subscribe({
        next: () => {
          console.log('Produto excluído com sucesso!');
          alert('Produto excluído com sucesso!');
          this.listarProdutos();
        },
        error: (erro) => {
          console.error('Erro ao excluir o produto:', erro);
          alert('Erro ao excluir o produto. Veja o console.');
        }
      });
    }
  }
}
