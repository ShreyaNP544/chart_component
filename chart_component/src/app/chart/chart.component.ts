import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ChartPoint, ChartService } from './chart.service';

export interface ChartSeries extends ChartPoint {}

export interface ChartOptions {
  type: 'column' | 'line' | 'pie';
  title?: string;
  series: ChartSeries[];
}

@Component({
  selector: 'io-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chart.component.html',
  styleUrl: './chart.component.scss'
})
export class ChartComponent {
  @Input() chartOptions: ChartOptions | undefined;

  readonly lineViewBox = '0 0 400 320';
  readonly lineStartX = 40;
  readonly lineEndX = 360;
  readonly lineTopY = 40;
  readonly lineBottomY = 260;
  readonly axisArrowSize = 5;
  readonly pieCenterX = 200;
  readonly pieCenterY = 150;
  readonly pieRadius = 100;

  constructor(private readonly chartService: ChartService) {}

  get series(): ChartSeries[] {
    return this.chartOptions?.series ?? [];
  }

  getAxisMax(): number {
    return this.chartService.getAxisMax(this.series);
  }

  getAxisTicks(): number[] {
    return this.chartService.getAxisTicks(this.getAxisMax());
  }

  getYPercent(value: number): number {
    return this.chartService.getYPercent(value, this.getAxisMax());
  }

  getLineY(value: number): number {
    return this.chartService.getLineY(value, this.getAxisMax(), this.lineTopY, this.lineBottomY);
  }

  getLineX(index: number): number {
    return this.chartService.getLineX(index, this.series.length, this.lineStartX, this.lineEndX);
  }

  getLinePoints(): string {
    return this.chartService.getLinePoints(
      this.series,
      this.getAxisMax(),
      this.lineStartX,
      this.lineEndX,
      this.lineTopY,
      this.lineBottomY
    );
  }

  getLineCenterX(): number {
    return (this.lineStartX + this.lineEndX) / 2;
  }

  getXAxisArrowPoints(): string {
    return this.chartService.getXAxisArrowPoints(this.lineEndX, this.lineBottomY, this.axisArrowSize);
  }

  getYAxisArrowPoints(): string {
    return this.chartService.getYAxisArrowPoints(this.lineStartX, this.lineTopY, this.axisArrowSize);
  }

  getTotalValue(): number {
    return this.chartService.getTotalValue(this.series);
  }

  getPercentage(value: number): string {
    return this.chartService.getPercentage(value, this.getTotalValue());
  }

  getPiePath(index: number): string {
    return this.chartService.getPiePath(this.series, index, this.pieCenterX, this.pieCenterY, this.pieRadius);
  }

  getPieTooltipPosition(index: number): { x: number; y: number } {
    return this.chartService.getPieTooltipPosition(
      this.series,
      index,
      this.pieCenterX,
      this.pieCenterY,
      this.pieRadius
    );
  }
}
