import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { jwtDecode } from 'jwt-decode';
import { User } from '../../interfaces/user';
import { PlatformbrowserService } from '../platformbrowser/platformbrowser.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  userData = new BehaviorSubject<User | null>(null);
  private httpClient: HttpClient=inject(HttpClient);
  private platformbrowserService: PlatformbrowserService=inject(PlatformbrowserService);
constructor() { 
  if(this.platformbrowserService.checkPlatFormBrowser())
    {if(localStorage.getItem('userToken')){
      this.setUserData();
    }

} 
}
registerApi(registerData:object):Observable<any>
{
  return this.httpClient.post(`${environment.baseUrl}auth/signup`,registerData)

}
loginApi(loginData:object):Observable<any>
{
  return this.httpClient.post(`${environment.baseUrl}auth/signin`,loginData)

}

setUserData(){
  if(localStorage.getItem('userToken')){
    this.userData.next(jwtDecode(localStorage.getItem('userToken')!) )

  }
  else{
    this.userData.next(null);
  }


} 
decodeTOken(){
  return jwtDecode(localStorage.getItem('userToken')!);
}




verifyEmail(data:object):Observable<any>{
  return this.httpClient.post(`${environment.baseUrl}auth/forgotPasswords`, data)
}

verifyCode(data:object):Observable<any>{
  return this.httpClient.post(`${environment.baseUrl}auth/verifyResetCode`, data)
}
resetNewPassword(data:object):Observable<any>{
  return this.httpClient.put(`${environment.baseUrl}auth/resetPassword`, data)
}





}
