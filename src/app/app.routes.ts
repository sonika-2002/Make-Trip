import { Routes } from '@angular/router';
import { SignInComponent } from './sign-in/sign-in.component';
import { LogoutComponent } from './logout/logout.component';
import { BookTripComponent } from './book-trip/book-trip.component';

export const routes: Routes = [
    {
        path: 'sign-in',
        component: SignInComponent
    },
    {
        path: 'logout',
        component: LogoutComponent
    },
    {
        path: 'book-trip',
        component: BookTripComponent
    }
];
