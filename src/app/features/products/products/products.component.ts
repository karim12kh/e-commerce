import { AllProductsService } from './../../../core/services/products/all-products.service';
import { Component, inject, Input, signal } from '@angular/core';
import { ProductsSharedComponent } from "../../../shared/component/products-shared/products-shared.component";
import { HomeComponent } from '../home/home.component';
import { Product } from '../../../core/interfaces/product';
import { CardComponent } from "../../../shared/component/card/card.component";
import { FilterPipe } from '../../../core/pipes/filteration/filter.pipe';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  imports: [CardComponent ,FilterPipe , FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss' 
})
export class ProductsComponent {
 private allProductsService=inject(AllProductsService);  
  productList=signal<Product[]>([]);
  //  @Input() stockStatuses: string[] = [];

text:string='';

ngOnInit(): void {
 this.allProductsService.getProducts().subscribe({
next:(res)=>{
  this.productList.set(res.data);},
error:(err)=>{console.log(err);}  

 }) 
}



}
