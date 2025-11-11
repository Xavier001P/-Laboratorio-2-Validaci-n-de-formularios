import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-component',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-component.html',
  styleUrls: ['./form-component.css']
})
export class FormComponent {

  form!: FormGroup;
  countries: string[] = ['Ecuador', 'Colombia', 'Perú', 'Chile', 'México', 'Argentina', 'Otro'];
  genders: string[] = ['Masculino', 'Femenino', 'Otro'];

  captchaA = 0;
  captchaB = 0;
  captchaError = '';
  successMessage = '';

  constructor(private fb: FormBuilder) {
    this.buildForm();
    this.generateCaptcha();
  }

  private buildForm(): void {
    this.form = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(5)]],
      idNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      birthDate: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      country: ['', Validators.required],
      gender: ['', Validators.required],
      bio: ['', [Validators.required, Validators.minLength(100), Validators.maxLength(1000)]],
      terms: [false, Validators.requiredTrue],
      captcha: ['', Validators.required]
    });
  }

  private generateCaptcha(): void {
    this.captchaA = Math.floor(Math.random() * 9) + 1;
    this.captchaB = Math.floor(Math.random() * 9) + 1;
    this.captchaError = '';
  }

  get f() {
    return this.form.controls;
  }

  isInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onSubmit(): void {
    this.successMessage = '';
    this.captchaError = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const captchaValue = Number(this.form.get('captcha')?.value);
    const expected = this.captchaA + this.captchaB;

    if (captchaValue !== expected) {
      this.captchaError = 'Captcha incorrecto. Inténtalo nuevamente.';
      this.generateCaptcha();
      this.form.get('captcha')?.reset();
      return;
    }

    const nuevoRegistro: any = { ...this.form.value };
    delete nuevoRegistro.captcha;

    const almacenados = JSON.parse(localStorage.getItem('usuariosRegistro') || '[]');
    almacenados.push(nuevoRegistro);
    localStorage.setItem('usuariosRegistro', JSON.stringify(almacenados));

    this.successMessage = 'Datos enviados y guardados correctamente.';
    console.log('Registros almacenados:', almacenados);

    this.form.reset();
    this.generateCaptcha();
  }
}
