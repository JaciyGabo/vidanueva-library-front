import { Injectable, inject } from '@angular/core';
import { HttpClient, type HttpContext } from '@angular/common/http';
import type { Observable } from 'rxjs';
import type { Copy, CreateCopyInput } from '../../core/models/copy.model';

const API = '/api/copies';

@Injectable({ providedIn: 'root' })
export class CopyService {
  private readonly http = inject(HttpClient);

  create(input: CreateCopyInput): Observable<Copy> {
    return this.http.post<Copy>(API, input);
  }

  getById(id: string): Observable<Copy> {
    return this.http.get<Copy>(`${API}/${id}`);
  }

  getQrUrl(id: string): string {
    return `${API}/${id}/qr`;
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${API}/${id}`);
  }
}
