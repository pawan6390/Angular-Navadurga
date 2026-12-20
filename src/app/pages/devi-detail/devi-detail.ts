import { Component, computed, effect, inject, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { DeviService } from '../../core/services/devi.service';
import { Devi } from '../../models/devi.model';
import { AssetImage } from '../../shared/components/asset-image/asset-image';

/** The resolved Devi arrives as an input (see withComponentInputBinding and deviResolver). */
@Component({
  selector: 'app-devi-detail',
  imports: [RouterLink, MatButtonModule, MatIconModule, AssetImage],
  templateUrl: './devi-detail.html',
  styleUrl: './devi-detail.scss',
})
export class DeviDetail {
  private readonly deviService = inject(DeviService);
  private readonly titleService = inject(Title);

  readonly devi = input.required<Devi>();

  protected readonly neighbours = computed(() => this.deviService.getNeighbours(this.devi().slug));

  constructor() {
    effect(() => {
      const { nameEn, nameHi, day } = this.devi();
      this.titleService.setTitle(`${nameEn} (${nameHi}), Day ${day} | Navadurga`);
    });
  }
}
