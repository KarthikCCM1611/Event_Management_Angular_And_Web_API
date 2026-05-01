import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { EventDetails } from './pages/event-details/event-details';
import { MyRegistrations } from './pages/my-registrations/my-registrations';
import { ManageEvent } from './pages/manage-event/manage-event';
import { EventRegistrations } from './pages/event-registrations/event-registrations';
import { EventList } from './pages/event-list/event-list';
import { NotFound } from './pages/not-found/not-found';
import { authGuard } from './shared/guards/auth-guard';

export const routes: Routes = [
    {
        path: "",
        redirectTo: "home",
        pathMatch: "full"
    },
    {
        path: "home",
        component: Home
    },
    {
        path: "login",
        component: Login
    },
    {
        path: "register",
        component: Register
    },
    {
        path: "event-details/:id",
        component: EventDetails
    },
    {
        path: "my-registrations",
        component: MyRegistrations,
        canActivate: [authGuard]
    },
    {
        path: "event-list",
        component: EventList,
        canActivate: [authGuard]
    },
    {
        path: "manage-event/:id",
        component: ManageEvent,
        canActivate: [authGuard]
    },
    {
        path: "event-registrations",
        component: EventRegistrations,
        canActivate: [authGuard]
    },
    {
        path: "**", 
        component: NotFound
    }
];
