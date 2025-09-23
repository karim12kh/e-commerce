import { WishlistService } from './../../../core/services/wishlist/wishlist.service';
import { AllProductsService } from './../../../core/services/products/all-products.service';
import { Component, inject, Input } from '@angular/core';
import { Product } from '../../../core/interfaces/product';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-card',
  imports: [RouterLink,],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
  private cartService:CartService=inject(CartService);
  private toastr:ToastrService=inject(ToastrService);
  private wishlistService:WishlistService=inject(WishlistService);
  flag:boolean=true;
  color:string=''
@Input() oneproduct: Product = {} as Product;
addToCart(pId:string){
  this.cartService.addToCart(pId).subscribe({
    next:(res)=>{
      this.toastr.success(res.message ,"Adding to cart");
    },
    error:(err)=>{
      this.toastr.error(err.error.message);
    }
  })

}
addToWishList(pId:string|null):void{
  this.wishlistService.addToWishList(pId).subscribe({
    next: (res)=>{
      this.toastr.success(res.message ,"Adding to wishList");
    }
  });
  if(this.flag){
    this.color='red'


  }
  else{
    this.color='black'
  
  }
  this.flag= !this.flag
}


}
