# Chart Assignment

Angular 19 chart playground with selectable `column`, `line`, and `pie` charts, implemented using standalone components, SVG, and SCSS utility classes.

## Features

- Chart type picker on main page
- Reusable standalone chart component: `io-chart`
- Service-driven chart calculations in `ChartService`
  - axis max and ticks
  - line points and coordinates
  - pie slice path and tooltip coordinates
  - totals and percentages
- Responsive layout with utility-style SCSS classes

## Tech Stack

- Angular 19
- TypeScript
- SCSS
- SVG

## Run Locally

### Prerequisites

- Node.js 18+
- npm

### Install and Start

```bash
npm install
npm start
```

App URL: `http://localhost:4200`

## Scripts

- `npm start` - run development server
- `npm run build` - create production build
- `npm run watch` - build in watch mode

## Screenshots

### Column Chart
![Column Chart](assets/Column-chart.png)

### Line Chart
![Line Chart](assets/Line-chart.png)

### Pie Chart
![Pie Chart](assets/Pie-chart.png)

## Project Structure

```text
src/
  app/
    app.component.ts
    app.component.html
    app.component.scss
    chart/
      chart.component.ts
      chart.component.html
      chart.component.scss
      chart.service.ts
```

## Data Configuration

Chart datasets are configured in `src/app/app.component.ts` using:

- `chartOptionsByType.column`
- `chartOptionsByType.line`
- `chartOptionsByType.pie`

Selected chart state is controlled by `selectedChartType`.

