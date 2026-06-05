import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BookService } from '../book.service';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './book-form.component.html',
  styleUrl: './book-form.component.scss',
})
export class BookFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly bookService = inject(BookService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly form: FormGroup;
  protected readonly isEdit = signal(false);
  protected readonly saving = signal(false);
  protected readonly lookedUp = signal(false);

  constructor() {
    this.form = this.fb.group({
      isbn: ['', [Validators.required]],
      title: ['', [Validators.required]],
      author: ['', [Validators.required]],
      publisher: [''],
      year: [new Date().getFullYear(), [Validators.required, Validators.min(1000)]],
      category: [''],
      synopsis: [''],
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit.set(true);
      this.bookService.getById(Number(id)).subscribe({
        next: (book) => this.form.patchValue(book),
        error: (err) => console.error('Failed to load book', err),
      });
    }
  }

  lookupIsbn(): void {
    const isbn = this.form.get('isbn')?.value;
    if (!isbn) return;

    this.bookService.lookupIsbn(isbn).subscribe({
      next: (book) => {
        this.form.patchValue({
          title: book.title,
          author: book.author,
          publisher: book.publisher,
          year: book.year,
          category: book.category,
          synopsis: book.synopsis,
        });
        this.lookedUp.set(true);
      },
      error: (err) => console.error('ISBN lookup failed', err),
    });
  }

  save(): void {
    if (this.form.invalid) return;
    this.saving.set(true);

    const request = this.isEdit()
      ? this.bookService.update(Number(this.route.snapshot.paramMap.get('id')), this.form.value)
      : this.bookService.create(this.form.value);

    request.subscribe({
      next: () => this.router.navigate(['/books']),
      error: (err) => {
        console.error('Failed to save book', err);
        this.saving.set(false);
      },
    });
  }
}
