import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(private router: Router) {}

  logout() {
    // ใส่ logic ล้างข้อมูล session/token ก่อนถ้ามี
    this.router.navigate(['/login']);
  }
}
