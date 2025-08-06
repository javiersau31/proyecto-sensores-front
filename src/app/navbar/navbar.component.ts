import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router,RouterModule } from '@angular/router';
import { AuthService } from '../servicios/login.service';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit, OnDestroy {
  sesionActiva: boolean = false;
  private sesionSub!: Subscription;

  constructor(private router: Router, private authService: AuthService) {}

  ngOnInit(): void {
   
    this.sesionSub = this.authService.sesionActiva$.subscribe((estado: boolean) => {
      this.sesionActiva = estado;
    });
  }

  cerrarSesion() {
    this.authService.cerrarSesion(); 
    this.router.navigate(['/login']);
  }

  ngOnDestroy(): void {
    this.sesionSub.unsubscribe(); 
  }
}