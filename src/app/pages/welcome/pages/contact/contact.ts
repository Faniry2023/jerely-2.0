import { Component, inject, signal } from '@angular/core';
import { Reveal } from '../../reveal/reveal';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule,Reveal],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  private fb = inject(FormBuilder);
  envoye = signal(false);

  form = this.fb.nonNullable.group({
    nom: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    sujet: ['', Validators.required],
    type: ['information', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  envoyer() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // TODO : envoyer vers l'API (ton EmailService côté back). Pour l'instant, rien n'est envoyé.
    this.envoye.set(true);
    this.form.reset({ type: 'information' });
  }
}
