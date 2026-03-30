// import { bootstrapApplication } from '@angular/platform-browser';
// import { AppComponent } from './app/app.component';
// // import { config } from 'rxjs/internal/config';
// // import { config } from 'rxjs';
// // import { config } from './app/app.config.server';
// // import { config } from './app/';

// const bootstrap = () => bootstrapApplication(AppComponent, config);

// export default bootstrap;
import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    importProvidersFrom(HttpClientModule)
  ]
}).catch(err => console.error(err));