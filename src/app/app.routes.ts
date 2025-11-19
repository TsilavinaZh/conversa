import { Routes } from '@angular/router';
import { LandingComponent } from './components/landing/landing.component';
import { ConverterComponent } from './components/converter/converter.component';
import { AboutComponent } from './components/about/about.component';
import { DownloadComponent } from './components/download/download.component';

export const routes: Routes = [
    { path: '', component: LandingComponent },
    { path: 'converter', component: ConverterComponent },
    { path: 'about', component: AboutComponent },
    { path: 'download', component: DownloadComponent },
    { path: '**', redirectTo: '' }
];
