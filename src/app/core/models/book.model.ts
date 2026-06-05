export interface Book {
  id: number;
  isbn: string;
  title: string;
  author: string;
  publisher: string;
  year: number;
  category: string;
  synopsis: string;
  createdAt: string;
  updatedAt: string;
}

export type CreateBookInput = Omit<Book, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateBookInput = Partial<CreateBookInput>;
