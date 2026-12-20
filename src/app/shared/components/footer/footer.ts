import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly year = new Date().getFullYear();
  protected readonly links = [
    { label: 'Nine Devi', path: '/devi' },
    { label: 'Temples and Shakti Peeths', path: '/temples' },
    { label: 'About Navratri', path: '/about-navratri' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Feedback', path: '/contact' },
  ];
}
