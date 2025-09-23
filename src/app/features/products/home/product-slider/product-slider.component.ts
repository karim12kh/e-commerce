import { Category } from './../../../../core/interfaces/category';
import { CategoriesService } from './../../../../core/services/categories/categories.service';
import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { Product } from '../../../../core/interfaces/product';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';


@Component({
  selector: 'app-product-slider',
  imports: [CarouselModule],
  templateUrl: './product-slider.component.html',
  styleUrl: './product-slider.component.scss'
})
export class ProductSliderComponent  implements OnInit{
  private categoriesService:CategoriesService=inject(CategoriesService)
  @Input() products: Product[] = [];
  categoriesList=signal<Category[]>([])

  ngOnInit(): void {
   this.getAllCategories()
  }

getAllCategories():void{
  this.categoriesService.getAllCategoeies().subscribe({
    next: (res) => {
      console.log(res);
      this.categoriesList.set(res.data) ;
    },
  });
}

   customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    autoplay: true,
    autoplayHoverPause: true,
    autoplayTimeout:1500,
    autoplaySpeed:1000,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 4
      }
    },
    nav: true
  }

}
