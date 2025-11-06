

import { Component, OnInit, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../core/services/cart/cart.service';
import { AuthService } from '../../core/services/auth/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nav-bar',
  imports: [RouterLink, RouterLinkActive,CommonModule],
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.scss']
})
export class NavBarComponent implements OnInit {
  private cartService = inject(CartService);
  private auth = inject(AuthService);
  private router = inject(Router);
isMenuOpen = false;
 constructor() {
    // Auto-close menu when route changes
    this.router.events.subscribe(() => this.isMenuOpen = false);
  }
   toggleNavbar() {
    this.isMenuOpen = !this.isMenuOpen;
  } closeNavbar() {
    this.isMenuOpen = false;
  }

  isLogin = signal<boolean>(false);
  cartCount = signal<number>(0);

  ngOnInit(): void {
    this.checkLogin();

    this.cartService.cartNumber.subscribe({
      next: (count) => this.cartCount.set(count)
    });
  }

  checkLogin() {
    this.auth.userData.subscribe({
      next: (res) => this.isLogin.set(!!res)
    });
  }

  logOut() {
    localStorage.removeItem('userToken');
    this.auth.userData.next(null);
    this.isLogin.set(false);
    this.router.navigate(['/log-in']);
  }
}
