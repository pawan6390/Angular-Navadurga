import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AssetImage } from './asset-image';

describe('AssetImage', () => {
  let fixture: ComponentFixture<AssetImage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AssetImage] }).compileComponents();
    fixture = TestBed.createComponent(AssetImage);
    fixture.componentRef.setInput('asset', { src: 'images/navadurga/missing.jpg', alt: 'Test devotional image' });
    await fixture.whenStable();
  });

  it('renders the image with its alt text and a loading skeleton first', () => {
    const img = fixture.nativeElement.querySelector('img') as HTMLImageElement;
    expect(img.getAttribute('alt')).toBe('Test devotional image');
    expect(fixture.nativeElement.querySelector('.skeleton')).not.toBeNull();
  });

  it('shows a clearly labelled fallback when the image fails to load', async () => {
    (fixture.nativeElement.querySelector('img') as HTMLImageElement).dispatchEvent(new Event('error'));
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('img')).toBeNull();
    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('Image unavailable');
    expect(text).toContain('Check your internet connection');
  });

  it('hides the skeleton once the image loads', async () => {
    (fixture.nativeElement.querySelector('img') as HTMLImageElement).dispatchEvent(new Event('load'));
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.skeleton')).toBeNull();
  });
});
