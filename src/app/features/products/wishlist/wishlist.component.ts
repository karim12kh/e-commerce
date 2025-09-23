import { CartService } from './../../../core/services/cart/cart.service';
import { Product } from '../../../core/interfaces/product';
import { WishlistService } from './../../../core/services/wishlist/wishlist.service';
import { Component, inject, signal } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { pid } from 'process';
import { CardComponent } from '../../../shared/component/card/card.component';

@Component({
  selector: 'app-wishlist',
  imports: [],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.scss'
})
export class WishlistComponent {
 wishListItems = signal<Product[]>([]);
  private wishlistService = inject(WishlistService);
  private cartService = inject(CartService);
  private toastr:ToastrService=inject(ToastrService);
   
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


removeItem(pId:string|null){
  this.wishlistService.deleteFromWishList(pId).subscribe((res)=>{
      this.toastr.success(res.message ,"removed from wishlist");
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
