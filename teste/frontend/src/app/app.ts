
import { Component, signal, OnInit } from '@angular/core';
import {ChangeDetectorRef} from '@angular/core';  //ChangeDetectorRef é uma ferramenta do Angular que permite controlar a atualização da tela.
import { RouterOutlet } from '@angular/router';
import { CommonModule, registerLocaleData } from '@angular/common';
import localePtBr from '@angular/common/locales/pt';
import { FormsModule } from '@angular/forms';

import { MovimentacaoService } from './services/movimentacao';

registerLocaleData(localePtBr);

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  protected readonly title = signal('frontend');

  movimentacoes: any[] = [];

  movimentacao = {
    tipo: 'receita',
    descricao: '',
    categoria: '',
    valor: 0,
    data: ''
  };

  filtroCategoria = '';
  idEdicao: string | null = null;

  constructor(
    private servico: MovimentacaoService,
    private cdr: ChangeDetectorRef  // Permite atualizar a tela após receber os dados da API
  ) { }

  ngOnInit(): void {
    this.listar();
  }

  listar(): void {
    this.servico.listar().subscribe({
      next: (dados) => {
        this.movimentacoes = [...dados];
        this.cdr.detectChanges();   // Permite atualizar a tela após receber os dados da API
      },
      error: (erro) => {
        console.error('Erro ao listar movimentações:', erro);
      }
    });
  }

  cadastrar(): void {
    if (this.idEdicao) {
      this.servico.editar(this.idEdicao, this.movimentacao).subscribe({
        next: () => {
          this.limparFormulario();
          this.listar();
        },
        error: (erro) => {
          console.error('Erro ao editar movimentação:', erro);
          alert('Não foi possível editar a movimentação.');
        }
      });
    } else {
      this.servico.cadastrar(this.movimentacao).subscribe({
        next: () => {
          this.limparFormulario();
          this.listar();
        },
        error: (erro) => {
          console.error('Erro ao cadastrar movimentação:', erro);
          alert('Não foi possível cadastrar a movimentação.');
        }
      });
    }
  }

  excluir(id: string): void {
    if (confirm('Deseja excluir esta movimentação?')) {
      this.servico.excluir(id).subscribe({
        next: () => this.listar(),
        error: (erro) => {
          console.error('Erro ao excluir movimentação:', erro);
          alert('Não foi possível excluir a movimentação.');
        }
      });
    }
  }

  editar(item: any): void {
    this.idEdicao = item._id;

    this.movimentacao = {
      tipo: item.tipo,
      descricao: item.descricao,
      categoria: item.categoria,
      valor: item.valor,
      data: item.data.substring(0, 10)
    };
  }

  get movimentacoesFiltradas(): any[] {
    if (!this.filtroCategoria) {
      return this.movimentacoes;
    }

    return this.movimentacoes.filter(
      item => item.categoria === this.filtroCategoria
    );
  }

  get categorias(): string[] {
    return [...new Set(this.movimentacoes.map(item => item.categoria))];
  }

  get saldo(): number {
    return this.movimentacoes.reduce((total, item) => {
      return item.tipo === 'receita'
        ? total + item.valor
        : total - item.valor;
    }, 0);
  }

  get totalReceitas(): number {
    return this.movimentacoes
      .filter(item => item.tipo === 'receita')
      .reduce((total, item) => total + item.valor, 0);
  }

  get totalDespesas(): number {
    return this.movimentacoes
      .filter(item => item.tipo === 'despesa')
      .reduce((total, item) => total + item.valor, 0);
  }

  limparFormulario(): void {
    this.idEdicao = null;

    this.movimentacao = {
      tipo: 'receita',
      descricao: '',
      categoria: '',
      valor: 0,
      data: ''
    };
  }
}
