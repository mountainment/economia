import { EconomicState } from './types';

export const INITIAL_STATE: EconomicState = {
  turn: 1,
  gdpGrowth: 2.5,
  inflation: 2.0,
  ppi: 1.8,
  unemployment: 4.5,
  interestRate: 3.0,
  treasuryYield10y: 3.5,
  moneySupply: 10.0, // Trillions
  nationalDebt: 60.0, // % of GDP
  forexRate: 1.2,
  publicApproval: 65,
  stability: 100,
  taxRate: 20.0,
  govtSpending: 20.0,
  globalGrowth: 3.0, // Healthy global economy start
};

export const MAX_TURNS = 50;

// Thresholds for game over
export const THRESHOLDS = {
  HYPERINFLATION: 25.0, // Slightly more lenient
  DEFLATION: -6.0, 
  UNEMPLOYMENT_COLLAPSE: 30.0, 
  DEBT_COLLAPSE: 250.0, // Much higher threshold now that calculation is correct
  REVOLUTION: 5.0, 
};