
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

console.log('🚀 App iniciando - main.ts carregado');

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
