import { SpecificOrderComponent } from './features/products/specific-order/specific-order.component';
import { Allorders } from './core/interfaces/all-orders';
import { authGuard } from './core/guard/auth.guard';
import { Routes } from '@angular/router';
import { RegisterComponent } from './features/auth/register/register.component';
import { LogInComponent } from './features/auth/log-in/log-in.component';
import { HomeComponent } from './features/products/home/home.component';
import { BrandsComponent } from './features/products/brands/brands.component';
import { CartComponent } from './features/products/cart/cart.component';
import { CategoriesComponent } from './features/products/categories/categories.component';
import { ProductDetailsComponent } from './features/products/product-details/product-details.component';
import { NotFoundComponent } from './layout/not-found/not-found.component';
import { ProductsSharedComponent } from './shared/component/products-shared/products-shared.component';
import { ProductsComponent } from './features/products/products/products.component';
import { WishlistComponent } from './features/products/wishlist/wishlist.component';
import { ForgetPasswordComponent } from './features/auth/forget-password/forget-password.component';
import { SpecificCategoryComponent } from './features/products/specific-category/specific-category.component';
import { SpecificBrandComponent } from './features/products/specific-brand/specific-brand.component';
import { OrdersComponent } from './features/allorders/allorders.component';
import { OrderComponent } from './features/products/order/order.component';
 
export const routes: Routes = [{path: '', redirectTo:'register', pathMatch:'full'},
    {path:"register",component:RegisterComponent,title:'Register'},
    {path:"log-in", component:LogInComponent ,title:'log-in'},
    {path:"forget-password", component:ForgetPasswordComponent ,title:'forget-password'},
    {path:"home",component:HomeComponent,title:'home' ,canActivate:[authGuard]},
    {path:"wishlist",component:WishlistComponent,title:'wishlist' ,canActivate:[authGuard]},
    {path:"brands",component:BrandsComponent,title:'brands',canActivate:[authGuard]},
    {path:"specific-brand/:brandId",component:SpecificBrandComponent,title:'brand',canActivate:[authGuard]},
    {path:"cart",component:CartComponent,title:'cart',canActivate:[authGuard]},
    {path:"products",component:ProductsComponent,title:'products',canActivate:[authGuard]},
    {path:"categories",component:CategoriesComponent,title:'categories',canActivate:[authGuard]},
    {path:"product-details/:id",component:ProductDetailsComponent,title:'product-details',canActivate:[authGuard]},
    {path:"specific-category/:catId",component:SpecificCategoryComponent,title:'specific-category',canActivate:[authGuard]},
    {path:"order/:cartId",component:OrderComponent,title:'Requst Order',canActivate:[authGuard]},
    {path:"allorders",component:OrdersComponent,title:'all Orders',canActivate:[authGuard]},
    {path:"specific-order/:id",component:SpecificOrderComponent,title:'specific-order',canActivate:[authGuard]},

    {path:"**",component:NotFoundComponent,title:'not-found'},
];
