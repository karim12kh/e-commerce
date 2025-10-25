import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { error } from 'console';
import { OrderService } from '../../../core/services/order/order.service';

@Component({
  selector: 'app-order',
  imports: [ReactiveFormsModule],
  templateUrl: './order.component.html',
  styleUrl: './order.component.scss'
})
export class OrderComponent {
  private orderService:OrderService=inject(OrderService)
  private activatedRoute:ActivatedRoute=inject(ActivatedRoute)
  private router:Router=inject(Router)
  cartId=signal<string |null>("")
addressForm:FormGroup=new FormGroup({
  details : new FormControl(null,Validators.required),
  phone: new FormControl(null,[Validators.required,Validators.pattern(/^01[0125][0-9]{8}$/)]),
  city : new FormControl(null,Validators.required)
})
ngOnInit(): void {
  //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
  //Add 'implements OnInit' to the class.
  this.activatedRoute.paramMap.subscribe((p)=>{
       this.cartId.set(p.get('cartId')) 
  })
}



CheckOut(){
    if(this.addressForm.valid){
      this.orderService.checkOutSession( this.cartId() ,this.addressForm.value).subscribe({
  next:(res)=>{
    console.log(res)
window.location.href=res.session.url
  },
  error(err) {
    console.log(err)
  },
})
    }



}
processCashOrder() {
  if(this.addressForm.valid){
this.orderService.cashOrder(this.cartId(), this.addressForm.value).subscribe({
      next: (res) => {
        console.log(res);
        this.router.navigate(['/allorders']); // Redirect to order summary
      }
    });
  }
    
  }
}
