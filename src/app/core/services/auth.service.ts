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
  private readonly loginUrl = `${environment.apiUrl}/auth/login`;

  private accessToken = signal<string | null>(null);

  //TUTTO QUESTO NON DEVE TROVARSI IN QUESTO FILE POICHè LA CHIAVE TOKEN NON PUò E NON DEVE ESSERE PASSATA TRAMITE FRONTEND MA DA UN BACK END TRAMITE UN HTTPONLY COOCKIE CHE VIENE COSTRUITO LATO BACKEND E CHE VIENE PASSATO DURANTE LA RICHIESTA HTTP. SE NOI METTIAMO LA LOGICA QUI LA NOSTRA CHIAVE PUò ESSERE LETTA GTRAMITE JAVASCRIT E LETTA DA CHIUNQUE.

  login(email: string, password: string): Observable<LoginResponse> {
    // Simulazione login: in produzione chiamerebbe il backend reale
    const mockResponse: LoginResponse = {
      //ovviamnete se rimane così, in ispeziona elemento si può vedere quiesto token se si accede dal javascript
      access_token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.demo-token",
      token_type: "Bearer",
      expires_in: 3600,
    };

    return of(mockResponse).pipe(
      tap(
        (res) => {
          this.accessToken.set(res.access_token);
           console.log("[AuthService] Login effettuato.");
        }, //adesso il token stya in memoria (signal)
      ),
    );
  }

  logout(): void {
    this.accessToken.set(null);
    console.log("[AuthService] Logout effettuato.");
  }

  // saveToken(token: string): void {
  //   localStorage.setItem("access_token", token); //questo non serve più
  // }

  getAccessToken(): string | null {
    return this.accessToken();
  }

  isAuthenticated(): boolean {
    return !!this.accessToken();
  }
}
