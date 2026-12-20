import { Injectable, inject } from '@angular/core';
import { GalleryCategory, GalleryImage } from '../../models/gallery-image.model';
import { DeviService } from './devi.service';
import { TempleService } from './temple.service';

@Injectable({ providedIn: 'root' })
export class GalleryService {
  private readonly deviService = inject(DeviService);
  private readonly templeService = inject(TempleService);

  getImages(category: GalleryCategory | 'all' = 'all'): GalleryImage[] {
    const images = [...this.deviImages(), ...this.templeImages()];
    return category === 'all' ? images : images.filter((image) => image.category === category);
  }

  private deviImages(): GalleryImage[] {
    return this.deviService.getAll().map((devi) => ({
      id: `devi-${devi.slug}`,
      category: 'devi',
      title: `${devi.nameEn} (${devi.nameHi})`,
      caption: `Day ${devi.day} of Navratri`,
      asset: devi.image,
      link: ['/devi', devi.slug],
    }));
  }

  private templeImages(): GalleryImage[] {
    return this.templeService.getAll().map((temple) => ({
      id: `temple-${temple.slug}`,
      category: 'temple',
      title: temple.nameEn,
      caption: `${temple.place}, ${temple.state}`,
      asset: temple.image,
      link: ['/temples', temple.slug],
    }));
  }
}
