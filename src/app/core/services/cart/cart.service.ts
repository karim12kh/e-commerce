import { AuthService } from './../auth/auth.service';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { PlatformbrowserService } from '../platformbrowser/platformbrowser.service';


@Injectable({
  providedIn: 'root'
})
export class CartService {
  private platformbrowserService: PlatformbrowserService=inject(PlatformbrowserService);
// count=signal<number>(0);
// cartProducts=signal<any[]>([]);

  private httpClient:HttpClient=inject(HttpClient);
// userTokenHeader:any;

//  constructor() { 
//   if(this.platformbrowserService.checkPlatFormBrowser())
//     {if(localStorage.getItem('userToken')){
//       this.userTokenHeader;
//     }

// } 
// }

addToCart(pId:string|null):Observable<any>
{
return this.httpClient.post(`${environment.baseUrl}cart`,
  {productId:pId});

}   



updateProductCount(pId:string|null,pCount:number):Observable<any>{
  return this.httpClient.put(`${environment.baseUrl}cart/${pId}`, 
    {
      count:pCount
    },
    );
}


getUserCart():Observable<any>{
  return this.httpClient.get(`${environment.baseUrl}cart`,
   );
}


removeCartItem(pId:string|null):Observable<any>{
  return this.httpClient.delete(`${environment.baseUrl}cart/${pId}`,
  );
}


clearCart():Observable<any>{
  return this.httpClient.delete(`${environment.baseUrl}cart`,
   );
}



// displayCartCount(){
// this.getUserCart().subscribe({
//   next:(res)=>{
    
//     this.cartProducts.set(res.data.products)
//     this.count.set(res.numOfCartItems)
  
//   },
//   error:(err)=>{
//     console.log(err);
//   },
// })

}
































































