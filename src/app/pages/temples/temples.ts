import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { debounceTime, startWith } from 'rxjs';
import { EMPTY_TEMPLE_FILTER, TempleFilter, TempleService } from '../../core/services/temple.service';
import { PageHeader } from '../../shared/components/page-header/page-header';
import { TempleCard } from '../../shared/components/temple-card/temple-card';

@Component({
  selector: 'app-temples',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatIconModule,
    MatButtonModule,
    TempleCard,
    PageHeader,
  ],
  templateUrl: './temples.html',
  styleUrl: './temples.scss',
})
export class Temples {
  private readonly templeService = inject(TempleService);

  protected readonly states = this.templeService.getStates();

  protected readonly filterForm = new FormGroup({
    query: new FormControl('', { nonNullable: true }),
    state: new FormControl('', { nonNullable: true }),
    shaktiPeethOnly: new FormControl(false, { nonNullable: true }),
  });

  private readonly filter = toSignal(
    this.filterForm.valueChanges.pipe(startWith(EMPTY_TEMPLE_FILTER), debounceTime(150)),
    { initialValue: EMPTY_TEMPLE_FILTER },
  );

  protected readonly results = computed(() => {
    const value = this.filter();
    const criteria: TempleFilter = {
      query: value.query ?? '',
      state: value.state ?? '',
      shaktiPeethOnly: value.shaktiPeethOnly ?? false,
    };
    return this.templeService.filter(criteria);
  });

  protected readonly total = this.templeService.getAll().length;

  protected reset(): void {
    this.filterForm.reset(EMPTY_TEMPLE_FILTER);
  }
}
