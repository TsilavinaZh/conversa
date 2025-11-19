import { ApplicationConfig, provideZoneChangeDetection, APP_INITIALIZER } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

// Fonction pour garantir un délai minimum de chargement
function initializeApp(): () => Promise<void> {
  return () => new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 2000); // 2 secondes minimum
  });
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    {
      provide: APP_INITIALIZER,
      useFactory: initializeApp,
      multi: true
    }
  ]
};
