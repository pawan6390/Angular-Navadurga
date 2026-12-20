/** Where a picture came from and under which terms it may be used. Fill this in when you add a real photo. */
export interface ImageCredit {
  author: string;
  source: string;
  license: string;
  url?: string;
}

/**
 * A picture reference. `src` is resolved against the app's base href, so
 * "images/navadurga/shailputri.jpg" means public/images/navadurga/shailputri.jpg.
 * `credit` stays undefined until a real, legally usable photograph has been added.
 */
export interface ImageAsset {
  src: string;
  alt: string;
  credit?: ImageCredit;
}
