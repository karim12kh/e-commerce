import { CartService } from './../../../core/services/cart/cart.service';
import { Product } from '../../../core/interfaces/product';
import { WishlistService } from './../../../core/services/wishlist/wishlist.service';
import { Component, inject, signal } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { pid } from 'process';
import { CardComponent } from '../../../shared/component/card/card.component';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-wishlist',
  imports: [CurrencyPipe],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.scss'
})
export class WishlistComponent {
 wishListItems = signal<Product[]>([]);
  private wishlistService = inject(WishlistService);
  private cartService = inject(CartService);
  private toastr:ToastrService=inject(ToastrService);
     wishlist = signal<string[]>([]);

  color:string=''

  ngOnInit(): void {
    // subscribe to observable
    this.getAllWishList()
  };


  addToCart(pId:string){
  this.cartService.addToCart(pId).subscribe({
    next:(res)=>{
      this.toastr.success(res.message ,"Adding to cart");
      this.getAllWishList
    },
    error:(err)=>{
      this.toastr.error(err.error.message);
    }
  })

}


removeItem(pId:string){
  this.wishlistService.deleteFromWishList(pId).subscribe((res)=>{
        this.toastr.info(res.message, "Removed from wishlist");
          const updated = this.wishlist().filter(id => id !== pId);
          this.wishlist.set(updated);
          this.wishlistService.updateWishlistState(updated);
      this.getAllWishList();
      
      this.color="black"
  })
}


  
  getAllWishList(){
this.wishlistService.getUserWishList().subscribe({
      next: (res) => {
        this.wishListItems.set(res.data);
      },
      error: (err) => {
        console.error( err);
      }
    });
  }
}
