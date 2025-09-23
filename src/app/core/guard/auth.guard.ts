import { PlatformbrowserService } from './../services/platformbrowser/platformbrowser.service';
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
export const authGuard: CanActivateFn = (route, state) => {
  const router: Router = inject(Router);
  const platformbrowserService: PlatformbrowserService = inject(PlatformbrowserService);

  if (platformbrowserService.checkPlatFormBrowser()) {
    if (localStorage.getItem('userToken')) {
      return true;
    } 
      return router.createUrlTree(['/log-in']);
    
 
  }
        return router.createUrlTree(['/log-in']);

};
