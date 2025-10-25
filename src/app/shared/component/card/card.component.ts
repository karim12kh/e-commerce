// import { WishlistService } from './../../../core/services/wishlist/wishlist.service';
// import { AllProductsService } from './../../../core/services/products/all-products.service';
// import { Component, inject, Input, signal } from '@angular/core';
// import { Product } from '../../../core/interfaces/product';
// import { RouterLink } from '@angular/router';
// import { CartService } from '../../../core/services/cart/cart.service';
// import { ToastrService } from 'ngx-toastr';

// @Component({
//   selector: 'app-card',
//   imports: [RouterLink,],
//   templateUrl: './card.component.html',
//   styleUrl: './card.component.scss'
// })
// export class CardComponent {
//   private cartService:CartService=inject(CartService);
//   private toastr:ToastrService=inject(ToastrService);
//   private wishlistService:WishlistService=inject(WishlistService);

//   wishlist=signal<string[]>([])
// @Input() oneproduct: Product = {} as Product;
// addToCart(pId:string){
//   this.cartService.addToCart(pId).subscribe({
//     next:(res)=>{
//       this.toastr.success(res.message ,"Adding to cart");
//     this.display();
//     },
//     error:(err)=>{
//       this.toastr.error(err.error.message);
//     }
//   })

// }
// addToWishList(pId:string):void{
//   this.wishlistService.addToWishList(pId).subscribe({
//     next: (res)=>{
//       this.toastr.success(res.message ,"Adding to wishList");
//       this.display();
//     }
//   });
 
// }
// removeFromWishList(pId:string):void{
//   this.wishlistService.deleteFromWishList(pId).subscribe({
//     next: (res)=>{
//       this.toastr.success(res.message ,"removing from wishList");
//       this.display();
  
//     }
//   });
  
// }

// display():void{
//   this.wishlistService.getUserWishList().subscribe((res)=>{
//     this.wishlist.set(res.data.map((item:any)=>item._id))
//   })
// }

// }

import { WishlistService } from './../../../core/services/wishlist/wishlist.service';
import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { Product } from '../../../core/interfaces/product';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  imports: [RouterLink,CommonModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent implements OnInit {
  private cartService = inject(CartService);
  private toastr = inject(ToastrService);
  private wishlistService = inject(WishlistService);
   @Input() stockStatuses: string[] = [];
   @Input() productsList: Product[] = [];

  @Input() oneproduct: Product = {} as Product;
  wishlist = signal<string[]>([]);

  ngOnInit(): void {
    // متابعة التغير في حالة المفضلة لحظيًا
    this.wishlistService.wishlistIds.subscribe({
      next: (ids) => this.wishlist.set(ids)
    });

    // تحميل المفضلة أول مرة فقط لو فاضية
    if (this.wishlist().length === 0) {
      this.loadWishlist();
    }
  }

  loadWishlist(): void {
    this.wishlistService.getUserWishList().subscribe({
      next: (res) => {
        const ids = res.data.map((item: any) => item._id);
        this.wishlist.set(ids);
        this.wishlistService.updateWishlistState(ids);
      }
    });
  }

  isInWishlist(pId: string): boolean {
    return this.wishlist().includes(pId);
  }

  toggleWishlist(pId: string): void {
    if (this.isInWishlist(pId)) {
      this.wishlistService.deleteFromWishList(pId).subscribe({
        next: (res) => {
          this.toastr.info(res.message, "Removed from wishlist");
          const updated = this.wishlist().filter(id => id !== pId);
          this.wishlist.set(updated);
          this.wishlistService.updateWishlistState(updated);
        }
      });
    } else {
      this.wishlistService.addToWishList(pId).subscribe({
        next: (res) => {
          this.toastr.success(res.message, "Added to wishlist");
          const updated = [...this.wishlist(), pId];
          this.wishlist.set(updated);
          this.wishlistService.updateWishlistState(updated);
        }
      });
    }
  }

  addToCart(pId: string): void {
    this.cartService.addToCart(pId).subscribe({
      next: (res) => {
        this.toastr.success(res.message, "Added to cart");
      },
      error: (err) => {
        this.toastr.error(err.error.message);
      }
    });
  }
}
