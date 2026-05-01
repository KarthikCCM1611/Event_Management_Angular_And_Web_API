import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.isLoggedIn()) {
    router.navigateByUrl("/login");
    // return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
    return false;
  }
  const path = route?.routeConfig?.path;
  if ((path?.includes("event-list") || path?.includes("manage-event") || path?.includes("event-registrations"))
    && auth.isAdmin()) {
    return true;
  }
  else if (path?.includes("my-registrations") && auth.isUser()) {
    return true;
  }
  return false;
};
