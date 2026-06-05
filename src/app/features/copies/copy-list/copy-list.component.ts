import { Component, OnInit, signal, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import type { Copy } from '../../../core/models/copy.model';
import { BookService } from '../../books/book.service';
import { CopyService } from '../copy.service';

@Component({
  selector: 'app-copy-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './copy-list.component.html',
  styleUrl: './copy-list.component.scss',
})
export class CopyListComponent implements OnInit {
  private readonly copyService = inject(CopyService);
  private readonly bookService = inject(BookService);
  private readonly route = inject(ActivatedRoute);

  protected readonly copies = signal<Copy[]>([]);
  protected bookId: number | null = null;

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.bookId = params['bookId'] ? Number(params['bookId']) : null;
      if (this.bookId) {
        this.loadCopies();
      }
    });
  }

  loadCopies(): void {
    if (!this.bookId) return;
    this.bookService.getCopies(this.bookId).subscribe({
      next: (copies) => this.copies.set(copies),
      error: (err) => console.error('Failed to load copies', err),
    });
  }

  deleteCopy(id: string): void {
    if (!confirm('Delete this copy?')) return;
    this.copyService.delete(id).subscribe({
      next: () => this.loadCopies(),
      error: (err) => console.error('Failed to delete copy', err),
    });
  }
}
