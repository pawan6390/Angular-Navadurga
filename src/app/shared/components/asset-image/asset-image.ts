import { Component, input, linkedSignal } from '@angular/core';
import { ImageAsset } from '../../../models/image.model';

type LoadState = 'loading' | 'loaded' | 'error';

/**
 * Shows an image with a loading skeleton and a clearly labelled fallback when the
 * file is missing or fails to load. The fallback never pretends to be a photograph.
 */
@Component({
  selector: 'app-asset-image',
  templateUrl: './asset-image.html',
  styleUrl: './asset-image.scss',
})
export class AssetImage {
  readonly asset = input.required<ImageAsset>();
  /** CSS aspect-ratio value, e.g. "4 / 5". Reserving the space avoids layout shift. */
  readonly ratio = input('4 / 3');
  readonly fit = input<'cover' | 'contain'>('cover');
  /** Use true for the single image at the top of a page, so it loads straight away. */
  readonly priority = input(false);

  // Starts again from "loading" whenever a different asset is bound, e.g. when moving to the next Devi.
  protected readonly state = linkedSignal<ImageAsset, LoadState>({
    source: this.asset,
    computation: () => 'loading',
  });
}
