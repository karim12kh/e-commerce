import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

import { AuthService } from './../../core/services/auth/auth.service';
import { OrderService } from './../../core/services/order/order.service';
import { Allorders } from './../../core/interfaces/all-orders';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [RouterLink, DatePipe, CommonModule],
  templateUrl: './allorders.component.html',
  styleUrls: ['./allorders.component.scss'],
})
export class OrdersComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly orderService = inject(OrderService);
  private readonly toastr = inject(ToastrService);

  allUserOrders=signal<Allorders[]>([]);
  userId!: string;

  ngOnInit(): void {
    const userData = this.authService.decodeTOken();
    console.log('🧩 Decoded user:', userData);

    if (userData?.id) {
      this.userId = userData.id;
      console.log('🪪 User ID:', this.userId);

      this.displayUserOrders();
    }
  }

  displayUserOrders(): void {
    this.orderService.getUserOrders(this.userId).subscribe({
      next: (response) => {
        this.allUserOrders.set(response) ;
              console.log('✅ Orders response:', response); // 👈 شوف النتيجة هنا

      },
      error: (err) => {
        this.toastr.error('Failed to load orders');
        console.error(err);
      },
    });
  }
}

