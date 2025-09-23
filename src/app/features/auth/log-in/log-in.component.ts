import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../../core/services/auth/auth.service';
import { Router,RouterLink } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-log-in',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './log-in.component.html',
  styleUrl: './log-in.component.scss'
})
export class LogInComponent {
   private authService: AuthService=inject(AuthService);
    private router: Router=inject(Router);
    isLoading=signal<boolean>(false);
    errorMessage=signal<string>("");
    
  loginform = new FormGroup({
    email: new FormControl(null,[Validators.required,Validators.email]),
    password: new FormControl(null,[Validators.required,Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]),
  },);

loginSubmit(){
  if(this.loginform.valid){
    this.isLoading.set(true);
    this.authService.loginApi(this.loginform.value).subscribe({
      next:(response)=>{
       
          this.isLoading.set(false);
          localStorage.setItem('userToken',response.token);

          this.authService.setUserData();
          this.router.navigate(['/home']);
          
        // console.log(response);
        
     
        
      },
      error:(error)=>{
        this.isLoading.set(false);
        this.errorMessage.set(error.error.message);
        console.log(error.error.message);
       
      }
    })
;
  }}



}
