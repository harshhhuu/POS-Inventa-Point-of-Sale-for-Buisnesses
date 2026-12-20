import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Calculator, Store, Users, ShoppingCart, ArrowRight } from 'lucide-react';

const PricingCalculator = () => {
  const [storeCount, setStoreCount] = useState(1);
  const [employeeCount, setEmployeeCount] = useState(5);
  const [transactionVolume, setTransactionVolume] = useState('medium');
  const [totalPrice, setTotalPrice] = useState(0);
  const [savings, setSavings] = useState(0);
  
  // Calculate price based on inputs
  useEffect(() => {
    // Base price per store
    const basePrice = 999;
    
    // Store multiplier (with volume discount)
    let storeMultiplier = storeCount;
    if (storeCount > 5) storeMultiplier = storeCount * 0.9; // 10% discount for >5 stores
    if (storeCount > 10) storeMultiplier = storeCount * 0.8; // 20% discount for >10 stores
    
    // Employee factor
    const employeeFactor = Math.min(1 + (employeeCount - 5) * 0.02, 1.5); // Max 50% increase
    
    // Transaction volume factor
    const volumeFactors = {
      low: 0.8,
      medium: 1.0,
      high: 1.2,
      enterprise: 1.5
    };
    
    // Calculate raw price
    const rawPrice = basePrice * storeMultiplier * employeeFactor * volumeFactors[transactionVolume];
    
    // Calculate savings (difference between raw calculation without discounts)
    const noDiscountPrice = basePrice * storeCount * employeeFactor * volumeFactors[transactionVolume];
    const calculatedSavings = noDiscountPrice - rawPrice;
    
    // Round to nearest 99
    const roundedPrice = Math.ceil(rawPrice / 100) * 100 - 1;
    
    setTotalPrice(roundedPrice);
    setSavings(Math.round(calculatedSavings));
  }, [storeCount, employeeCount, transactionVolume]);
  
  return (

    <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
       <div className="bg-card text-card-foreground border border-border rounded-2xl shadow-xl overflow-hidden">
      <div className="bg-primary/10 p-6 border-b border-border/60">
        <div className="flex items-center space-x-3 mb-2">
          <Calculator className="w-6 h-6 text-primary" />
          <h3 className="font-display text-xl font-bold text-foreground">Pricing Calculator</h3>
        </div>
        <p className="text-muted-foreground">Estimate your monthly subscription based on your business needs</p>
      </div>
      
      <div className="p-6 space-y-6">
        {/* Store Count Slider */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label htmlFor="calc-stores" className="text-sm font-medium text-foreground flex items-center">
              <Store className="w-4 h-4 mr-2 text-primary" /> Number of Stores
            </label>
            <span className="bg-primary/10 text-primary text-sm font-medium px-2.5 py-1 rounded font-mono-num">
              {storeCount} {storeCount === 1 ? 'store' : 'stores'}
            </span>
          </div>
          <input 
            id="calc-stores"
            type="range" 
            min="1" 
            max="20" 
            value={storeCount} 
            onChange={(e) => setStoreCount(parseInt(e.target.value))} 
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1 font-mono-num">
            <span>1</span>
            <span>5</span>
            <span>10</span>
            <span>15</span>
            <span>20+</span>
          </div>
        </div>
        
        {/* Employee Count Slider */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label htmlFor="calc-employees" className="text-sm font-medium text-foreground flex items-center">
              <Users className="w-4 h-4 mr-2 text-primary" /> Number of Employees
            </label>
            <span className="bg-primary/10 text-primary text-sm font-medium px-2.5 py-1 rounded font-mono-num">
              {employeeCount} {employeeCount === 1 ? 'employee' : 'employees'}
            </span>
          </div>
          <input 
            id="calc-employees"
            type="range" 
            min="1" 
            max="50" 
            value={employeeCount} 
            onChange={(e) => setEmployeeCount(parseInt(e.target.value))} 
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1 font-mono-num">
            <span>1</span>
            <span>10</span>
            <span>25</span>
            <span>40</span>
            <span>50+</span>
          </div>
        </div>
        
        {/* Transaction Volume */}
        <div>
          <span className="text-sm font-medium text-foreground flex items-center mb-2">
            <ShoppingCart className="w-4 h-4 mr-2 text-primary" /> Transaction Volume
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { value: 'low', label: 'Low' },
              { value: 'medium', label: 'Medium' },
              { value: 'high', label: 'High' },
              { value: 'enterprise', label: 'Enterprise' }
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                className={`py-2 px-3 rounded-lg text-sm font-medium border transition-colors ${
                  transactionVolume === option.value
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-muted/50 text-foreground border-border hover:bg-muted'
                }`}
                onClick={() => setTransactionVolume(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
        
        {/* Price Display */}
        <div className="bg-muted/40 border border-border rounded-xl p-6 mt-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-foreground font-medium">Estimated Monthly Price:</span>
            <div className="text-right">
              <div className="font-mono-num text-3xl font-bold text-primary">₹{totalPrice.toLocaleString()}</div>
              {savings > 0 && (
                <div className="text-sm text-emerald-600 dark:text-emerald-400">You save ₹{savings.toLocaleString()}</div>
              )}
            </div>
          </div>
          
          <div className="text-sm text-muted-foreground mb-6">
            Price includes all features, unlimited transactions, and 24/7 support.
            Annual billing available with 2 months free.
          </div>
          
          <Button asChild className="w-full group">
            <a href="#contact">
              Get Custom Quote
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </div>
    </div>
    </div>
   
  );
};

export default PricingCalculator;