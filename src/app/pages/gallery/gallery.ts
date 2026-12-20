import { Component, computed, inject, signal } from '@angular/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { GalleryService } from '../../core/services/gallery.service';
import { GalleryCategory } from '../../models/gallery-image.model';
import { ImageGallery } from '../../shared/components/image-gallery/image-gallery';
import { PageHeader } from '../../shared/components/page-header/page-header';

type CategoryFilter = GalleryCategory | 'all';

@Component({
  selector: 'app-gallery',
  imports: [MatButtonToggleModule, ImageGallery, PageHeader],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
})
export class Gallery {
  private readonly galleryService = inject(GalleryService);

  protected readonly category = signal<CategoryFilter>('all');
  protected readonly images = computed(() => this.galleryService.getImages(this.category()));

  protected setCategory(value: CategoryFilter): void {
    this.category.set(value);
  }
}
