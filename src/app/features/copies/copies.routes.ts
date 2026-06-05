import { Routes } from '@angular/router';

export const COPY_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./copy-list/copy-list.component').then((m) => m.CopyListComponent),
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./copy-form/copy-form.component').then((m) => m.CopyFormComponent),
  },
  {
    path: ':id/qr',
    loadComponent: () =>
      import('./qr-display/qr-display.component').then((m) => m.QrDisplayComponent),
  },
];
