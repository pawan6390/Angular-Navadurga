import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DeviService } from '../../core/services/devi.service';
import { PageHeader } from '../../shared/components/page-header/page-header';

interface Region {
  name: string;
  text: string;
}

@Component({
  selector: 'app-about-navratri',
  imports: [RouterLink, PageHeader],
  templateUrl: './about-navratri.html',
  styleUrl: './about-navratri.scss',
})
export class AboutNavratri {
  protected readonly devis = inject(DeviService).getAll();

  protected readonly rituals: readonly string[] = [
    'Ghatasthapana: a kalash is installed on the first day and barley seeds (jawara) are sown beside it.',
    'Akhand jyot: a lamp is kept burning through the nine days in many homes.',
    'Fasting (vrat): devotees eat simple food, often avoiding grains, onion and garlic. Rules differ by family and region.',
    'Path and aarti: reading the Durga Saptashati (Devi Mahatmya), the Durga Chalisa or other stotras, and singing the aarti.',
    'Kanya Puja: young girls are honoured and fed on Ashtami or Navami.',
    'Havan and visarjan: a fire ritual at the end, followed in some places by immersion of the kalash or idol.',
  ];

  protected readonly regions: readonly Region[] = [
    {
      name: 'North India',
      text: 'Fasting, nightly jagrans and Ramlila performances. The festival ends with Dussehra, when effigies of Ravana are burnt. Kanya Puja on Ashtami or Navami is widespread.',
    },
    {
      name: 'Gujarat and Maharashtra',
      text: 'Garba and Dandiya Raas are danced around a lamp or an image of the Devi on the nine nights.',
    },
    {
      name: 'West Bengal, Odisha, Assam and Bihar (parts)',
      text: 'Durga Puja is the main festival. Large pandals house the idol of Durga with her children, and the main days run from Shashthi to Dashami, ending with visarjan.',
    },
    {
      name: 'South India',
      text: 'Many homes arrange Golu (or Bommai Kolu), a tiered display of dolls. Saraswati Puja and Ayudha Puja are held near the end. Mysuru is well known for its Dasara celebrations.',
    },
    {
      name: 'Himachal Pradesh',
      text: 'The Kullu Dussehra festival begins on Vijayadashami, when other regions are ending their celebrations.',
    },
    {
      name: 'Kashi (Varanasi)',
      text: 'Devotees visit nine Durga temples in the city, one on each day. The Devi temples named on each Devi page include these.',
    },
  ];
}
