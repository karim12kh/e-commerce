import { OrderService } from './../../../../core/services/order/order.service';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { error } from 'console';

@Component({
  selector: 'app-order',
  imports: [ReactiveFormsModule],
  templateUrl: './order.component.html',
  styleUrl: './order.component.scss'
})
export class OrderComponent {
  private orderService:OrderService=inject(OrderService)
  private activatedRoute:ActivatedRoute=inject(ActivatedRoute)
  cartId=signal<string |null>("")
addressForm:FormGroup=new FormGroup({
  details : new FormControl(null,Validators.required),
  phone : new FormControl(null,Validators.required),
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
