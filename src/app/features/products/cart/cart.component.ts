import { OrderComponent } from './../orders/order/order.component';
import { ToastrService } from 'ngx-toastr';
import { CartService } from './../../../core/services/cart/cart.service';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PlatformbrowserService } from '../../../core/services/platformbrowser/platformbrowser.service';
PlatformbrowserService
@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {
    private platformbrowserService: PlatformbrowserService=inject(PlatformbrowserService);
  
private readonly cartService: CartService =inject(CartService);
private readonly toastr: ToastrService =inject(ToastrService);
private readonly router: Router =inject(Router);
cartProducts=signal<any[]>([]);
totalPrice=signal<any[]>([]);
cartId=signal<string>('');
count=signal<number>(0);

ngOnInit(): void {
this.displayCart()
this.platformbrowserService.checkPlatFormBrowser()
}
removeItem(pId:string){
  this.cartService.removeCartItem(pId).subscribe({
    next:(res)=>{
     this.toastr.success("your item deleted successfully")
      this.displayCart()
      // console.log(res);
    },
    error:(err)=>{
      console.log(err);
    }
  });
  



}

displayCart(){
this.cartService.getUserCart().subscribe({
  next:(res)=>{
    this.cartId.set(res.cartId)
    this.cartProducts.set(res.data.products)
    this.totalPrice.set(res.data.totalCartPrice)
    this.count.set(res.numOfCartItems)
  
  },
  error:(err)=>{
    console.log(err);
  },
})

}


updateCount(pId:string,pCount:number){
  if(pCount <=0){
    this.removeItem(pId)
  }
  else{
    this.cartService.updateProductCount(pId,pCount).subscribe({
    next:(res)=>{
this.toastr.success("Cart item updated successfully","Cart OPeration");
this.displayCart()
    },
    
    error(err) {
      console.log(err)
    },
  })
  }
  
}

clearCart(){
  let userConfirm=confirm("are you sure")
  if(userConfirm){
    this.cartService.clearCart().subscribe({
  next:(res)=>{

    this.toastr.success("Cart removed successfully","Operation Cart");
    this.displayCart()
  },
  error(err) {
    console.log(err);
  },
})
  }

}


requestOrder(){
  this.router.navigate(['/order',this.cartId()])
}

}