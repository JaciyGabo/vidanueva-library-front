import { Component, OnInit, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import type { Member } from '../../../core/models/member.model';
import { MemberService } from '../../members/member.service';

@Component({
  selector: 'app-member-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './member-list.component.html',
  styleUrl: './member-list.component.scss',
})
export class MemberListComponent implements OnInit {
  private readonly memberService = inject(MemberService);

  protected readonly members = signal<Member[]>([]);
  protected readonly total = signal(0);
  protected readonly page = signal(1);
  protected readonly statusFilter = signal('');
  protected readonly limit = 20;

  ngOnInit(): void {
    this.loadMembers();
  }

  loadMembers(): void {
    this.memberService.list(this.page(), this.limit, this.statusFilter() || undefined).subscribe({
      next: (res) => {
        this.members.set(res.data);
        this.total.set(res.total);
      },
      error: (err) => console.error('Failed to load members', err),
    });
  }

  filterByStatus(status: string): void {
    this.statusFilter.set(status);
    this.page.set(1);
    this.loadMembers();
  }

  nextPage(): void {
    this.page.update((p) => p + 1);
    this.loadMembers();
  }

  prevPage(): void {
    if (this.page() > 1) {
      this.page.update((p) => p - 1);
      this.loadMembers();
    }
  }

  get hasMore(): boolean {
    return this.page() * this.limit < this.total();
  }
}
