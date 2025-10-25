import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../../../interfaces/product';

@Pipe({
  name: 'categoryFilter',
  standalone: true
})
export class CategoryFilterPipe implements PipeTransform {
  transform(
    products: Product[] = [],
    searchInput: string = '',
    selectedCategoryIdOrName: string = ''
  ): Product[] {
    if (!products || !products.length) return [];

    const search = searchInput?.toLowerCase().trim() || '';
    const categoryValue = selectedCategoryIdOrName?.toLowerCase().trim() || '';

    return products.filter((p: Product) => {
      const title = p.title?.toLowerCase() ?? '';
      const matchesSearch = !search || title.includes(search);

      const categoryName = p.category?.name?.toLowerCase() ?? '';
      const categoryId = p.category?._id?.toLowerCase() ?? '';
      const matchesCategory =
        !categoryValue ||
        categoryName === categoryValue ||
        categoryId === categoryValue;

      return matchesSearch && matchesCategory;
    });
  }
}




