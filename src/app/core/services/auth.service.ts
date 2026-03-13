import { Injectable, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { delay, Observable, of, tap } from "rxjs";
import { environment } from "../../../environments/environment";

export interface LoginResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

@Injectable({ providedIn: "root" })
export class AuthService {
  // private readonly loginUrl = `${environment.apiUrl}/auth/login`;

  private readonly isLoggedIn = signal(false);

  isAuthenticated() {
    return this.isLoggedIn();
  }

  constructor(private http: HttpClient, ) {}

  login(email: string, password: string) {
    return of(true).pipe(
      delay(300),
      tap(() => this.isLoggedIn.set(true)),
    );
  }

  logout() {
    this.isLoggedIn.set(false);
  }
}

//TUTTO QUESTO NON DEVE TROVARSI IN QUESTO FILE POICHè LA CHIAVE TOKEN NON PUò E NON DEVE ESSERE PASSATA TRAMITE FRONTEND MA DA UN BACK END TRAMITE UN HTTPONLY COOCKIE CHE VIENE COSTRUITO LATO BACKEND E CHE VIENE PASSATO DURANTE LA RICHIESTA HTTP. SE NOI METTIAMO LA LOGICA QUI LA NOSTRA CHIAVE PUò ESSERE LETTA GTRAMITE JAVASCRIT E LETTA DA CHIUNQUE. 

// // login(email: string, password: string): Observable<LoginResponse> {
// //   // Simulazione login: in produzione chiamerebbe il backend reale
// //   const mockResponse: LoginResponse = {
// //     access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.demo-token',
// //     token_type: 'Bearer',
// //     expires_in: 3600,
// //   };

//   // return of(mockResponse).pipe(
//   //   tap((res) => this.saveToken(res.access_token))
//   // );
// }

// // logout(): void {
// //   localStorage.removeItem('access_token');
// //   console.log('[AuthService] Logout effettuato.');
// // }

// saveToken(token: string): void {
//   localStorage.setItem('access_token', token);
// }

// getAccessToken(): string | null {
//   return localStorage.getItem('access_token');
// }

// isAuthenticated(): boolean {
//   return !!this.getAccessToken();
// }
