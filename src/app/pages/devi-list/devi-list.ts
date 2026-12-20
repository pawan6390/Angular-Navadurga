import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { debounceTime, distinctUntilChanged, startWith } from 'rxjs';
import { DeviService } from '../../core/services/devi.service';
import { DeviCard } from '../../shared/components/devi-card/devi-card';
import { PageHeader } from '../../shared/components/page-header/page-header';

@Component({
  selector: 'app-devi-list',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatIconModule, MatButtonModule, DeviCard, PageHeader],
  templateUrl: './devi-list.html',
  styleUrl: './devi-list.scss',
})
export class DeviList {
  private readonly deviService = inject(DeviService);

  protected readonly searchControl = new FormControl('', { nonNullable: true });

  // Wait for a short pause in typing so the grid does not flicker on every keystroke.
  protected readonly query = toSignal(
    this.searchControl.valueChanges.pipe(startWith(''), debounceTime(200), distinctUntilChanged()),
    { initialValue: '' },
  );

  protected readonly results = computed(() => this.deviService.search(this.query()));

  protected clearSearch(): void {
    this.searchControl.setValue('');
  }
}
