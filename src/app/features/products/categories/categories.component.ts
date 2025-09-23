import { Category } from './../../../core/interfaces/category';
import { Component, inject, signal, OnInit } from '@angular/core';
import { CategoriesService } from '../../../core/services/categories/categories.service';

@Component({
  selector: 'app-categories',
  imports: [],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss'
})
export class CategoriesComponent {

  private categoriesService:CategoriesService=inject(CategoriesService)
categoriesList=signal<Category[]>([])


ngOnInit(): void {
 this.getAllCategories()
}

getAllCategories():void{
  this.categoriesService.getAllCategoeies().subscribe({
    next: (res) => {
      this.categoriesList.set(res.data) ;
    },
  });
}
}
