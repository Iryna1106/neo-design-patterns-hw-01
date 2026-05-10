import { AbstractBook } from "./AbstractBook";

export class Author {
  private readonly _name: string;
  private readonly _books: AbstractBook[] = [];

  constructor(name: string) {
    this._name = name;
  }

  get name(): string {
    return this._name;
  }

  get books(): readonly AbstractBook[] {
    return this._books;
  }

  addBook(book: AbstractBook): void {
    this._books.push(book);
  }
}
