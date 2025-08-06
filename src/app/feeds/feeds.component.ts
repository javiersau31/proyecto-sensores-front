import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { FeedsService, Feed } from '../servicios/feeds.service';

@Component({
  selector: 'app-feeds',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './feeds.component.html',
  styleUrls: ['./feeds.component.css']
})
export class FeedsComponent implements OnInit {
  feeds: Feed[] = [];
  cargando = false;

  editandoKey: string | null = null;
  edicion: { [key: string]: { name: string; description?: string } } = {};

  constructor(
    private feedsService: FeedsService,
    private toastr: ToastrService
  ) {}

  pestaniaActiva: 'listar' | 'crear' = 'listar';

  nuevoFeed = {
  name: '',
  description: ''
};

  ngOnInit(): void {
    this.cargarFeeds();
  }

  cargarFeeds(): void {
    this.cargando = true;
    this.feedsService.obtenerFeeds().subscribe({
      next: (data) => {
        this.feeds = data;
        this.cargando = false;
      },
      error: (err) => {
        this.toastr.error('Error al cargar feeds: ' + err.message, 'Error');
        this.cargando = false;
      }
    });
  }

  eliminarFeed(key: string): void {
    if (!confirm(`¿Estás seguro de eliminar el feed "${key}"?`)) return;

    this.feedsService.eliminarFeed(key).subscribe({
      next: () => {
        this.feeds = this.feeds.filter(feed => feed.key !== key);
        this.toastr.success(`Feed "${key}" eliminado con éxito`, 'Eliminado');
      },
      error: (err) => {
        this.toastr.error('Error al eliminar feed: ' + err.message, 'Error');
      }
    });
  }

  editar(key: string): void {
    this.editandoKey = key;
    const feed = this.feeds.find(f => f.key === key);
    if (feed) {
      this.edicion[key] = {
        name: feed.name,
        description: feed.description || ''
      };
    }
  }

  guardarCambios(key: string, name: string, description: string = ''): void {
    this.feedsService.actualizarFeed(key, { name, description }).subscribe({
      next: () => {
        this.editandoKey = null;
        delete this.edicion[key];
        this.toastr.success(`Feed "${key}" actualizado correctamente`, 'Actualizado');
        this.cargarFeeds();
      },
      error: (err) => {
        this.toastr.error('Error al actualizar feed: ' + err.message, 'Error');
      }
    });
  }

  cancelarEdicion(): void {
    if (this.editandoKey) {
      delete this.edicion[this.editandoKey];
    }
    this.editandoKey = null;
  }

  crearFeed() {
  if (!this.nuevoFeed.name.trim()) {
    this.toastr.warning('El nombre del feed es obligatorio', 'Advertencia');
    return;
  }

  this.feedsService.crearFeed(this.nuevoFeed).subscribe({
    next: () => {
      this.toastr.success('Feed creado exitosamente', 'Éxito');
      this.nuevoFeed = { name: '', description: '' };
      this.pestaniaActiva = 'listar';  // Regresar a pestaña de lista
      this.cargarFeeds();
    },
    error: (err) => {
      this.toastr.error('Error al crear feed: ' + err.message, 'Error');
    }
  });
}

limpiarFormulario() {
  this.nuevoFeed = { name: '', description: '' };
}
}
