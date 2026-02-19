import { Component } from '@angular/core';
import { ChartComponent, ChartOptions } from './chart/chart.component';
import { CommonModule } from '@angular/common';

type ChartType = ChartOptions['type'];

interface ChartCard {
  type: ChartType;
}


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ChartComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})

export class AppComponent {
  chartCards: ChartCard[] = [{ type: 'column' }, { type: 'line' }, { type: 'pie' }];

  selectedChartType: ChartType = 'column';

  chartOptionsByType: Record<ChartType, ChartOptions> = {
    column: {
      type: 'column',
      title: 'Most Viewed Streaming Platforms',
      series: [
        { name: 'Netflix', value: 30, color: '#e50914' },
        { name: 'Prime', value: 25, color: '#00a8e1' },
        { name: 'MX Player', value: 20, color: '#8c8c8c' },
        { name: 'Hotstar', value: 15, color: '#0f79af' },
        { name: 'YouTube', value: 34, color: '#ff0000' },
        { name: 'JioCinema', value: 19, color: '#0055ff' },
        { name: 'SonyLIV', value: 13, color: '#6d28d9' },
        { name: 'Other', value: 10, color: '#42b883' }
      ]
    },
    line: {
      type: 'line',
      title: 'Monthly Signups Trend',
      series: [
        { name: 'Jan', value: 12, color: '#4f46e5' },
        { name: 'Feb', value: 18, color: '#6366f1' },
        { name: 'Mar', value: 26, color: '#8b5cf6' },
        { name: 'Apr', value: 22, color: '#ec4899' },
        { name: 'May', value: 34, color: '#f97316' },
        { name: 'Jun', value: 29, color: '#0ea5e9' },
        { name: 'Jul', value: 38, color: '#14b8a6' },
        { name: 'Aug', value: 33, color: '#f43f5e' },
        { name: 'Sep', value: 31, color: '#f24e1e' },
        { name: 'Oct', value: 36, color: '#eab308' },
        { name: 'Nov', value: 20, color: '#10b981' },
        { name: 'Dec', value: 37, color: '#ef4444' }  
      ]
    },
    pie: {
      type: 'pie',
      title: 'Traffic Source Distribution',
      series: [
        { name: 'Direct', value: 28, color: '#0ea5e9' },
        { name: 'Social', value: 22, color: '#8b5cf6' },
        { name: 'Search', value: 30, color: '#10b981' },
        { name: 'Referral', value: 12, color: '#f59e0b' },
        { name: 'Email', value: 8, color: '#ef4444' }
      ]
    }
  };

  get selectedChartOptions(): ChartOptions {
    return this.chartOptionsByType[this.selectedChartType];
  }

  selectChart(type: ChartType): void {
    this.selectedChartType = type;
  }
}