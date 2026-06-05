import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LoanService } from '../loan.service';

@Component({
  selector: 'app-loan-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './loan-form.component.html',
  styleUrl: './loan-form.component.scss',
})
export class LoanFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly loanService = inject(LoanService);
  private readonly router = inject(Router);

  protected readonly form: FormGroup;
  protected readonly saving = signal(false);

  constructor() {
    this.form = this.fb.group({
      copyId: ['', [Validators.required]],
      memberId: ['', [Validators.required]],
      dueDate: ['', [Validators.required]],
    });
  }

  onScannedUuid(uuid: string): void {
    this.form.patchValue({ copyId: uuid });
  }

  save(): void {
    if (this.form.invalid) return;
    this.saving.set(true);

    this.loanService.create(this.form.value).subscribe({
      next: () => this.router.navigate(['/loans']),
      error: (err) => {
        console.error('Failed to create loan', err);
        this.saving.set(false);
      },
    });
  }
}
