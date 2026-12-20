import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Contact } from './contact';

describe('Contact form', () => {
  let fixture: ComponentFixture<Contact>;
  let component: Contact;

  const formOf = () => component['form'];

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({ imports: [Contact] }).compileComponents();
    fixture = TestBed.createComponent(Contact);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  afterEach(() => localStorage.clear());

  it('starts invalid with all fields required', () => {
    const form = formOf();
    expect(form.valid).toBe(false);
    expect(form.controls.name.hasError('required')).toBe(true);
    expect(form.controls.email.hasError('required')).toBe(true);
    expect(form.controls.message.hasError('required')).toBe(true);
  });

  it('rejects a badly formatted email', () => {
    const email = formOf().controls.email;
    email.setValue('not-an-email');
    expect(email.hasError('email')).toBe(true);
    email.setValue('devotee@example.com');
    expect(email.valid).toBe(true);
  });

  it('enforces message length limits', () => {
    const message = formOf().controls.message;
    message.setValue('short');
    expect(message.hasError('minlength')).toBe(true);
    message.setValue('x'.repeat(1001));
    expect(message.hasError('maxlength')).toBe(true);
    message.setValue('A thoughtful and long enough message.');
    expect(message.valid).toBe(true);
  });

  it('shows validation messages after a submit attempt on an empty form', async () => {
    const formElement = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    formElement.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Enter your name.');
    expect(localStorage.getItem('navadurga.feedback')).toBeNull();
  });

  it('saves valid feedback locally, clears the form and reports the entry', async () => {
    formOf().setValue({ name: 'Asha', email: 'asha@example.com', message: 'Please add more temples near me.' });
    const formElement = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    formElement.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    const stored = JSON.parse(localStorage.getItem('navadurga.feedback') ?? '[]') as { name: string }[];
    expect(stored).toHaveLength(1);
    expect(stored[0].name).toBe('Asha');
    expect(formOf().controls.name.value).toBe('');
    expect(fixture.nativeElement.textContent).toContain('Please add more temples near me.');
  });
});
