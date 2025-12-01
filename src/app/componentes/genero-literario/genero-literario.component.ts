import { Component, input } from '@angular/core';
import { Livro } from "../livro/livro";
import { GeneroLiterario } from '../livro/livro.interface';
import { CommonModule, NgClass } from '@angular/common';

@Component({
  selector: 'app-genero-literario',
  standalone: true,
  imports: [Livro, NgClass, CommonModule],
  templateUrl: './genero-literario.html',
  styleUrl: './genero-literario.css',
})
export class GeneroLiterarioComponent {
  genero = input.required<GeneroLiterario>();
}
