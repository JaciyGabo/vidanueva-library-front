import { Routes } from '@angular/router';

export const MEMBER_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./member-list/member-list.component').then((m) => m.MemberListComponent),
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./member-form/member-form.component').then((m) => m.MemberFormComponent),
  },
  {
    path: ':id/edit',
    loadComponent: () =>
      import('./member-form/member-form.component').then((m) => m.MemberFormComponent),
  },
];
