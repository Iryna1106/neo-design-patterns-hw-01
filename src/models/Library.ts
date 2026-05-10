import { Author } from "./Author";
import { AbstractBook } from "./AbstractBook";
import { Copy } from "./Copy";
import { Reader } from "./Reader";
import { Book } from "./Book";
import { EBook } from "./EBook";

export class Library {
  private readonly _authors: Author[] = [];
  private readonly _books: AbstractBook[] = [];
  private readonly _copies: Copy[] = [];
  private readonly _readers: Reader[] = [];

  addAuthor(author: Author): void {
    this._authors.push(author);
  }

  addBook(book: AbstractBook): void {
    this._books.push(book);
  }

  addCopy(copy: Copy): void {
    this._copies.push(copy);
  }

  addReader(reader: Reader): void {
    this._readers.push(reader);
  }

  get authors(): readonly Author[] {
    return this._authors;
  }

  get books(): readonly AbstractBook[] {
    return this._books;
  }

  get copies(): readonly Copy[] {
    return this._copies;
  }

  get readers(): readonly Reader[] {
    return this._readers;
  }

  getAvailableCopies(): Copy[] {
    return this._copies.filter((c) => c.isCopyAvailable());
  }

  findBooksByAuthor(author: Author): AbstractBook[] {
    return this._books.filter((b) => {
      if (b instanceof Book || b instanceof EBook) {
        return b.author === author;
      }
      return false;
    });
  }
}
