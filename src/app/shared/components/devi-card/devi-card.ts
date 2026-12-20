import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { Devi } from '../../../models/devi.model';
import { AssetImage } from '../asset-image/asset-image';

@Component({
  selector: 'app-devi-card',
  imports: [RouterLink, MatButtonModule, AssetImage],
  templateUrl: './devi-card.html',
  styleUrl: './devi-card.scss',
})
export class DeviCard {
  readonly devi = input.required<Devi>();
}
