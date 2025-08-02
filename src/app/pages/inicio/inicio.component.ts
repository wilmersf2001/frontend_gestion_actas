import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { HighchartsChartModule } from 'highcharts-angular';
import * as Highcharts from 'highcharts/highstock';

// Angular Material
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatGridListModule } from '@angular/material/grid-list';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatDividerModule,
    MatButtonModule,
    MatGridListModule,
    HighchartsChartModule,
    MatIconModule,
  ],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css',
})
export class InicioComponent {
  isHighcharts = typeof Highcharts === 'object';
  Highcharts: typeof Highcharts = Highcharts;

  ngOnInit() {}

  chartOptionsStackedColumn: Highcharts.Options = {
    chart: {
      type: 'column',
    },
    title: {
      text: 'Actas por Fecha y Estado',
      align: 'left',
    },
    xAxis: {
      categories: [
        'Enero',
        'Febrero',
        'Marzo',
        'Abril',
        'Mayo',
        'Junio',
        'Julio',
        'Agosto',
        'Septiembre',
        'Octubre',
        'Noviembre',
        'Diciembre',
      ],
    },
    yAxis: {
      min: 0,
      title: {
        text: 'Cantidad de Actas',
      },
      stackLabels: {
        enabled: true,
      },
    },
    legend: {
      align: 'left',
      x: 70,
      verticalAlign: 'top',
      y: 70,
      floating: true,
      backgroundColor: 'white',
      borderColor: '#CCC',
      borderWidth: 1,
      shadow: false,
    },
    tooltip: {
      headerFormat: '<b>{point.x}</b><br/>',
      pointFormat: '{series.name}: {point.y}<br/>Total: {point.stackTotal}',
    },
    plotOptions: {
      column: {
        stacking: 'normal',
        dataLabels: {
          enabled: true,
        },
      },
    },
    series: [
      {
        type: 'column',
        name: 'Abierto',
        data: [3, 5, 1, 13, 16, 3, 5, 1, 13, 16, 11, 10],
      },
      {
        type: 'column',
        name: 'Culminado',
        data: [14, 8, 8, 12, 6, 14, 8, 8, 12, 6, 14, 8],
      },
      {
        type: 'column',
        name: 'Validado',
        data: [0, 2, 6, 3, 1, 0, 2, 6, 3, 1, 0, 2],
      },
      {
        type: 'column',
        name: 'Cerrado',
        data: [0, 2, 6, 3, 1, 0, 2, 6, 3, 1, 0, 2],
      },
    ],
    credits: {
      enabled: false,
    },
  };

  chartOptionsPai: Highcharts.Options = {
    chart: {
      type: 'pie',
    },
    title: {
      useHTML: true,
      text: 'Actas por Estado',
      align: 'center',
    },
    colors: ['#2974B5', '#FEC400', '#ff5d17', '#544fc5'],
    tooltip: {
      pointFormat: '{series.name}: <b>{point.percentage:.2f}%</b>',
    },
    accessibility: {
      point: {
        valueSuffix: '%',
      },
    },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        borderWidth: 2,
        cursor: 'pointer',
        dataLabels: {
          enabled: true,
          format: '<b>{point.name} {point.y}</b><br>{point.percentage:.2f}%',
          distance: 20,
        },
      },
    },
    series: [
      {
        animation: {
          duration: 2000,
        },
        type: 'pie',
        name: 'Pagos por tipo de colegio',
        innerSize: '50%',
        data: [
          ['Abierto', 73.86],
          ['Culminado', 11.97],
          ['Validado', 11.97],
          ['Cerrado', 11.97],
        ],
      },
    ],
    credits: {
      enabled: false,
    },
  };
}
