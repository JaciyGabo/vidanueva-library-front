import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MemberStatus } from '../../../core/models/member.model';
import { MemberService } from '../member.service';

@Component({
  selector: 'app-member-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './member-form.component.html',
  styleUrl: './member-form.component.scss',
})
export class MemberFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly memberService = inject(MemberService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly form: FormGroup;
  protected readonly isEdit = signal(false);
  protected readonly saving = signal(false);
  protected readonly statuses = Object.values(MemberStatus);

  constructor() {
    this.form = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      status: [MemberStatus.Active],
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit.set(true);
      this.memberService.getById(Number(id)).subscribe({
        next: (member) => this.form.patchValue(member),
        error: (err) => console.error('Failed to load member', err),
      });
    }
  }

  save(): void {
    if (this.form.invalid) return;
    this.saving.set(true);

    const request = this.isEdit()
      ? this.memberService.update(Number(this.route.snapshot.paramMap.get('id')), this.form.value)
      : this.memberService.create(this.form.value);

    request.subscribe({
      next: () => this.router.navigate(['/members']),
      error: (err) => {
        console.error('Failed to save member', err);
        this.saving.set(false);
      },
    });
  }
}
