// import { routes } from './../../../app.routes';
// import { Router } from '@angular/router';
// import { ToastrService } from 'ngx-toastr';
// import { Component, inject, OnInit } from '@angular/core';
// import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import { AuthService } from '../../../core/services/auth/auth.service';

// @Component({
//   selector: 'app-forget-password',
//   imports: [ReactiveFormsModule],
//   templateUrl: './forget-password.component.html',
//   styleUrl: './forget-password.component.scss'
// })
// export class ForgetPasswordComponent implements OnInit {
//   private readonly fb=inject(FormBuilder)
//   private readonly authService=inject(AuthService)
//   private readonly toastr=inject(ToastrService)
//   private readonly router=inject(Router)
//   verifyEmail !:FormGroup 
//   verifyCode !:FormGroup 
//   resetPassword !:FormGroup 
  
//   step:number=1

//   ngOnInit(): void {
//     this.initForm()
//   }

//   initForm():void{
//     this.verifyEmail=this.fb.group({
//       email:[null,[Validators.required,Validators.email]]
//     })
//     this.verifyCode=this.fb.group({
//       resetCode:[null,[Validators.required,Validators.pattern(/^\w{4,10}$/)]]
//     })
//     this.resetPassword=this.fb.group({
//       email:[null,[Validators.required,Validators.email]],
//       newPassword:[null,[Validators.required,Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]]
//     })
 
 
 
 
 
//   }

//   verifyUserEmail(){
//     if(this.verifyEmail.valid){
//      this.authService.verifyEmail(this.verifyEmail.value).subscribe((res)=>{
//       this.toastr.success("We Send Verfication Code Check Your Inbox");
//       console.log(res);
//       this.step=2
//     }) 
//     }
    
  
//   }
//   verifyUserCode(){
//     if(this.verifyCode.valid){
//      this.authService.verifyCode(this.verifyCode.value).subscribe((res)=>{
//       this.toastr.success("Verfication Done ");
//       console.log(res);
//       this.step=3
//     }) 
//     }
    
  
//   }
//   resetUserNewPasssword(){
//     if(this.resetPassword.valid){
//      this.authService.resetNewPassword(this.resetPassword.value).subscribe((res)=>{
//       this.toastr.success("Your PassWord Has Changed");
//       console.log(res);
//       this.authService.setUserData();
//       this.router.navigate(['/home'])

//     }) 
//     }
    
  
//   }
// }

import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../../core/services/auth/auth.service';

@Component({
  selector: 'app-forget-password',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './forget-password.component.html'
})
export class ForgetPasswordComponent implements OnInit {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private toastr = inject(ToastrService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  verifyEmail!: FormGroup;
  verifyCode!: FormGroup;
  resetPassword!: FormGroup;

  // use plain number step (simpler & reliable)
  step: number = 1;
  isLoading = false;

  ngOnInit(): void {
    this.initForms();
  }

  initForms() {
    this.verifyEmail = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
    this.verifyCode = this.fb.group({
      resetCode: ['', [Validators.required, Validators.pattern(/^\w{4,10}$/)]]
    });
    this.resetPassword = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      newPassword: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

  // press once should move to next step immediately, then call API and rollback on error
  verifyUserEmail() {
    if (this.verifyEmail.invalid) return;
    console.log('verifyUserEmail: submitting', this.verifyEmail.value);

    // move UI immediately
    this.step = 2;

    this.auth.verifyEmail(this.verifyEmail.value).subscribe({
      next: (res) => {
        console.log('verifyEmail success', res);
        this.toastr.success('Verification code sent to your email');
        this.isLoading = false;
      },
     
    });
  }

  verifyUserCode() {
    if (this.verifyCode.invalid) return;
    console.log('verifyUserCode: submitting', this.verifyCode.value);
    this.isLoading = true;

    // move UI immediately
    this.step = 3;

    this.auth.verifyCode(this.verifyCode.value).subscribe({
      next: (res) => {
        console.log('verifyCode success', res);
        this.toastr.success('Code verified');
        this.isLoading = false;
      },
     
    });
  }

  resetUserNewPasssword() {
    if (this.resetPassword.invalid) return;
    console.log('resetUserNewPasssword: submitting', this.resetPassword.value);

    this.auth.resetNewPassword(this.resetPassword.value).subscribe({
      next: (res) => {
        console.log('reset success', res);
        this.toastr.success('Password reset successful');
        this.isLoading = false;
       this.router.navigate(['/home'])
      },
    
    });
  }
}


