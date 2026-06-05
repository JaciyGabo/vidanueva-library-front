import { Component, OnInit, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import type { Book } from '../../../core/models/book.model';
import { BookService } from '../book.service';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.scss',
})
export class BookListComponent implements OnInit {
  private readonly bookService = inject(BookService);

  protected readonly books = signal<Book[]>([]);
  protected readonly total = signal(0);
  protected readonly page = signal(1);
  protected readonly loading = signal(false);
  protected readonly limit = 20;

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.loading.set(true);
    this.bookService.list(this.page(), this.limit).subscribe({
      next: (res) => {
        this.books.set(res.data);
        this.total.set(res.total);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Failed to load books', err);
        this.loading.set(false);
      },
    });
  }

  deleteBook(id: number): void {
    if (!confirm('Delete this book? This will also delete all its copies.')) return;
    this.bookService.delete(id).subscribe({
      next: () => this.loadBooks(),
      error: (err) => console.error('Failed to delete book', err),
    });
  }

  nextPage(): void {
    this.page.update((p) => p + 1);
    this.loadBooks();
  }

  prevPage(): void {
    if (this.page() > 1) {
      this.page.update((p) => p - 1);
      this.loadBooks();
    }
  }

  get hasMore(): boolean {
    return this.page() * this.limit < this.total();
  }
}
