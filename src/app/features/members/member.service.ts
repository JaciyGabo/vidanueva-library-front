import { Injectable, inject } from '@angular/core';
import { HttpClient, type HttpContext } from '@angular/common/http';
import type { Observable } from 'rxjs';
import type { Member, CreateMemberInput, UpdateMemberInput } from '../../core/models/member.model';
import type { PaginatedResponse } from '../../core/models/paginated-response.model';

const API = '/api/members';

@Injectable({ providedIn: 'root' })
export class MemberService {
  private readonly http = inject(HttpClient);

  list(page = 1, limit = 20, status?: string): Observable<PaginatedResponse<Member>> {
    const params: Record<string, string | number> = { page, limit };
    if (status) params['status'] = status;
    return this.http.get<PaginatedResponse<Member>>(API, { params });
  }

  getById(id: number): Observable<Member> {
    return this.http.get<Member>(`${API}/${id}`);
  }

  create(input: CreateMemberInput): Observable<Member> {
    return this.http.post<Member>(API, input);
  }

  update(id: number, input: UpdateMemberInput): Observable<Member> {
    return this.http.put<Member>(`${API}/${id}`, input);
  }
}
