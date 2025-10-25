













import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { PlatformbrowserService } from '../platformbrowser/platformbrowser.service';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private httpClient = inject(HttpClient);
  private platformbrowserService = inject(PlatformbrowserService);

  // ✅ ده المتغير اللي هيتحدث تلقائيًا عند أي تعديل على السلة
  cartNumber: BehaviorSubject<number> = new BehaviorSubject<number>(0);

  constructor() {
    // نحمل عدد المنتجات عند أول تشغيل
    this.loadCartCount();
  }

  /** 🔹 تحميل عدد المنتجات من السيرفر */
  loadCartCount(): void {
    this.getUserCart().subscribe({
      next: (res: any) => {
        const count = res?.numOfCartItems || 0;
        this.cartNumber.next(count);
      },
      error: () => this.cartNumber.next(0)
    });
  }

  /** 🔹 إضافة منتج للسلة */
  addToCart(pId: string | null): Observable<any> {
    return new Observable(observer => {
      this.httpClient.post(`${environment.baseUrl}cart`, { productId: pId }).subscribe({
        next: (res: any) => {
          this.cartNumber.next(res?.numOfCartItems || 0);
          observer.next(res);
          observer.complete();
        },
        error: (err) => observer.error(err)
      });
    });
  }

  /** 🔹 تحديث عدد منتج معين */
  updateProductCount(pId: string | null, pCount: number): Observable<any> {
    return new Observable(observer => {
      this.httpClient.put(`${environment.baseUrl}cart/${pId}`, { count: pCount }).subscribe({
        next: (res: any) => {
          this.cartNumber.next(res?.numOfCartItems || 0);
          observer.next(res);
          observer.complete();
        },
        error: (err) => observer.error(err)
      });
    });
  }

  /** 🔹 الحصول على بيانات السلة */
  getUserCart(): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}cart`);
  }

  /** 🔹 حذف منتج من السلة */
  removeCartItem(pId: string | null): Observable<any> {
    return new Observable(observer => {
      this.httpClient.delete(`${environment.baseUrl}cart/${pId}`).subscribe({
        next: (res: any) => {
          this.cartNumber.next(res?.numOfCartItems || 0);
          observer.next(res);
          observer.complete();
        },
        error: (err) => observer.error(err)
      });
    });
  }

  /** 🔹 مسح السلة بالكامل */
  clearCart(): Observable<any> {
    return new Observable(observer => {
      this.httpClient.delete(`${environment.baseUrl}cart`).subscribe({
        next: (res: any) => {
          this.cartNumber.next(0);
          observer.next(res);
          observer.complete();
        },
        error: (err) => observer.error(err)
      });
    });
  }
}










































