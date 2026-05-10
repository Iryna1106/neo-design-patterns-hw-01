import { AbstractBook } from "./AbstractBook";
import { Author } from "./Author";

export class Book extends AbstractBook {
  private readonly _author: Author;

  constructor(title: string, year: number, author: Author) {
    super(title, year);
    this._author = author;
    author.addBook(this);
  }

  get author(): Author {
    return this._author;
  }

  getDescription(): string {
    return `Book "${this.title}" (${this.year}) by ${this._author.name}`;
  }
}
