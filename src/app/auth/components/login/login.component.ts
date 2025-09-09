import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {AuthService} from '../../../service/auth.service';
import { ToastrService } from 'ngx-toastr';
import {Router, RouterLink} from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(
    private readonly fb: FormBuilder,
    private readonly authService: AuthService,
    private readonly toastr: ToastrService,
    private readonly router: Router,
  ) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      // email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }
  // 👇 Getter cho lỗi password
  get passwordError(): string {
    const control = this.loginForm.controls['password'];
    if (!control.touched) return '';
    if (control.errors?.['required']) return 'Vui lòng không để trống';
    if (control.errors?.['minlength']) return 'Mật khẩu quá ngắn';
    return '';
  }
  // 👇 Getter cho lỗi username
  get usernameError(): string {
    const control = this.loginForm.controls['username'];
    if (!control.touched) return '';
    if (control.errors?.['required']) return 'Vui lòng không để trống';
    return '';
  }
  get emailError(): string {
    const control = this.loginForm.controls['email'];
    if (!control.touched) return '';
    if (control.errors?.['required']) return 'Vui lòng không để trống';
    if (control.errors?.['email']) return 'Sai định dạng email';
    return '';
  }
  ngOnInit(): void {}

  onSubmit() {
    if (this.loginForm.valid) {
      console.log('Form Submitted!', this.loginForm.value);
      const isRememberMe = (document.querySelector('#rememberMeCheckbox') as HTMLInputElement)?.checked;
      const { username, password } = this.loginForm.value;
      this.authService.login(username!, password!).subscribe({
        next: (res) => {
          console.log(res);
          localStorage.setItem('access_token', res.data.access_token);
          localStorage.setItem('isLoggedIn', 'true');

          this.toastr.success('Đăng nhập thành công!', 'Success');
          this.router.navigate(['admin/category']);
        },
        error: (error) => {
          console.log({ error });
          this.toastr.error('', error?.error?.message || 'Error');
        }
      }
      );
    } else {
      // this.toastr.warning('Please fill in all required fields', 'Warning');
      console.log('Form is invalid');
      this.loginForm.markAllAsTouched();
    }
  }
}
