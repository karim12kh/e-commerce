import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID, Inject } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PlatformbrowserService {
  
constructor(@Inject(PLATFORM_ID) private Id: Object) {}

  checkPlatFormBrowser(){
if(isPlatformBrowser(this.Id)){
  return true;
}
return false;
}
}