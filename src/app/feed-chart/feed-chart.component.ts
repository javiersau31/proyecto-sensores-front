import { Component, Input, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import Chart from 'chart.js/auto';
import { FeedsService } from '../servicios/feeds.service';

@Component({
  selector: 'app-feed-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './feed-chart.component.html',
})
export class FeedChartComponent implements OnInit {
  @Input() feedKey!: string; 
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  chart!: Chart;

  constructor(private feedsService: FeedsService) {}

  ngOnInit(): void {
    this.feedsService.obtenerDatosFeed(this.feedKey).subscribe(data => {
      const labels = data.map(d => new Date(d.created_at).toLocaleString());
      const values = data.map(d => parseFloat(d.value));

      this.chart = new Chart(this.canvasRef.nativeElement, {
        type: 'line',
        data: {
          labels,
          datasets: [{
            label: `Datos del feed "${this.feedKey}"`,
            data: values,
            fill: false,
            borderColor: 'rgb(75, 192, 192)',
            tension: 0.1
          }]
        }
      });
    });
  }
}
