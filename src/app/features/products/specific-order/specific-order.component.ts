import { Allorders } from './../../../core/interfaces/all-orders';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { OrderService } from './../../../core/services/order/order.service';
import { Component, inject, signal } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-specific-order',
  imports: [RouterLink,CommonModule],
  templateUrl: './specific-order.component.html',
  styleUrl: './specific-order.component.scss'
})
export class SpecificOrderComponent {
   private readonly activatedRoute = inject(ActivatedRoute)
  private readonly orderService = inject(OrderService)

  currentDate: Date = new Date();


  allordersUser=signal<Allorders>({} as Allorders)  ;

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (p) => {
        let idOrder = p.get('id')
              console.log('🟠 ID from route:', idOrder); // ⬅️ أضف السطر ده

        this.displaySpecificOrder(idOrder);
      },
    });
  }

  ngOnDestroy(): void {
  }

  displaySpecificOrder(id: string | null) {
    this.orderService.getSpecificOrder(id).subscribe({
      next: (res) => {
        this.allordersUser.set(res.data);
              console.log('🟢 Order response:', res);

        console.log(this.allordersUser());

      },
    });
  }

}
