import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})

export class Login {

  username: string = '';
  password: string = '';

  constructor(private router: Router) {}

  login() {
    if(this.username === 'admin' && this.password === '1234'){
      alert('Login Success');
      // นำทางไปยังหน้าแรกหรือหน้าที่ต้องการ (เช่น /home)
      this.router.navigate(['/home']);
    } else {
      alert('Login Failed');
    }
  }

}