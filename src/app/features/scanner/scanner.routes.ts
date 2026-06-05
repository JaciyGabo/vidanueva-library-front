import { Routes } from '@angular/router';

export const SCANNER_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./qr-scanner/qr-scanner.component').then((m) => m.QrScannerComponent),
  },
];
