import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FlowbiteService } from './core/services/flowbite/folwbite';
import { initFlowbite } from 'flowbite';
import { BrandsComponent } from './features/products/brands/brands.component';
import { NavBarComponent } from './layout/nav-bar/nav-bar.component';
import { FooterComponent } from './layout/footer/footer.component';
import { NgxSpinnerModule } from "ngx-spinner";
import { NgxSpinnerService } from "ngx-spinner";


@Component({
  selector: 'app-root',
imports: [RouterOutlet,NavBarComponent,FooterComponent,NgxSpinnerModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private ngxSpinner:NgxSpinnerService=inject(NgxSpinnerService)
  constructor(private flowbiteService: FlowbiteService) {}
    ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
    
  }
}
