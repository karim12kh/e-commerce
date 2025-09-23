import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../../interfaces/product';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(arr: any[], word:string ): any[] {
    return arr.filter((item)=>item.title.toLowerCase().includes(word.toLowerCase()));
  }

}
