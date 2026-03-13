# LipariBank HTTP Dashboard

Progetto Angular 19 **standalone** che implementa il layer HTTP per la LipariBank Dashboard.
Contiene **3 vulnerabilità/bug intenzionali** a scopo didattico — trovale prima di andare in produzione!

---

## Avvio rapido

```bash
# 1. Installa le dipendenze
npm install

# 2. Avvia l'app Angular (porta 4200)
ng serve

# 3. (Opzionale) Avvia il mock server JSON (porta 3000)
npm run mock-server
```

Apri il browser su **http://localhost:4200**

> **Nota:** L'app usa dati mock hardcoded e funziona anche senza json-server.
> Per usare il backend mock reale, avvia `npm run mock-server` e decommenta
> il codice HTTP in `account.service.ts`.

---

## Come testare la demo XSS

1. Avvia `ng serve` e apri http://localhost:4200
2. Nella tabella movimenti, cerca il record **TXN-005** — "Bonifico ricevuto"
3. La nota del movimento contiene un payload XSS:
   ```html
   <b>Bonifico</b> per cena di compleanno<img src=x onerror=alert('XSS:'+document.cookie)>
   ```
4. Se il `[innerHTML]` non è sanificato, vedrai un **alert** con il valore di `document.cookie`
5. Per simulare il **Bug #3**, clicca il pulsante **"Simula Errore 500"** in cima alla pagina:
   vedrai una notifica con il messaggio interno del server (stack trace simulato)

---

## 3 Missioni di Sicurezza

### MISSIONE 1 — Token in localStorage (BUG #1)

**File:** `src/app/core/services/auth.service.ts`

**Sintomi:**
- Il token JWT è accessibile da qualsiasi script sulla pagina
- Apri DevTools → Console e digita: `localStorage.getItem('access_token')`
- Il token appare in chiaro — un attacco XSS può rubarlo silenziosamente

**Vulnerabilità:** Se un attaccante inietta JavaScript nella pagina (tramite XSS),
può rubare il token senza che l'utente lo sappia.


---

### MISSIONE 2 — XSS via [innerHTML] non sanificato (BUG #2)

**File:** `src/app/features/account/transactions/transaction-note/transaction-note.component.ts`

**Sintomi:**
- Il movimento TXN-005 mostra un alert JavaScript all'apertura della pagina
- Il contenuto della nota viene renderizzato come HTML nativo senza filtri
- Un attaccante che può modificare le note nel database può eseguire codice arbitrario

**Vulnerabilità:** Il payload `<img src=x onerror=alert(...)>` viene eseguito dal browser
in scenari dove la sanitizzazione non è applicata correttamente.

---

### MISSIONE 3 — Information Disclosure negli errori 500 (BUG #3)

**File:** `src/app/core/interceptors/error.interceptor.ts`

**Sintomi:**
- Clicca **"Simula Errore 500"** nella dashboard
- La notifica mostra: `NullReferenceException at AccountController.GetTransactions()
  in /src/Api/Controllers/AccountController.cs:line 247`
- Un attaccante vede percorsi del filesystem, nomi di classi e numeri di riga del server

**Vulnerabilità:** I messaggi di errore interni del server rivelano:
- Nomi di file e percorsi del codice sorgente
- Nomi di classi e metodi interni
- Numeri di riga (utili per exploit mirati)
- Tecnologie usate (C#, ASP.NET, ecc.)

---

## Architettura

```
src/app/
├── app.component.ts          Header + layout principale
├── app.routes.ts             Routing lazy-loaded
├── app.config.ts             provideHttpClient con withInterceptors
├── core/
│   ├── interceptors/
│   │   ├── auth.interceptor.ts       Aggiunge Bearer token alle richieste
│   │   ├── logging.interceptor.ts    Log request/response in console
│   │   └── error.interceptor.ts      Gestione centralizzata errori HTTP
│   └── services/
│       ├── auth.service.ts           Login/logout/token
│       ├── account.service.ts        Fetch movimenti con paginazione
│       └── notification.service.ts   Toast notifications (Signal-based)
└── features/
    └── account/transactions/
        ├── transactions.component.ts            Lista movimenti
        └── transaction-note/
            └── transaction-note.component.ts    Nota HTML
```

## Stack tecnologico

| Tecnologia | Versione |
|-----------|---------|
| Angular   | 19.x    |
| TypeScript | 5.6.x  |
| RxJS      | 7.8.x   |
| json-server (opz.) | 0.17.x |

---

*Progetto didattico — NON usare in produzione senza aver corretto tutti i bug.*
