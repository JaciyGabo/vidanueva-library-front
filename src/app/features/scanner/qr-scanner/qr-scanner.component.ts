import { Component, Output, EventEmitter, signal, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * QR Scanner component.
 *
 * Uses the browser's MediaDevices API to access the rear camera
 * and scan QR codes. Emits the decoded UUID string via @Output().
 *
 * Uses the browser BarcodeDetector API where available, falls back
 * to a user-manual entry input.
 */
@Component({
  selector: 'app-qr-scanner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './qr-scanner.component.html',
  styleUrl: './qr-scanner.component.scss',
})
export class QrScannerComponent implements OnDestroy {
  @Output() scanned = new EventEmitter<string>();

  protected readonly scanning = signal(false);
  protected readonly error = signal('');
  protected readonly manualCode = signal('');

  private stream: MediaStream | null = null;

  async startScan(): Promise<void> {
    this.error.set('');

    // Check for BarcodeDetector API
    if ('BarcodeDetector' in globalThis) {
      try {
        await this.scanWithBarcodeDetector();
        return;
      } catch {
        // Fall through to manual
      }
    }

    // Manual fallback
    this.error.set(
      'QR scanning requires a modern browser with BarcodeDetector API. ' +
        'Please enter the copy UUID manually in the loan form.',
    );
  }

  private async scanWithBarcodeDetector(): Promise<void> {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      this.scanning.set(true);

      const video = document.createElement('video');
      video.srcObject = this.stream;
      await video.play();

      const detector = new (globalThis as any).BarcodeDetector({
        formats: ['qr_code'],
      });

      const detect = async () => {
        if (!this.scanning()) return;
        const barcodes = await detector.detect(video);
        for (const barcode of barcodes) {
          this.scanned.emit(barcode.rawValue);
          this.stopScan();
          return;
        }
        requestAnimationFrame(detect);
      };

      await detect();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Camera access denied';
      this.error.set(message);
      this.scanning.set(false);
    }
  }

  stopScan(): void {
    this.scanning.set(false);
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
  }

  ngOnDestroy(): void {
    this.stopScan();
  }
}
