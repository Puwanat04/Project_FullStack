import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  username = '';
  email = '';
  password = '';
  confirmPassword = '';

  constructor(private router: Router) {}

  register() {
    if (this.password !== this.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    
    if (this.username && this.email && this.password) {
      // TODO: เตรียมส่งข้อมูลนี้ไปให้ Backend (API) ในอนาคต
      const userData = {
        username: this.username,
        email: this.email,
        password: this.password
      };
      
      console.log('Data to send to Backend:', userData);
      alert('Registration Data prepared! (Check Console)');
      
      // ตอนนี้ยังไม่ต้องพากลับไปหน้า Login ทันทีก็ได้ หรือจะให้พากลับเลยก็เปิด comment ด้านล่าง
      // this.router.navigate(['/login']);
    } else {
      alert('Please fill in all fields.');
    }
  }
}
