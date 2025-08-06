import { Component, OnInit} from '@angular/core';
import { trigger, style, transition, animate } from '@angular/animations';
import { DhtService } from '../servicios/dht.service';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
   animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class DashboardComponent implements OnInit {
  temperatura: string = 'Cargando...';
  humedad: string = 'Cargando...';
  error: boolean = false;

  constructor(private dhtService: DhtService) {}

  ngOnInit() {
    this.cargarDatos();
    setInterval(() => this.cargarDatos(), 5000);
  }

  cargarDatos() {
    this.dhtService.obtenerLecturas().subscribe({
      next: (data) => {
        this.error = false;
        this.temperatura = data.temperatura;
        this.humedad = data.humedad;
      },
      error: () => {
        this.error = true;
        this.temperatura = 'No disponible';
        this.humedad = 'No disponible';
      }
    });
  }
}
