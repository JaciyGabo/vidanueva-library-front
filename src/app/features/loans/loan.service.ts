import { Injectable, inject } from '@angular/core';
import { HttpClient, type HttpContext } from '@angular/common/http';
import type { Observable } from 'rxjs';
import type { Loan, CreateLoanInput } from '../../core/models/loan.model';
import type { PaginatedResponse } from '../../core/models/paginated-response.model';

const API = '/api/loans';

@Injectable({ providedIn: 'root' })
export class LoanService {
  private readonly http = inject(HttpClient);

  list(page = 1, limit = 20): Observable<PaginatedResponse<Loan>> {
    return this.http.get<PaginatedResponse<Loan>>(API, {
      params: { page, limit },
    });
  }

  create(input: CreateLoanInput): Observable<Loan> {
    return this.http.post<Loan>(API, input);
  }

  returnLoan(id: number): Observable<Loan> {
    return this.http.put<Loan>(`${API}/${id}/return`, {});
  }
}
