import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { config } from './app/app.config.server';
import type { BootstrapContext } from '@angular/platform-browser';

// Angular SSR expects the default export to be a function that receives the
// server BootstrapContext and forwards it to bootstrapApplication.
export default function bootstrap(context: BootstrapContext) {
	return bootstrapApplication(App, config, context);
}
