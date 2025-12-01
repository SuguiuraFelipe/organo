export interface Livros {
    titulo: string,
    autoria: string,
    favorito: boolean,
    genero: GeneroLiterario,
    imagem: string,
}

export interface GeneroLiterario {
    id: string,
    value: string,
    livros: Livros[]
}