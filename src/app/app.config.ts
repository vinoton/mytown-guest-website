import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners(), provideRouter(routes,
      withInMemoryScrolling({
        anchorScrolling: 'enabled',          // <-- Enables scrolling to #contact
        scrollPositionRestoration: 'enabled' // <-- Scrolls to top on normal page changes
      }))],
};
