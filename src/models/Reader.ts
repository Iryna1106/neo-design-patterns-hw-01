import { Copy } from "./Copy";

export class Reader {
  private readonly _id: string;
  private readonly _name: string;
  private readonly _borrowedCopies: Copy[] = [];

  constructor(id: string, name: string) {
    this._id = id;
    this._name = name;
  }

  get id(): string {
    return this._id;
  }

  get name(): string {
    return this._name;
  }

  get borrowedCopies(): readonly Copy[] {
    return this._borrowedCopies;
  }

  addBorrowedCopy(copy: Copy): void {
    this._borrowedCopies.push(copy);
  }

  removeBorrowedCopy(copy: Copy): void {
    const idx = this._borrowedCopies.indexOf(copy);
    if (idx !== -1) {
      this._borrowedCopies.splice(idx, 1);
    }
  }
}
