// import { inject } from '@angular/core';
// import { PlatformbrowserService } from './../../services/platformbrowser/platformbrowser.service';
// import { HttpInterceptorFn } from '@angular/common/http';

// export const headerInterceptor: HttpInterceptorFn = (req, next) => {
//   const platformbrowserService:PlatformbrowserService = inject(PlatformbrowserService)
// if(platformbrowserService.checkPlatFormBrowser()){
//   if(localStorage.getItem("userToken")){
//       let userToken :any= { token :localStorage.getItem("userToken")}

// req=req.clone({
//   setHeaders :userToken
// })
//   }

// }




//   return next(req);
// };
import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { PlatformbrowserService } from './../../services/platformbrowser/platformbrowser.service';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {
  const platformbrowserService = inject(PlatformbrowserService);

  if (platformbrowserService.checkPlatFormBrowser()) {
    const token = localStorage.getItem('userToken');
    if (token) {
      req = req.clone({
        setHeaders: { token: token } // ✅ الاسم الصحيح للسيرفر
      });
    }
  }

  return next(req);
};


