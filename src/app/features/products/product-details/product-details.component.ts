import { CardComponent } from './../../../shared/component/card/card.component';
import { CartService } from './../../../core/services/cart/cart.service';
import { Component, effect, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AllProductsService } from '../../../core/services/products/all-products.service';
import { Product } from '../../../core/interfaces/product';
import { ToastrService } from 'ngx-toastr';

import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { WishlistService } from '../../../core/services/wishlist/wishlist.service';




@Component({
  selector: 'app-product-details',
  imports: [CarouselModule],
  templateUrl:'./product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent {
  private activatedRoute : ActivatedRoute=inject(ActivatedRoute);
  private allProductsService : AllProductsService=inject(AllProductsService);
  private cartService : CartService=inject(CartService);
  private toastr : ToastrService=inject(ToastrService);
    private wishlistService:WishlistService=inject(WishlistService);
flag:boolean=true;
  color:string='black';
  
  

pId=signal<string|null>(null);
product=signal<Product>({} as Product);
constructor(){
  effect(()=>{
  this.getSpec();
 
  })
}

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
ngOnInit(): void {
  //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
  //Add 'implements OnInit' to the class.




  this.activatedRoute.paramMap.subscribe(params=>{
   this.pId.set(params.get('id')) ;
  
  });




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



  




getSpec(){
     this.allProductsService.getSpePro(this.pId()).subscribe({
    next:(res)=>{
this.product.set(res.data);    },
    error:(err)=>{
      console.log(err);
    }
   })
};

customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    autoplay: true,
    autoplayHoverPause: true,
    autoplayTimeout:1500,
    autoplaySpeed:1000,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
   items:1,
    nav: true
  }
}
