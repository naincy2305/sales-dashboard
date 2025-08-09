export interface SalesData {
  year: number;
  sales: number;
  products: number;
  customers: number;
}

export const mockSalesData: SalesData[] = [
  { year: 2022, sales: 850000, products: 1200, customers: 450 },
  { year: 2023, sales: 1200000, products: 1800, customers: 680 },
  { year: 2024, sales: 1450000, products: 2100, customers: 820 }
];

// Add more realistic data variations
export const generateRandomSalesData = () => {
  // Implementation for random data generation
};