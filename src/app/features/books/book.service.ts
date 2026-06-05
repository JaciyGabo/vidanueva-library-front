import { Injectable, inject } from '@angular/core';
import { HttpClient, type HttpContext } from '@angular/common/http';
import type { Observable } from 'rxjs';
import type { Book, CreateBookInput, UpdateBookInput } from '../../core/models/book.model';
import type { Copy } from '../../core/models/copy.model';
import type { PaginatedResponse } from '../../core/models/paginated-response.model';

const API = '/api/books';

@Injectable({ providedIn: 'root' })
export class BookService {
  private readonly http = inject(HttpClient);

  list(page = 1, limit = 20): Observable<PaginatedResponse<Book>> {
    return this.http.get<PaginatedResponse<Book>>(API, {
      params: { page, limit },
    });
  }

  getById(id: number): Observable<Book> {
    return this.http.get<Book>(`${API}/${id}`);
  }

  lookupIsbn(isbn: string): Observable<Book> {
    return this.http.get<Book>(`${API}/isbn/${isbn}`);
  }

  create(input: CreateBookInput): Observable<Book> {
    return this.http.post<Book>(API, input);
  }

  update(id: number, input: UpdateBookInput): Observable<Book> {
    return this.http.put<Book>(`${API}/${id}`, input);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${API}/${id}`);
  }

  getCopies(bookId: number): Observable<Copy[]> {
    return this.http.get<Copy[]>(`${API}/${bookId}/copies`);
  }
}
