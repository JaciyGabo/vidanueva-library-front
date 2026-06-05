import { inject } from '@angular/core';
import { HttpErrorResponse, type HttpInterceptorFn } from '@angular/common/http';
import { throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

/**
 * Parses RFC 7807 Problem Details from backend error responses
 * and maps common status codes to user-friendly messages.
 *
 * The backend returns:
 * { type, title, status, detail, instance }
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse) {
        const body = error.error;

        // Attempt to extract RFC 7807 fields
        const detail =
          typeof body === 'object' && body !== null && 'detail' in body
            ? String((body as Record<string, unknown>)['detail'])
            : error.message;

        const problemDetail = {
          type: (body as Record<string, unknown>)?.['type'] ?? 'about:blank',
          title: (body as Record<string, unknown>)?.['title'] ?? getDefaultTitle(error.status),
          status: error.status,
          detail,
        };

        console.warn(`[HTTP ${error.status}] ${problemDetail.detail}`);
        return throwError(() => ({ ...error, problemDetail }));
      }

      return throwError(() => error);
    }),
  );
};

function getDefaultTitle(status: number): string {
  switch (status) {
    case 400:
      return 'Bad Request';
    case 403:
      return 'Forbidden';
    case 404:
      return 'Not Found';
    case 409:
      return 'Conflict';
    case 500:
      return 'Internal Server Error';
    default:
      return 'Error';
  }
}
