import { Injectable } from '@angular/core';

export interface ChartPoint {
  name: string;
  value: number;
  color: string;
}

@Injectable({ providedIn: 'root' })
export class ChartService {
  getMaxValue(series: ChartPoint[]): number {
    if (!series.length) return 100;
    return Math.max(...series.map((item) => item.value));
  }

  getTotalValue(series: ChartPoint[]): number {
    return series.reduce((sum, item) => sum + item.value, 0);
  }

  getPercentage(value: number, total: number): string {
    if (!total) return '0';
    return ((value / total) * 100).toFixed(1);
  }

  getAxisStep(): number {
    return 5;
  }

  getAxisMax(series: ChartPoint[]): number {
    const step = this.getAxisStep();
    const maxValue = this.getMaxValue(series);
    return Math.max(step, Math.ceil(maxValue / step) * step);
  }

  getAxisTicks(axisMax: number): number[] {
    const step = this.getAxisStep();
    const ticks: number[] = [];
    for (let value = 0; value <= axisMax; value += step) {
      ticks.push(value);
    }
    return ticks;
  }

  getYPercent(value: number, axisMax: number): number {
    if (!axisMax) return 0;
    return (value / axisMax) * 100;
  }

  getLineX(index: number, seriesLength: number, startX: number, endX: number): number {
    return startX + (index / (seriesLength - 1 || 1)) * (endX - startX);
  }

  getLineY(value: number, axisMax: number, topY: number, bottomY: number): number {
    return bottomY - (value / axisMax) * (bottomY - topY);
  }

  getLinePoints(
    series: ChartPoint[],
    axisMax: number,
    startX: number,
    endX: number,
    topY: number,
    bottomY: number
  ): string {
    if (!series.length) return '';
    return series
      .map((item, index) => {
        const x = this.getLineX(index, series.length, startX, endX);
        const y = this.getLineY(item.value, axisMax, topY, bottomY);
        return `${x},${y}`;
      })
      .join(' ');
  }

  getPiePath(series: ChartPoint[], index: number, centerX: number, centerY: number, radius: number): string {
    if (!series.length) return '';

    const total = this.getTotalValue(series);
    if (!total) return '';

    let startAngle = 0;
    for (let i = 0; i < index; i++) {
      startAngle += (series[i].value / total) * 360;
    }

    const endAngle = startAngle + (series[index].value / total) * 360;
    const startAngleRad = (startAngle * Math.PI) / 180;
    const endAngleRad = (endAngle * Math.PI) / 180;

    const x1 = centerX + radius * Math.cos(startAngleRad);
    const y1 = centerY + radius * Math.sin(startAngleRad);
    const x2 = centerX + radius * Math.cos(endAngleRad);
    const y2 = centerY + radius * Math.sin(endAngleRad);

    const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;
    return `M ${centerX} ${centerY} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
  }

  getPieTooltipPosition(
    series: ChartPoint[],
    index: number,
    centerX: number,
    centerY: number,
    radius: number
  ): { x: number; y: number } {
    if (!series.length) return { x: centerX, y: centerY };

    const total = this.getTotalValue(series);
    if (!total) return { x: centerX, y: centerY };

    let startAngle = 0;
    for (let i = 0; i < index; i++) {
      startAngle += (series[i].value / total) * 360;
    }

    const endAngle = startAngle + (series[index].value / total) * 360;
    const midAngle = (startAngle + endAngle) / 2;
    const midAngleRad = (midAngle * Math.PI) / 180;
    const tooltipRadius = radius * 0.7;

    return {
      x: centerX + tooltipRadius * Math.cos(midAngleRad),
      y: centerY + tooltipRadius * Math.sin(midAngleRad)
    };
  }

  getYAxisArrowPoints(startX: number, topY: number, arrowSize: number): string {
    const tipY = topY - arrowSize;
    const baseY = topY + arrowSize;
    return `${startX},${tipY} ${startX - arrowSize},${baseY} ${startX + arrowSize},${baseY}`;
  }

  getXAxisArrowPoints(endX: number, bottomY: number, arrowSize: number): string {
    const tipX = endX + arrowSize;
    return `${tipX},${bottomY} ${endX - arrowSize},${bottomY - arrowSize} ${endX - arrowSize},${bottomY + arrowSize}`;
  }
}
