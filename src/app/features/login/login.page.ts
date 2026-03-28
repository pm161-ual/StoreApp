import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
} from '@angular/forms';
import { IonicModule, ToastController, LoadingController } from '@ionic/angular';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [IonicModule, CommonModule, FormsModule, ReactiveFormsModule],
})
export class LoginPage {
  private authService = inject(AuthService);
  private toastController = inject(ToastController);
  private loadingController = inject(LoadingController);
  private router = inject(Router);

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });

  constructor() {}

  ionViewWillEnter() {
    this.loginForm.reset({
      email: '',
      password: '',
    });
    this.loginForm.markAsPristine();
    this.loginForm.markAsUntouched();
  }

  async login() {
    if (this.loginForm.invalid) {
      this.showErrorMessage('Por favor, completa los campos correctamente.');
      return;
    }

    const loading = await this.loadingController.create({
      message: 'Iniciando sesión...',
      spinner: 'crescent',
      duration: 2000,
    });

    await loading.present();
    const { email, password } = this.loginForm.value;

    try {
      await this.authService.login(email!, password!);
      this.showInfoMessage('Inicio de sesión realizado. Redirigiendo...');
      setTimeout(() => {
        this.router.navigate(['/products']);
      }, 2000);
    } catch (error) {
      this.showErrorMessage(this.getAuthErrorMessage(error));
    } finally {
      loading.dismiss();
    }
  }

  private getAuthErrorMessage(error: unknown): string {
    const code = (error as { code?: string })?.code;

    switch (code) {
      case 'auth/user-not-found':
        return 'No existe una cuenta con ese correo electronico.';
      case 'auth/wrong-password':
        return 'La contraseña es incorrecta.';
      case 'auth/invalid-credential':
        return 'Correo o contraseña incorrectos.';
      case 'auth/invalid-email':
        return 'El formato del correo no es valido.';
      case 'auth/too-many-requests':
        return 'Demasiados intentos fallidos. Intentalo de nuevo mas tarde.';
      default:
        return 'No fue posible iniciar sesion. Verifica tus datos e intentalo de nuevo.';
    }
  }

  async showErrorMessage(message: string) {
    const toast = await this.toastController.create({
      message,
      duration: 3000,
      position: 'bottom',
      color: 'danger',
    });

    toast.present();
  }

  async showInfoMessage(message: string) {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      position: 'bottom',
      color: 'success',
    });

    toast.present();
  }
}