import { ImageAsset } from './image.model';

export type GalleryCategory = 'devi' | 'temple';

export interface GalleryImage {
  id: string;
  category: GalleryCategory;
  title: string;
  caption: string;
  asset: ImageAsset;
  /** Page this picture belongs to, so the viewer can link back to it. */
  link: string[];
}
