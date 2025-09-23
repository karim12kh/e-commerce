import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators, AbstractControl } from '@angular/forms';
import { AuthService } from '../../../core/services/auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  private authService: AuthService=inject(AuthService);
  private router: Router=inject(Router);
  isLoading=signal<boolean>(false);
  errorMessage=signal<string>("");
  
registerform = new FormGroup({
  name: new FormControl(null,[Validators.required,Validators.minLength(3),Validators.maxLength(20)]),
  email: new FormControl(null,[Validators.required,Validators.email]),
  password: new FormControl(null,[Validators.required,Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]),
  rePassword: new FormControl(null,[Validators.required,Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{4,}$/)]),
  phone: new FormControl(null,[Validators.required,Validators.pattern(/^01[0125][0-9]{8}$/)]),
}, this.confirmPass);

confirmPass(g: AbstractControl) {

  if (g.get('password')?.value === g.get('rePassword')?.value) {
    return null;
  } else {
    return { mismatch: true };
  }
}
registerSubmit(){
  if(this.registerform.valid){
    this.isLoading.set(true);
    this.authService.registerApi(this.registerform.value).subscribe({
      next:(response)=>{
        if(response.message==="success")
          {
             this.isLoading.set(false);
        this.router.navigate(['/log-in']);
        // console.log(response);
        }
     
        
      },
      error:(error)=>{
        console.log(error.error.message);
        this.errorMessage.set(error.error.message);
                this.isLoading.set(false);

      }
    })
;
  }}}















