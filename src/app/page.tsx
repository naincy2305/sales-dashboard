'use client'
import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Filter, TrendingUp, DollarSign, Calendar } from 'lucide-react';

// Atomic Design - Atoms (Basic building blocks)
type ButtonProps = {
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
};

const Button = ({ children, onClick, variant = 'primary', className = '' }: ButtonProps) => {
  const baseClasses = 'px-4 py-2 rounded-lg font-medium transition-all duration-200';
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
    outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50'
  };
  
  return (
    <button 
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

type InputProps = {
  placeholder?: string;
  value: string | number;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  type?: string;
  className?: string;
};

const Input = ({ placeholder, value, onChange, type = 'text', className = '' }: InputProps) => (
  <input
    type={type}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    className={`px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${className}`}
  />
);

type CardProps = {
  children: React.ReactNode;
  className?: string;
};

const Card = ({ children, className = '' }: CardProps) => (
  <div className={`bg-white rounded-xl shadow-lg p-6 ${className}`}>
    {children}
  </div>
);

// Atomic Design - Molecules (Combinations of atoms)
type FilterInputProps = {
  threshold: string | number;
  onThresholdChange: (value: string) => void;
};

const FilterInput = ({ threshold, onThresholdChange }: FilterInputProps) => (
  <div className="flex items-center gap-3 mb-6">
    <Filter className="text-gray-600" size={20} />
    <Input
      type="number"
      placeholder="Sales threshold (e.g., 50000)"
      value={threshold}
      onChange={(e) => onThresholdChange(e.target.value)}
      className="flex-1"
    />
  </div>
);

type MetricCardProps = {
  title: string;
  value: number;
  icon: React.ComponentType<{ className?: string; size?: number }>;
  color: string;
};

const MetricCard = ({ title, value, icon: Icon, color }: MetricCardProps) => (
  <Card className="text-center">
    <div className={`inline-flex p-3 rounded-full ${color} mb-3`}>
      <Icon className="text-white" size={24} />
    </div>
    <h3 className="text-lg font-semibold text-gray-700 mb-1">{title}</h3>
    <p className="text-3xl font-bold text-gray-900">${value.toLocaleString()}</p>
  </Card>
);

type ChartControlsProps = {
  chartType: string;
  onChartTypeChange: (type: string) => void;
};

const ChartControls = ({ chartType, onChartTypeChange }: ChartControlsProps) => (
  <div className="flex gap-2 mb-6">
    {['bar', 'line', 'pie'].map((type) => (
      <Button
        key={type}
        onClick={() => onChartTypeChange(type)}
        variant={chartType === type ? 'primary' : 'secondary'}
        className="capitalize"
      >
        {type} Chart
      </Button>
    ))}
  </div>
);

// Atomic Design - Organisms (Complex components)
const Dashboard = () => {
  const [chartType, setChartType] = useState('bar');
  const [salesThreshold, setSalesThreshold] = useState('');

  // Mock sales data (simulating Kaggle dataset)
  const salesData = [
    { year: 2022, sales: 850000, products: 1200, customers: 450 },
    { year: 2023, sales: 1200000, products: 1800, customers: 680 },
    { year: 2024, sales: 1450000, products: 2100, customers: 820 }
  ];

  // Enhanced data with monthly breakdown for 2024
  const monthlyData = [
    { month: 'Jan', sales: 95000 }, { month: 'Feb', sales: 110000 },
    { month: 'Mar', sales: 125000 }, { month: 'Apr', sales: 135000 },
    { month: 'May', sales: 140000 }, { month: 'Jun', sales: 155000 },
    { month: 'Jul', sales: 160000 }, { month: 'Aug', sales: 145000 },
    { month: 'Sep', sales: 170000 }, { month: 'Oct', sales: 180000 },
    { month: 'Nov', sales: 165000 }, { month: 'Dec', sales: 190000 }
  ];

  // Filter data based on threshold
  const filteredData = useMemo(() => {
    if (!salesThreshold) return salesData;
    const threshold = parseFloat(salesThreshold);
    return salesData.filter(item => item.sales >= threshold);
  }, [salesThreshold]);

  // Calculate metrics
  const totalSales = salesData.reduce((sum, item) => sum + item.sales, 0);
  const avgSales = totalSales / salesData.length;
  const maxSales = Math.max(...salesData.map(item => item.sales));

  // Pie chart data
  const pieData = salesData.map(item => ({
    name: item.year.toString(),
    value: item.sales
  }));

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658'];

  const renderChart = () => {
    const chartProps = {
      width: '100%',
      height: 400,
      data: filteredData
    };

    switch (chartType) {
      case 'line':
        return (
          <ResponsiveContainer {...chartProps}>
            <LineChart data={filteredData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Sales']} />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#8884d8" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        );
      
      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Sales']} />
            </PieChart>
          </ResponsiveContainer>
        );
      
      default: // bar
        return (
          <ResponsiveContainer {...chartProps}>
            <BarChart data={filteredData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Sales']} />
              <Legend />
              <Bar dataKey="sales" fill="#8884d8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Sales Dashboard</h1>
          <p className="text-gray-600">Atomic Design Structure • 2022-2024 Sales Analytics</p>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <MetricCard
            title="Total Sales"
            value={totalSales}
            icon={DollarSign}
            color="bg-green-500"
          />
          <MetricCard
            title="Average Sales"
            value={avgSales}
            icon={TrendingUp}
            color="bg-blue-500"
          />
          <MetricCard
            title="Peak Year"
            value={maxSales}
            icon={Calendar}
            color="bg-purple-500"
          />
        </div>

        {/* Main Chart Section */}
        <Card className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Sales Analytics</h2>
          
          <FilterInput 
            threshold={salesThreshold}
            onThresholdChange={setSalesThreshold}
          />
          
          <ChartControls
            chartType={chartType}
            onChartTypeChange={setChartType}
          />
          
          <div className="bg-gray-50 rounded-lg p-4">
            {renderChart()}
          </div>
          
          {filteredData.length === 0 && salesThreshold && (
            <div className="text-center py-8 text-gray-500">
              No data matches the current filter threshold of ${parseFloat(salesThreshold).toLocaleString()}
            </div>
          )}
        </Card>

        {/* Monthly Breakdown for 2024 */}
        <Card>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">2024 Monthly Performance</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Sales']} />
              <Bar dataKey="sales" fill="#82ca9d" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>Built with Next.js • Atomic Design Pattern • Recharts Integration</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
