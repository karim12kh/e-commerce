import { CardComponent } from './../../../shared/component/card/card.component';
import { CartService } from './../../../core/services/cart/cart.service';
import { Component, effect, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AllProductsService } from '../../../core/services/products/all-products.service';
import { Product } from '../../../core/interfaces/product';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';

import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { WishlistService } from '../../../core/services/wishlist/wishlist.service';




@Component({
  selector: 'app-product-details',
  imports: [CarouselModule,CommonModule],
  templateUrl:'./product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent {
  private activatedRoute : ActivatedRoute=inject(ActivatedRoute);
  private allProductsService : AllProductsService=inject(AllProductsService);
  private cartService : CartService=inject(CartService);
  private toastr : ToastrService=inject(ToastrService);
    private wishlistService:WishlistService=inject(WishlistService);

  
    wishlist=signal<string[]>([])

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
  

 this.wishlistService.wishlistIds.subscribe({
      next: (ids) => this.wishlist.set(ids)
    });

    // تحميل المفضلة أول مرة فقط لو فاضية
    if (this.wishlist().length === 0) {
      this.loadWishlist();
    }


  this.activatedRoute.paramMap.subscribe(params=>{
   this.pId.set(params.get('id')) ;
  
  });




}


 isInWishlist(pId: string): boolean {
    return this.wishlist().includes(pId);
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

display():void{
  this.wishlistService.getUserWishList().subscribe((res)=>{
    this.wishlist.set(res.data.map((item:any)=>item._id))
  })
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
    responsive: {
      0: {
        items: 1
      },
      
    },
    nav: true
  }
}
