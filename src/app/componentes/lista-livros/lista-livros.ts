import { Component, OnInit } from '@angular/core';
import { GeneroLiterario } from '../livro/livro.interface';
import { GeneroLiterarioComponent } from '../genero-literario/genero-literario.component';
import { Livros } from '../livro/livro.interface';
import { livros } from '../../mock-livros';

@Component({
  selector: 'app-lista-livros',
  imports: [GeneroLiterarioComponent],
  templateUrl: './lista-livros.html',
  styleUrl: './lista-livros.css',
})
export class ListaLivros implements OnInit {
  generos: GeneroLiterario[] = [];
  livrosPorGenero: Map<string, Livros[]> = new Map();

ngOnInit() {
  livros.forEach((livro) => {
    const generoId = livro.genero.id;
    if (!this.livrosPorGenero.has(generoId)) {
      this.livrosPorGenero.set(generoId, []);
    }
    this.livrosPorGenero.get(generoId)?.push(livro);
  });

  this.generos = [
    {
      id: 'biografia',
      value: 'Biografia',
      livros: this.livrosPorGenero.get('biografia') ?? []
    },
    {
      id: 'historia',
      value: 'História',
      livros: this.livrosPorGenero.get('historia') ?? []
    },
    {
      id: 'desenvolvimento',
      value: 'Desenvolvimento Pessoal',
      livros: this.livrosPorGenero.get('desenvolvimento') ?? []
    },
    {
      id: 'suspense',
      value: 'Suspense',
      livros: this.livrosPorGenero.get('suspense') ?? []
    },
    {
      id: 'ficcao',
      value: 'Ficção',
      livros: this.livrosPorGenero.get('ficcao') ?? []
    }
  ];
}


}
