import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { GalleryImage } from '../../../models/gallery-image.model';
import { AssetImage } from '../asset-image/asset-image';

export interface ImageViewerData {
  images: readonly GalleryImage[];
  index: number;
}

@Component({
  selector: 'app-image-viewer-dialog',
  imports: [RouterLink, MatDialogModule, MatButtonModule, MatIconModule, AssetImage],
  templateUrl: './image-viewer-dialog.html',
  styleUrl: './image-viewer-dialog.scss',
  host: { '(document:keydown)': 'onKeydown($event)' },
})
export class ImageViewerDialog {
  private readonly data = inject<ImageViewerData>(MAT_DIALOG_DATA);

  protected readonly index = signal(this.data.index);
  protected readonly total = this.data.images.length;
  protected readonly current = computed(() => this.data.images[this.index()]);

  protected showPrevious(): void {
    this.index.update((i) => (i - 1 + this.total) % this.total);
  }

  protected showNext(): void {
    this.index.update((i) => (i + 1) % this.total);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowLeft') {
      this.showPrevious();
    } else if (event.key === 'ArrowRight') {
      this.showNext();
    }
  }
}
