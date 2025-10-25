import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoriesService {
  private httpClient:HttpClient=inject(HttpClient)



  getAllCategoeies():Observable<any>{
    return this.httpClient.get(`${environment.baseUrl}categories`)
  }
  getSpeCategoeies(catId:string):Observable<any>{
    return this.httpClient.get(`${environment.baseUrl}categories/${catId}`)
  }
  
}
