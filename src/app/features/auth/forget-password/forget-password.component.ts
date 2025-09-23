import { routes } from './../../../app.routes';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth/auth.service';

@Component({
  selector: 'app-forget-password',
  imports: [ReactiveFormsModule],
  templateUrl: './forget-password.component.html',
  styleUrl: './forget-password.component.scss'
})
export class ForgetPasswordComponent implements OnInit {
  private readonly fb=inject(FormBuilder)
  private readonly authService=inject(AuthService)
  private readonly toastr=inject(ToastrService)
  private readonly router=inject(Router)
  verifyEmail !:FormGroup 
  verifyCode !:FormGroup 
  resetPassword !:FormGroup 
  
  step:number=1

  ngOnInit(): void {
    this.initForm()
  }

  initForm():void{
    this.verifyEmail=this.fb.group({
      email:[null,[Validators.required,Validators.email]]
    })
    this.verifyCode=this.fb.group({
      resetCode:[null,[Validators.required,Validators.pattern(/^\w{4,10}$/)]]
    })
    this.resetPassword=this.fb.group({
      email:[null,[Validators.required,Validators.email]],
      newPassword:[null,[Validators.required,Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]]
    })
 
 
 
 
 
  }

  verifyUserEmail(){
    if(this.verifyEmail.valid){
     this.authService.verifyEmail(this.verifyEmail.value).subscribe((res)=>{
      this.toastr.success("We Send Verfication Code Check Your Inbox");
      console.log(res);
      this.step=2
    }) 
    }
    
  
  }
  verifyUserCode(){
    if(this.verifyCode.valid){
     this.authService.verifyCode(this.verifyCode.value).subscribe((res)=>{
      this.toastr.success("Verfication Done ");
      console.log(res);
      this.step=3
    }) 
    }
    
  
  }
  resetUserNewPasssword(){
    if(this.resetPassword.valid){
     this.authService.resetNewPassword(this.resetPassword.value).subscribe((res)=>{
      this.toastr.success("Your PassWord Has Changed");
      console.log(res);
      this.authService.setUserData();
      this.router.navigate(['/home'])

    }) 
    }
    
  
  }

}
