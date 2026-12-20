import { Component, inject, input } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { GalleryImage } from '../../../models/gallery-image.model';
import { AssetImage } from '../asset-image/asset-image';
import { ImageViewerData, ImageViewerDialog } from '../image-viewer-dialog/image-viewer-dialog';

@Component({
  selector: 'app-image-gallery',
  imports: [MatIconModule, AssetImage],
  templateUrl: './image-gallery.html',
  styleUrl: './image-gallery.scss',
})
export class ImageGallery {
  private readonly dialog = inject(MatDialog);

  readonly images = input.required<readonly GalleryImage[]>();

  protected openViewer(index: number): void {
    this.dialog.open<ImageViewerDialog, ImageViewerData>(ImageViewerDialog, {
      data: { images: this.images(), index },
      width: '900px',
      maxWidth: '95vw',
      autoFocus: 'dialog',
      restoreFocus: true,
      ariaLabel: 'Enlarged image viewer',
    });
  }
}
