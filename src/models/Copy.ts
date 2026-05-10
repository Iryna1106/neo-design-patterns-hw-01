import { AbstractBook } from "./AbstractBook";

export class Copy {
  private readonly _book: AbstractBook;
  private _isAvailable: boolean = true;

  constructor(book: AbstractBook) {
    this._book = book;
  }

  get book(): AbstractBook {
    return this._book;
  }

  isCopyAvailable(): boolean {
    return this._isAvailable;
  }

  markBorrowed(): void {
    this._isAvailable = false;
  }

  markAvailable(): void {
    this._isAvailable = true;
  }
}
