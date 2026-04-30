import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

export default function bootstrap() {
  // Server side bootstrap must return a Promise<ApplicationRef>
  return bootstrapApplication(AppComponent, appConfig);
}