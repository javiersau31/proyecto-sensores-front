import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators,FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../servicios/login.service'; // Ajusta ruta según tu proyecto
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { RouterModule } from '@angular/router';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.component.html',
  animations: [
    trigger('fadeSlideIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;  // solo declaras la variable

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    // inicializas aquí cuando ya tienes fb disponible
    this.loginForm = this.fb.group({
      usuario: ['', Validators.required],
      contrasena: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.toastr.error('Por favor llena todos los campos');
      return;
    }

    const { usuario, contrasena } = this.loginForm.value;

    this.auth.login(usuario!, contrasena!).subscribe({
      next: (res) => {
        this.auth.guardarToken(res.token);
        this.auth.iniciarSesion(res.token); // Asegúrate de que este método esté implementado en tu servicio
        this.toastr.success('Login exitoso');
        this.router.navigate(['/dashboard']); 
      },
      error: (err) => {
        this.toastr.error(err.error?.mensaje || 'Error al iniciar sesión');
      }
    });
  }
}
