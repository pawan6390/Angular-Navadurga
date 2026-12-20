import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { Temple } from '../../../models/temple.model';
import { AssetImage } from '../asset-image/asset-image';

@Component({
  selector: 'app-temple-card',
  imports: [RouterLink, MatButtonModule, AssetImage],
  templateUrl: './temple-card.html',
  styleUrl: './temple-card.scss',
})
export class TempleCard {
  readonly temple = input.required<Temple>();
}
