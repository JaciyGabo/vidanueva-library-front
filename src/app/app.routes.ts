import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'books',
    loadChildren: () => import('./features/books/books.routes').then((m) => m.BOOK_ROUTES),
  },
  {
    path: 'copies',
    loadChildren: () => import('./features/copies/copies.routes').then((m) => m.COPY_ROUTES),
  },
  {
    path: 'members',
    loadChildren: () => import('./features/members/members.routes').then((m) => m.MEMBER_ROUTES),
  },
  {
    path: 'loans',
    loadChildren: () => import('./features/loans/loans.routes').then((m) => m.LOAN_ROUTES),
  },
  {
    path: 'scanner',
    loadChildren: () => import('./features/scanner/scanner.routes').then((m) => m.SCANNER_ROUTES),
  },
  { path: '', redirectTo: '/books', pathMatch: 'full' },
];
