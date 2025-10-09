import { AuthService } from './../../core/services/auth/auth.service';
import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../core/services/cart/cart.service';
import { CartComponent } from '../../features/products/cart/cart.component';

@Component({
  selector: 'app-nav-bar',
  imports: [RouterLink,RouterLinkActive,],
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.scss']
})
export class NavBarComponent {
  
private cartService:CartService=inject(CartService);
private auth:AuthService=inject(AuthService);
private router:Router=inject(Router);
  isLogin=signal<boolean>(false);
count=signal<number>(0);
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.checklogin();
    this.showCount()
    
  }

  checklogin(){
    this.auth.userData.subscribe({next:(res)=>{
      if(this.auth.userData.getValue()==null){
        this.isLogin.set(false);
      }
      else{
        this.isLogin.set(true);
        console.log(this.auth.userData.getValue());
      }
    }   
   
}   )}

  
logOut(){
  localStorage.removeItem('userToken');
  this.auth.userData.next(null);
  this.isLogin.set(false);
  this.router.navigate(['/log-in']);
}

showCount(){
  this.cartService.getUserCart().subscribe((res)=>{
        this.count.set(res.numOfCartItems)
        // this.cartService.displayCartCount()

  })
}

}
