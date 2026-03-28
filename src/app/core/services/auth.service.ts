import { Injectable, inject } from '@angular/core';
import { Auth, user, signInWithEmailAndPassword, signOut } from '@angular/fire/auth';
import { toSignal } from '@angular/core/rxjs-interop';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private auth = inject(Auth);
  public user$ = user(this.auth);
  public currentUser = toSignal(this.user$);

  async login(email: string, password: string) {
    return signInWithEmailAndPassword(this.auth, email, password);
  }

  async logout() {
    return signOut(this.auth);
  }

  getUID() {
    return this.auth.currentUser?.uid;
  }

  getCurrentUserEmail() {
    return this.auth.currentUser?.email ?? null;
  }

  getCurrentUserLabel() {
    const email = this.getCurrentUserEmail();
    if (email) {
      return email;
    }

    const uid = this.getUID();
    return uid ? `UID: ${uid}` : 'Sin sesion activa';
  }
}