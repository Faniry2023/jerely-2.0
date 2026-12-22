import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthStore } from '../../store/auth.store';
import { CodeVerificationHelper } from '../../helpers/code-verification-helper';
import { Router } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-validationcode',
  imports: [ReactiveFormsModule, MatProgressSpinnerModule],
  templateUrl: './validationcode.html',
  styleUrl: './validationcode.css',
})
export class Validationcode {
  fb = inject(FormBuilder);
  authStore = inject(AuthStore);
  router = inject(Router);
  form = this.fb.group({
    code: ['', [Validators.required, Validators.maxLength(6), Validators.minLength(6)]]
  })
  //IA
  private destroyRef = inject(DestroyRef);

  private secondes = signal(300);                 // durée de validité : 5 min (adapte à ton backend)
  expire = computed(() => this.secondes() <= 0);
  temps = computed(() => {
    const s = this.secondes();
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  });

  constructor() {
    this.demarrerMinuteur();
  }

  private minuteur?: ReturnType<typeof setInterval>;

  private demarrerMinuteur(duree = 300) {
    clearInterval(this.minuteur);
    this.secondes.set(duree);
    this.minuteur = setInterval(() => {
      this.secondes.update(s => Math.max(0, s - 1));
      if (this.secondes() === 0) clearInterval(this.minuteur);
    }, 1000);
    this.destroyRef.onDestroy(() => clearInterval(this.minuteur));
  }
  //fin IA
  async submit() {
    if (this.form.invalid) {
      alert('remplir le champ email');
      return;
    }
    const verif: CodeVerificationHelper = {
      email: this.authStore.login()?.email!,
      code: this.form.value.code!,
      forgot_password: false
    }
    await this.authStore.VerifCode(verif);
    if (!this.authStore.isError() && this.authStore.isLogged()) {
      this.router.navigate(['jerely/dashboard'], { replaceUrl: true });
    }
  }
}
