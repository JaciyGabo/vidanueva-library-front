import { Component, OnInit, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import type { Loan } from '../../../core/models/loan.model';
import { LoanService } from '../../loans/loan.service';

@Component({
  selector: 'app-loan-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './loan-list.component.html',
  styleUrl: './loan-list.component.scss',
})
export class LoanListComponent implements OnInit {
  private readonly loanService = inject(LoanService);

  protected readonly loans = signal<Loan[]>([]);
  protected readonly total = signal(0);
  protected readonly page = signal(1);
  protected readonly limit = 20;

  ngOnInit(): void {
    this.loadLoans();
  }

  loadLoans(): void {
    this.loanService.list(this.page(), this.limit).subscribe({
      next: (res) => {
        this.loans.set(res.data);
        this.total.set(res.total);
      },
      error: (err) => console.error('Failed to load loans', err),
    });
  }

  returnLoan(id: number): void {
    if (!confirm('Mark this loan as returned?')) return;
    this.loanService.returnLoan(id).subscribe({
      next: () => this.loadLoans(),
      error: (err) => console.error('Failed to return loan', err),
    });
  }

  nextPage(): void {
    this.page.update((p) => p + 1);
    this.loadLoans();
  }

  prevPage(): void {
    if (this.page() > 1) {
      this.page.update((p) => p - 1);
      this.loadLoans();
    }
  }

  get hasMore(): boolean {
    return this.page() * this.limit < this.total();
  }
}
