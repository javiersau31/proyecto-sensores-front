import { Component, OnInit } from '@angular/core';
import { FeedsService, Feed } from '../servicios/feeds.service';

@Component({
  selector: 'app-feeds-charts',
  templateUrl: './feeds-charts.component.html',
  styleUrls: ['./feeds-charts.component.css']
})
export class FeedsChartsComponent implements OnInit {
  feeds: Feed[] = [];
  chartsData: { 
    feedKey: string;
    feedName: string;
    labels: string[];
    values: number[];
  }[] = [];

  cargando = false;
  error = '';

  constructor(private feedsService: FeedsService) {}

  ngOnInit() {
    this.cargarFeedsYDatos();
  }

  cargarFeedsYDatos() {
    this.cargando = true;
    this.error = '';
    this.feedsService.obtenerFeeds().subscribe({
      next: (feeds) => {
        this.feeds = feeds;
        this.chartsData = [];
        const peticiones = feeds.map(feed => 
          this.feedsService.obtenerDatosFeed(feed.key)
            .toPromise()
            .then(data => {
              const labels = data.map((d: any) => new Date(d.created_at).toLocaleString());
              const values = data.map((d: any) => parseFloat(d.value));
              this.chartsData.push({
                feedKey: feed.key,
                feedName: feed.name,
                labels,
                values
              });
            })
            .catch(err => {
              console.error(`Error al obtener datos del feed ${feed.key}`, err);
            })
        );
        Promise.all(peticiones).finally(() => {
          this.cargando = false;
        });
      },
      error: (err) => {
        this.error = 'Error al cargar feeds: ' + err.message;
        this.cargando = false;
      }
    });
  }
}
