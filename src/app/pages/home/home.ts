import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { HERO_IMAGE } from '../../data/image-assets.data';
import { DeviService } from '../../core/services/devi.service';
import { TempleService } from '../../core/services/temple.service';
import { AssetImage } from '../../shared/components/asset-image/asset-image';
import { DeviCard } from '../../shared/components/devi-card/devi-card';
import { TempleCard } from '../../shared/components/temple-card/temple-card';

interface DaySet {
  days: string;
  power: string;
  text: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, MatButtonModule, MatIconModule, AssetImage, DeviCard, TempleCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly heroImage = HERO_IMAGE;
  protected readonly devis = inject(DeviService).getAll();
  protected readonly featuredTemples = inject(TempleService).getFeatured(4);

  // A widely told grouping of the nine nights into three sets of three.
  protected readonly daySets: readonly DaySet[] = [
    {
      days: 'Days 1 to 3',
      power: 'Durga: strength',
      text: 'The first three nights are given to the Devi as the power that removes fear and impurity, through Shailputri, Brahmacharini and Chandraghanta.',
    },
    {
      days: 'Days 4 to 6',
      power: 'Lakshmi: abundance',
      text: 'The middle nights are linked with prosperity and wellbeing, through Kushmanda, Skandamata and Katyayani.',
    },
    {
      days: 'Days 7 to 9',
      power: 'Saraswati: wisdom',
      text: 'The last three nights turn to knowledge and attainment, through Kalaratri, Mahagauri and Siddhidatri.',
    },
  ];
}
