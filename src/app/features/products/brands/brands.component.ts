import { Category } from './../../../core/interfaces/category';
import { Brands } from '../../../core/interfaces/brands';
import { BrandsService } from './../../../core/services/brands/brands.service';
import { Component, inject, signal, OnInit } from '@angular/core';

@Component({
  selector: 'app-brands',
  imports: [],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss'
})
export class BrandsComponent implements OnInit {
  private brandsService:BrandsService=inject(BrandsService);
  allBrands=signal<Brands[]>([]);
  brand=signal<Brands>({} as Brands);


ngOnInit(): void {
  this.getAllBrands();
  
}


  getAllBrands(){
    this.brandsService.getAllBrands().subscribe((res)=>{
      this.allBrands.set(res.data);
    })
  }
  getSpeBrands(bId:string){
    this.brandsService.getSpecBrands(bId).subscribe((res)=>{
      this.brand.set(res.data);
    })
  }
 
}
