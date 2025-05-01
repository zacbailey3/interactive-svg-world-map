import { Routes } from '@angular/router';
import { MapComponent } from './map/map.component';
import { MapInfoComponent } from './map-info/map-info.component';

export const routes: Routes = [
    { path: '', redirectTo: '/map', pathMatch: 'full' }, 
    { path: 'map', component: MapComponent },
    { path: 'map-info', component: MapInfoComponent }
];