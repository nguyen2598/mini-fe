import { Component } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  NonNullableFormBuilder, ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators
} from '@angular/forms';
import {AuthService} from '@app/service/auth.service';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  registerForm: FormGroup;
  constructor(private readonly fb: NonNullableFormBuilder, private readonly authService: AuthService) {
    this.registerForm = this.fb.group(
      {
        username: this.fb.control('', [Validators.required]),
        email: this.fb.control('', [Validators.required, Validators.email]),
        password: this.fb.control('', [Validators.required, Validators.minLength(6)]),
        confirmPassword: this.fb.control('', [Validators.required]),
      },
      { validators: [this.passwordMatchValidator] }, // ✅ dùng validators
    );
  }
// 👇 Getter cho lỗi password
  get passwordError(): string {
    const control = this.registerForm.controls['password'];
    if (!control.touched) return '';
    if (control.errors?.['required']) return 'Vui lòng không để trống';
    if (control.errors?.['minlength']) return 'Mật khẩu quá ngắn';
    return '';
  }
  get confirmPasswordError(): string {
    const control = this.registerForm.controls['confirmPassword'];
    if (!control.touched) return '';
    if (control.errors?.['required']) return 'Vui lòng không để trống';
    if (this.registerForm.hasError('mismatch')) return 'Mật khẩu xác nhận không khớp';
    return '';
  }

  // 👇 Getter cho lỗi username
  get usernameError(): string {
    const control = this.registerForm.controls['username'];
    if (!control.touched) return '';
    if (control.errors?.['required']) return 'Vui lòng không để trống';
    return '';
  }
  get emailError(): string {
    const control = this.registerForm.controls['email'];
    if (!control.touched) return '';
    if (control.errors?.['required']) return 'Vui lòng không để trống';
    if (control.errors?.['email']) return 'Sai định dạng email';
    return '';
  }
  passwordMatchValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { mismatch: true };
  };
  ngOnInit(): void {}
  onSubmit() {
    if (this.registerForm.valid) {
      console.log('Form Submitted!', this.registerForm.value);
      const { email, username, password } = this.registerForm.value;
      this.authService.signup(username!, email!, password!).subscribe((res) => {
        console.log(res);
      });
    } else {
      console.log('Form is invalid');
      this.registerForm.markAllAsTouched();
    }
  }
}
