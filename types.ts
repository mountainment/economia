export interface EconomicState {
  turn: number;
  gdpGrowth: number; // Percentage
  inflation: number; // CPI Percentage
  ppi: number; // Producer Price Index (Leading indicator for CPI)
  unemployment: number; // Percentage
  interestRate: number; // The player's lever
  treasuryYield10y: number; // Market rate for govt debt
  moneySupply: number; // Trillions (M2)
  nationalDebt: number; // % of GDP
  forexRate: number; // vs Global Basket (Higher is stronger local currency)
  publicApproval: number; // 0-100
  stability: number; // 0-100, determines collapse
  
  // Fiscal Policy
  taxRate: number; // Corporate Tax Rate %
  govtSpending: number; // % of GDP

  // Global Context
  globalGrowth: number; // External demand factor
}

export interface HistoricalDataPoint extends EconomicState {
  eventLabel?: string;
}

export enum EventSeverity {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CATASTROPHIC = 'CATASTROPHIC'
}

export interface GameEvent {
  id: string;
  name: string;
  description: string;
  severity: EventSeverity;
  effect: (state: EconomicState) => Partial<EconomicState>;
  newsHeadline: string;
}

export interface PlayerAction {
  type: 'CHANGE_RATE' | 'PRINT_MONEY' | 'AUSTERITY' | 'STIMULUS';
  value: number;
}

export enum GameStatus {
  PLAYING,
  COLLAPSED_HYPERINFLATION,
  COLLAPSED_DEPRESSION,
  COLLAPSED_DEBT_CRISIS,
  COLLAPSED_REVOLUTION,
  VICTORY // Survival for X turns
}