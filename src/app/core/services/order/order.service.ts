import { AuthService } from './../auth/auth.service';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { ShippingAddress } from '../../interfaces/shipping-address';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private httpClient:HttpClient=inject(HttpClient)
  private authService:AuthService=inject(AuthService)

  checkOutSession(cartId:string|null,addressValue:ShippingAddress):Observable<any>{
    return this.httpClient.post(`${environment.baseUrl}orders/checkout-session/${cartId}?url=${environment.ecommUrl}`,{
      shippingAddress: addressValue,
    })
  }
  cashOrder(cartId:string|null,addressValue:ShippingAddress):Observable<any>{
    return this.httpClient.post(`${environment.baseUrl}orders/${cartId}`,{
      shippingAddress: addressValue,
    })
  }
    getUserOrders(id: string): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}orders/user/${id}`);
  }
getAllOrder(): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}orders/`)
  }
  getSpecificOrder(id: string | null): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}orders/${id}`,
     
    )
  }
}
