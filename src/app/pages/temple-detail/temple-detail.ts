import { Component, computed, effect, inject, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { TempleService } from '../../core/services/temple.service';
import { Temple } from '../../models/temple.model';
import { AssetImage } from '../../shared/components/asset-image/asset-image';

const PEETH_LABELS: Record<Temple['shaktiPeeth'], string> = {
  yes: 'Counted as a Shakti Peeth in tradition',
  disputed: 'Regarded as a Shakti Peeth by some devotees; published lists differ',
  no: 'Not counted among the 51 Shakti Peeths, but a major Devi shrine',
};

@Component({
  selector: 'app-temple-detail',
  imports: [RouterLink, MatButtonModule, MatIconModule, AssetImage],
  templateUrl: './temple-detail.html',
  styleUrl: './temple-detail.scss',
})
export class TempleDetail {
  private readonly templeService = inject(TempleService);
  private readonly titleService = inject(Title);

  readonly temple = input.required<Temple>();

  protected readonly directionsUrl = computed(() => this.templeService.getDirectionsUrl(this.temple()));
  protected readonly peethLabel = computed(() => PEETH_LABELS[this.temple().shaktiPeeth]);

  constructor() {
    effect(() => {
      const { nameEn, place } = this.temple();
      this.titleService.setTitle(`${nameEn}, ${place} | Navadurga`);
    });
  }
}
