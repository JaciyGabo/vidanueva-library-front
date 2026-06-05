export enum CopyState {
  New = 'New',
  Good = 'Good',
  Fair = 'Fair',
  Damaged = 'Damaged',
}

export enum Availability {
  Available = 'Available',
  Loaned = 'Loaned',
  Reserved = 'Reserved',
}

export interface Copy {
  id: string;
  bookId: number;
  qrValue: string;
  state: CopyState;
  availability: Availability;
  createdAt: string;
}

export type CreateCopyInput = {
  bookId: number;
  state: CopyState;
  availability: Availability;
};
