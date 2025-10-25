
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private httpClient: HttpClient = inject(HttpClient);

  wishlistIds: BehaviorSubject<string[]> = new BehaviorSubject<string[]>([]);

  addToWishList(pId: string | null): Observable<any> {
    return this.httpClient.post(`${environment.baseUrl}wishlist`, { productId: pId });
  }

  deleteFromWishList(pId: string | null): Observable<any> {
    return this.httpClient.delete(`${environment.baseUrl}wishlist/${pId}`);
  }

  getUserWishList(): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}wishlist`);
  }

  updateWishlistState(ids: string[]) {
    this.wishlistIds.next(ids);
  }
}
