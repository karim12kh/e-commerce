import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../../interfaces/product';

@Pipe({
  name: 'brandFilter',
  standalone: true
})
export class BrandFilterPipe implements PipeTransform {
  transform(
    products: Product[] = [],
    searchInput: string = '',
    selectedBrandIdOrName: string = ''
  ): Product[] {
    if (!products || !products.length) return [];

    const search = searchInput?.toLowerCase().trim() || '';
    const brandValue = selectedBrandIdOrName?.toLowerCase().trim() || '';

    return products.filter((item: Product) => {
      const title = item.title?.toLowerCase() ?? '';
      const matchesSearch = !search || title.includes(search);

      const brandName = item.brand?.name?.toLowerCase() ?? '';
      const brandId = item.brand?._id?.toLowerCase() ?? '';
      const matchesBrand =
        !brandValue || brandName === brandValue || brandId === brandValue;

      return matchesSearch && matchesBrand;
    });
  }
}


