import { inject } from '@angular/core';
import { PlatformbrowserService } from './../../services/platformbrowser/platformbrowser.service';
import { HttpInterceptorFn } from '@angular/common/http';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {
  const platformbrowserService:PlatformbrowserService = inject(PlatformbrowserService)
if(platformbrowserService.checkPlatFormBrowser()){
  if(localStorage.getItem("userToken")){
      let userToken :any= { token :localStorage.getItem("userToken")}

req=req.clone({
  setHeaders :userToken
})
  }

}




  return next(req);
};
