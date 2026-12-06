import { Routes } from '@angular/router';
import { Franchise } from './franchise/franchise';
import { Home } from './home/home';
import { Destinations } from './destinations/destinations';
import { AboutUs } from './about-us/about-us';
import { PlanYourTrip } from './plan-your-trip/plan-your-trip';
import { Enquiry } from './enquiry/enquiry';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Home },
	{ path: 'franchise', component: Franchise },
    { path: 'destinations', component: Destinations },
    { path: 'about-us', component: AboutUs },
    { path: 'plan-your-trip', component: PlanYourTrip },
    { path: 'enquiry', component: Enquiry }
];
