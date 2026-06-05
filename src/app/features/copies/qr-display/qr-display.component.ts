import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ParamMap } from '@angular/router';
import { CopyService } from '../copy.service';

@Component({
  selector: 'app-qr-display',
  standalone: true,
  imports: [],
  templateUrl: './qr-display.component.html',
  styleUrl: './qr-display.component.scss',
})
export class QrDisplayComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly copyService = inject(CopyService);

  protected readonly qrUrl = signal('');
  protected readonly copyId = signal('');

  ngOnInit(): void {
    this.route.paramMap.subscribe((params: ParamMap) => {
      const id = params.get('id');
      if (id) {
        this.copyId.set(id);
        this.qrUrl.set(this.copyService.getQrUrl(id));
      }
    });
  }
}
