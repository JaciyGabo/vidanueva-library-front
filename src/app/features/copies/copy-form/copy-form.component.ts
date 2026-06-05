import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CopyState, Availability } from '../../../core/models/copy.model';
import { CopyService } from '../copy.service';

@Component({
  selector: 'app-copy-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './copy-form.component.html',
  styleUrl: './copy-form.component.scss',
})
export class CopyFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly copyService = inject(CopyService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly form: FormGroup;
  protected readonly saving = signal(false);
  protected readonly states = Object.values(CopyState);

  constructor() {
    this.form = this.fb.group({
      bookId: [null, [Validators.required]],
      state: [CopyState.New, [Validators.required]],
      availability: [{ value: Availability.Available, disabled: true }],
    });
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      if (params['bookId']) {
        this.form.patchValue({ bookId: Number(params['bookId']) });
      }
    });
  }

  save(): void {
    if (this.form.invalid) return;
    this.saving.set(true);

    this.copyService.create(this.form.getRawValue()).subscribe({
      next: () => this.router.navigate(['/copies'], { queryParams: { bookId: this.form.value.bookId } }),
      error: (err) => {
        console.error('Failed to create copy', err);
        this.saving.set(false);
      },
    });
  }
}
