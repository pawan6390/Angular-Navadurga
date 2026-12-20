import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormControl, FormGroup, FormGroupDirective, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FeedbackService } from '../../core/services/feedback.service';
import { PageHeader } from '../../shared/components/page-header/page-header';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, DatePipe, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, PageHeader],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly feedbackService = inject(FeedbackService);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly savedEntries = this.feedbackService.savedEntries;

  protected readonly form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    message: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(10), Validators.maxLength(1000)],
    }),
  });

  protected submit(formDirective: FormGroupDirective): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const savedToStorage = this.feedbackService.save(this.form.getRawValue());
    formDirective.resetForm();

    this.snackBar.open(
      savedToStorage
        ? 'Thank you. Your feedback was saved in this browser only. Nothing was sent.'
        : 'Thank you. Browser storage is unavailable, so your feedback was kept for this visit only. Nothing was sent.',
      'Close',
    );
  }

  protected clearSaved(): void {
    this.feedbackService.clear();
  }
}
