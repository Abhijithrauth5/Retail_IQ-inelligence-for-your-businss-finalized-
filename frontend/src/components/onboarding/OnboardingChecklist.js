import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import {
  CheckCircle2,
  Circle,
  Package,
  Store,
  ShoppingCart,
  TrendingUp,
  ChevronRight,
  X,
  Sparkles,
  ArrowRight,
  Rocket
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const API_URL = process.env.REACT_APP_BACKEND_URL;

const OnboardingChecklist = ({ onDismiss, stats }) => {
  const navigate = useNavigate();
  const [showTour, setShowTour] = useState(false);
  const [currentTourStep, setCurrentTourStep] = useState(0);
  const [isMinimized, setIsMinimized] = useState(false);

  // Determine checklist completion based on actual stats
  const checklistItems = [
    {
      id: 'profile',
      title: 'Complete your profile',
      description: 'Add your store details and contact info',
      completed: true, // Assumed completed after login
      path: '/admin/settings',
      icon: Store
    },
    {
      id: 'product',
      title: 'Add your first product',
      description: 'Start building your inventory',
      completed: (stats?.total_products || 0) > 0,
      path: '/admin/inventory',
      icon: Package
    },
    {
      id: 'store',
      title: 'Set up your store',
      description: 'Configure store settings and appearance',
      completed: (stats?.total_products || 0) >= 3,
      path: '/admin/settings',
      icon: Store
    },
    {
      id: 'sale',
      title: 'Make your first sale',
      description: 'Complete your first customer order',
      completed: (stats?.total_revenue || 0) > 0,
      path: '/admin/sales',
      icon: ShoppingCart
    }
  ];

  const completedCount = checklistItems.filter(item => item.completed).length;
  const progress = (completedCount / checklistItems.length) * 100;
  const isComplete = completedCount === checklistItems.length;

  // Tour steps for guided walkthrough
  const tourSteps = [
    {
      title: 'Welcome to RetailIQ!',
      description: 'Let\'s take a quick tour of your new dashboard. This is where you\'ll manage your entire retail business.',
      target: null,
      icon: Rocket
    },
    {
      title: 'Add Products',
      description: 'Start by adding your products to the inventory. Click "Inventory" in the sidebar to get started.',
      target: 'inventory',
      icon: Package
    },
    {
      title: 'Track Your Sales',
      description: 'Once you have products, track all your orders and sales from the Sales page.',
      target: 'sales',
      icon: ShoppingCart
    },
    {
      title: 'View Analytics',
      description: 'Get AI-powered insights about your business performance on the Analytics page.',
      target: 'analytics',
      icon: TrendingUp
    },
    {
      title: 'You\'re all set!',
      description: 'Start adding products and watch your business grow. We\'re here to help!',
      target: null,
      icon: Sparkles
    }
  ];

  const handleStartTour = () => {
    setShowTour(true);
    setCurrentTourStep(0);
  };

  const handleNextTourStep = () => {
    if (currentTourStep < tourSteps.length - 1) {
      setCurrentTourStep(prev => prev + 1);
    } else {
      setShowTour(false);
      // Mark tour as completed in localStorage
      localStorage.setItem('retailiq_tour_completed', 'true');
    }
  };

  const handleSkipTour = () => {
    setShowTour(false);
    localStorage.setItem('retailiq_tour_completed', 'true');
  };

  // Check if tour was already completed
  useEffect(() => {
    const tourCompleted = localStorage.getItem('retailiq_tour_completed');
    if (!tourCompleted && stats && (stats.total_products === 0 || stats.total_revenue === 0)) {
      // Auto-show tour for new users after a short delay
      const timer = setTimeout(() => {
        setShowTour(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [stats]);

  if (isComplete) {
    return null; // Hide checklist when all tasks are done
  }

  return (
    <>
      {/* Main Checklist Card */}
      <AnimatePresence>
        {!isMinimized && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-6"
          >
            <Card className="bg-gradient-to-br from-violet-600/20 via-zinc-900/50 to-zinc-900/50 border-violet-500/30 overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center">
                      <Rocket className="w-5 h-5 text-violet-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg font-semibold">Get Started with RetailIQ</CardTitle>
                      <p className="text-sm text-zinc-400 mt-0.5">Complete these steps to set up your store</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-violet-400 hover:text-violet-300 hover:bg-violet-500/10"
                      onClick={handleStartTour}
                    >
                      <Sparkles className="w-4 h-4 mr-1" />
                      Take Tour
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-zinc-500 hover:text-zinc-300"
                      onClick={() => setIsMinimized(true)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-zinc-400">Progress</span>
                    <span className="text-violet-400 font-medium">{completedCount}/{checklistItems.length} completed</span>
                  </div>
                  <Progress value={progress} className="h-2 bg-zinc-800" />
                </div>

                {/* Checklist Items */}
                <div className="space-y-3">
                  {checklistItems.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`flex items-center justify-between p-3 rounded-lg transition-all ${
                          item.completed
                            ? 'bg-teal-500/10 border border-teal-500/20'
                            : 'bg-zinc-800/50 border border-zinc-700/50 hover:border-violet-500/30 cursor-pointer'
                        }`}
                        onClick={() => !item.completed && navigate(item.path)}
                        data-testid={`checklist-item-${item.id}`}
                      >
                        <div className="flex items-center gap-3">
                          {item.completed ? (
                            <CheckCircle2 className="w-5 h-5 text-teal-400" />
                          ) : (
                            <Circle className="w-5 h-5 text-zinc-500" />
                          )}
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            item.completed ? 'bg-teal-500/20' : 'bg-zinc-700/50'
                          }`}>
                            <Icon className={`w-4 h-4 ${item.completed ? 'text-teal-400' : 'text-zinc-400'}`} />
                          </div>
                          <div>
                            <p className={`font-medium text-sm ${item.completed ? 'text-teal-300 line-through' : 'text-zinc-200'}`}>
                              {item.title}
                            </p>
                            <p className="text-xs text-zinc-500">{item.description}</p>
                          </div>
                        </div>
                        {!item.completed && (
                          <ChevronRight className="w-4 h-4 text-zinc-500" />
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimized Button */}
      <AnimatePresence>
        {isMinimized && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed bottom-24 right-6 z-40"
          >
            <Button
              onClick={() => setIsMinimized(false)}
              className="bg-violet-600 hover:bg-violet-500 text-white rounded-full px-4 py-2 shadow-lg shadow-violet-500/20"
              data-testid="show-checklist-btn"
            >
              <Rocket className="w-4 h-4 mr-2" />
              Setup Progress ({completedCount}/{checklistItems.length})
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Guided Tour Modal */}
      <AnimatePresence>
        {showTour && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={handleSkipTour}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 max-w-md w-full shadow-2xl"
              onClick={e => e.stopPropagation()}
              data-testid="tour-modal"
            >
              {/* Tour Step Indicator */}
              <div className="flex justify-center gap-1.5 mb-6">
                {tourSteps.map((_, index) => (
                  <div
                    key={index}
                    className={`h-1.5 rounded-full transition-all ${
                      index === currentTourStep
                        ? 'w-6 bg-violet-500'
                        : index < currentTourStep
                        ? 'w-1.5 bg-violet-500/50'
                        : 'w-1.5 bg-zinc-700'
                    }`}
                  />
                ))}
              </div>

              {/* Tour Content */}
              <div className="text-center">
                {(() => {
                  const Icon = tourSteps[currentTourStep].icon;
                  return (
                    <div className="w-16 h-16 rounded-2xl bg-violet-500/20 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-violet-400" />
                    </div>
                  );
                })()}
                <h3 className="text-xl font-bold text-white mb-2">
                  {tourSteps[currentTourStep].title}
                </h3>
                <p className="text-zinc-400 mb-6">
                  {tourSteps[currentTourStep].description}
                </p>
              </div>

              {/* Tour Actions */}
              <div className="flex gap-3">
                <Button
                  variant="ghost"
                  className="flex-1 text-zinc-400 hover:text-white"
                  onClick={handleSkipTour}
                  data-testid="skip-tour-btn"
                >
                  Skip
                </Button>
                <Button
                  className="flex-1 bg-violet-600 hover:bg-violet-500 text-white"
                  onClick={handleNextTourStep}
                  data-testid="next-tour-btn"
                >
                  {currentTourStep === tourSteps.length - 1 ? (
                    <>Get Started</>
                  ) : (
                    <>
                      Next
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default OnboardingChecklist;
