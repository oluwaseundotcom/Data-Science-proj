export interface IrisFlower {
  sepalLength: number;
  sepalWidth: number;
  petalLength: number;
  petalWidth: number;
  species: string;
  [key: string]: number | string;
}

export enum Step {
  INTRODUCTION = 'INTRODUCTION',
  DATA_LOADING = 'DATA_LOADING',
  DATA_INSPECTION = 'DATA_INSPECTION',
  VISUALIZATION = 'VISUALIZATION',
  ANALYSIS = 'ANALYSIS',
  PREDICTION = 'PREDICTION',
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface ChartConfig {
  xAxis: string;
  yAxis: string;
  chartType: 'scatter' | 'bar' | 'line';
}