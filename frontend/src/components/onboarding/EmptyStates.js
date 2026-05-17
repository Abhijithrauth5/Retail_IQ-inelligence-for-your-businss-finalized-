import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Package, Plus, ShoppingCart, TrendingUp, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '../../contexts/ConfigContext';

const EmptyStateCard = ({ 
  icon: Icon, 
  title, 
  description, 
  actionLabel, 
  actionPath,
  delay = 0,
  currencySymbol = '₹'
}) => {
  const navigate = useNavigate();
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <Card className="bg-zinc-900/50 border-zinc-800 border-dashed hover:border-violet-500/30 transition-colors">
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-zinc-800/50 flex items-center justify-center mx-auto mb-4">
            <Icon className="w-8 h-8 text-zinc-500" />
          </div>
          <h3 className="text-lg font-semibold text-zinc-300 mb-2">{title}</h3>
          <p className="text-sm text-zinc-500 mb-4 max-w-xs mx-auto">{description}</p>
          <Button
            onClick={() => navigate(actionPath)}
            className="bg-violet-600 hover:bg-violet-500 text-white"
            data-testid={`empty-state-${actionPath.replace(/\//g, '-')}`}
          >
            <Plus className="w-4 h-4 mr-1" />
            {actionLabel}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
};

// Empty State for KPI Cards
export const EmptyKPICard = ({ title, icon: Icon, delay = 0, hint }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
  >
    <Card className="kpi-card bg-zinc-900/50 border-zinc-800">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-zinc-400 text-sm mb-1">{title}</p>
            <p className="text-2xl lg:text-3xl font-bold font-['JetBrains_Mono'] text-zinc-600">--</p>
            {hint && (
              <p className="text-xs text-zinc-600 mt-2">{hint}</p>
            )}
          </div>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-zinc-800/50">
            <Icon className="w-6 h-6 text-zinc-600" />
          </div>
        </div>
      </CardContent>
    </Card>
  </motion.div>
);

// Empty Revenue Chart
export const EmptyRevenueChart = ({ delay = 0 }) => {
  const navigate = useNavigate();
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="lg:col-span-2"
    >
      <Card className="bg-zinc-900/50 border-zinc-800 h-full">
        <CardContent className="p-8 flex flex-col items-center justify-center min-h-[350px]">
          <div className="w-20 h-20 rounded-2xl bg-zinc-800/50 flex items-center justify-center mb-4">
            <TrendingUp className="w-10 h-10 text-zinc-600" />
          </div>
          <h3 className="text-lg font-semibold text-zinc-400 mb-2">No Revenue Data Yet</h3>
          <p className="text-sm text-zinc-500 text-center max-w-sm mb-4">
            Your revenue chart will appear here once you start making sales. Add products to get started!
          </p>
          <Button
            onClick={() => navigate('/admin/inventory')}
            variant="outline"
            className="border-zinc-700 text-zinc-300 hover:bg-zinc-800"
            data-testid="empty-revenue-add-products"
          >
            <Package className="w-4 h-4 mr-2" />
            Add Products
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
};

// Empty Top Products Chart
export const EmptyTopProductsChart = ({ delay = 0 }) => {
  const navigate = useNavigate();
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <Card className="bg-zinc-900/50 border-zinc-800 h-full">
        <CardContent className="p-6 flex flex-col items-center justify-center min-h-[300px]">
          <div className="w-16 h-16 rounded-2xl bg-zinc-800/50 flex items-center justify-center mb-3">
            <Package className="w-8 h-8 text-zinc-600" />
          </div>
          <h3 className="text-base font-semibold text-zinc-400 mb-1">No Products Yet</h3>
          <p className="text-sm text-zinc-500 text-center mb-3">
            Add products to see your bestsellers
          </p>
          <Button
            onClick={() => navigate('/admin/inventory')}
            size="sm"
            className="bg-violet-600 hover:bg-violet-500"
            data-testid="empty-top-products-btn"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add Product
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
};

// Empty Orders Chart
export const EmptyOrdersChart = ({ delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
  >
    <Card className="bg-zinc-900/50 border-zinc-800">
      <CardContent className="p-6 flex flex-col items-center justify-center min-h-[250px]">
        <div className="w-14 h-14 rounded-xl bg-zinc-800/50 flex items-center justify-center mb-3">
          <ShoppingCart className="w-7 h-7 text-zinc-600" />
        </div>
        <h3 className="text-base font-semibold text-zinc-400 mb-1">No Orders Yet</h3>
        <p className="text-sm text-zinc-500 text-center max-w-xs">
          Orders will appear here once customers start purchasing from your store
        </p>
      </CardContent>
    </Card>
  </motion.div>
);

// Empty Low Stock Alerts
export const EmptyLowStockAlerts = ({ delay = 0, hasProducts = false }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
  >
    <Card className="bg-zinc-900/50 border-zinc-800">
      <CardContent className="p-6 flex flex-col items-center justify-center min-h-[250px]">
        <div className="w-14 h-14 rounded-xl bg-teal-500/10 flex items-center justify-center mb-3">
          <Package className="w-7 h-7 text-teal-400" />
        </div>
        <h3 className="text-base font-semibold text-teal-400 mb-1">
          {hasProducts ? 'All Stock Levels Good!' : 'No Products Added'}
        </h3>
        <p className="text-sm text-zinc-500 text-center max-w-xs">
          {hasProducts 
            ? 'All your products have healthy stock levels. Great job!'
            : 'Add products to track stock levels and get low stock alerts'
          }
        </p>
      </CardContent>
    </Card>
  </motion.div>
);

export default EmptyStateCard;
