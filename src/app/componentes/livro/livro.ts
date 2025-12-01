import { Component, input } from '@angular/core';
import { Livros } from './livro.interface';
import { CommonModule, NgClass } from '@angular/common';

@Component({
  selector: 'app-livro',
  imports: [NgClass, CommonModule],
  templateUrl: './livro.html',
  styleUrl: './livro.css',
})
export class Livro {

  livro = input.required<Livros>();

  alternarFavorito() {
    this.livro().favorito = !this.livro().favorito
  }
}
