"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Zap, X } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { showSuccess, showError } from "@/utils/toast";

const LotGenerator = () => {
  const [totalNumbers, setTotalNumbers] = useState<string>("");
  const [maxRange, setMaxRange] = useState<number | null>(null);
  const [excludedList, setExcludedList] = useState<number[]>([]);
  const [currentNumber, setCurrentNumber] = useState<number | string>("?");
  const [isShuffling, setIsShuffling] = useState(false);
  
  const shuffleInterval = useRef<NodeJS.Timeout | null>(null);
  const currentYear = new Date().getFullYear();

  const handleSetRange = () => {
    const num = parseInt(totalNumbers);
    if (isNaN(num) || num <= 0) {
      showError("Please enter a valid number");
      return;
    }
    setMaxRange(num);
    setExcludedList([]);
    setCurrentNumber("?");
    showSuccess(`Range set to 1 - ${num}`);
  };

  const getRandomNumber = (max: number, excluded: number[]): number => {
    const available: number[] = [];
    for (let i = 1; i <= max; i++) {
      if (!excluded.includes(i)) {
        available.push(i);
      }
    }
    
    if (available.length === 0) return 0;
    return available[Math.floor(Math.random() * available.length)];
  };

  const startShuffling = () => {
    if (!maxRange) {
      showError("Please set the total numbers first");
      return;
    }

    if (isShuffling) return;

    const finalNum = getRandomNumber(maxRange, excludedList);
    if (finalNum === 0) {
      showError("All numbers have been excluded!");
      return;
    }

    setIsShuffling(true);
    let count = 0;
    const duration = 15;
    
    shuffleInterval.current = setInterval(() => {
      const randomNum = Math.floor(Math.random() * maxRange) + 1;
      setCurrentNumber(randomNum);
      count++;

      if (count >= duration) {
        if (shuffleInterval.current) clearInterval(shuffleInterval.current);
        
        setCurrentNumber(finalNum);
        setExcludedList(prev => [...prev, finalNum]);
        setIsShuffling(false);
      }
    }, 60);
  };

  const handleReset = () => {
    setTotalNumbers("");
    setMaxRange(null);
    setExcludedList([]);
    setCurrentNumber("?");
    if (shuffleInterval.current) clearInterval(shuffleInterval.current);
    setIsShuffling(false);
  };

  const removeExcluded = (num: number) => {
    setExcludedList(prev => prev.filter(n => n !== num));
  };

  useEffect(() => {
    return () => {
      if (shuffleInterval.current) clearInterval(shuffleInterval.current);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-lg mx-auto px-4">
      <Card className="w-full bg-[#1A1F2C] border-[#2D3748] p-8 shadow-2xl rounded-xl">
        <div className="flex flex-col items-center gap-2 mb-6">
          <div className="flex items-center gap-2 text-[#00F2FF]">
            <Zap className="w-8 h-8 fill-current" />
            <h1 className="text-3xl font-bold tracking-tight text-white">Hack-a-Lot</h1>
          </div>
          <p className="text-gray-400 text-sm">Enter the total number of tasks to start shuffling.</p>
        </div>

        <div className="flex gap-2 mb-8">
          <Input
            type="number"
            placeholder="Enter total numbers (e.g. 5)"
            value={totalNumbers}
            onChange={(e) => setTotalNumbers(e.target.value)}
            className="bg-[#242C3D] border-[#3D4A61] text-white h-11 placeholder:text-gray-400 focus-visible:ring-[#00F2FF] focus:border-[#00F2FF]"
          />
          <Button 
            onClick={handleSetRange}
            className="bg-[#00F2FF] hover:bg-[#00D8E6] text-[#1A1F2C] font-bold h-11 px-6"
          >
            Set
          </Button>
        </div>

        <div className="relative flex items-center justify-center w-full aspect-square max-w-[260px] mx-auto mb-8 bg-[#242C3D] rounded-xl border border-[#2D3748]">
          <span className="text-[120px] font-bold text-[#00F2FF]">
            {currentNumber}
          </span>
        </div>

        <div className="flex gap-3 justify-center mb-8">
          <Button
            onClick={startShuffling}
            disabled={isShuffling || !maxRange}
            className="bg-[#00F2FF] hover:bg-[#00D8E6] text-[#1A1F2C] font-bold h-11 px-8 rounded-md disabled:opacity-50"
          >
            Start shuffling
          </Button>
          <Button
            onClick={handleReset}
            variant="outline"
            className="bg-[#242C3D] border-[#2D3748] text-gray-300 hover:bg-[#2D3748] hover:text-white h-11 px-8 rounded-md"
          >
            Reset
          </Button>
        </div>

        <div className="space-y-3 mb-6">
          <h3 className="text-white font-bold text-sm">Excluded Numbers:</h3>
          <div className="flex flex-wrap gap-2">
            {excludedList.map((num) => (
              <div 
                key={num} 
                className="flex items-center gap-1.5 bg-[#242C3D] border border-[#00F2FF]/30 px-3 py-1 rounded-full text-[#00F2FF] text-sm font-bold"
              >
                {num}
                <button 
                  onClick={() => removeExcluded(num)}
                  className="hover:text-white transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            {excludedList.length === 0 && (
              <span className="text-gray-600 text-sm italic">None</span>
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-[#2D3748]/30 text-center">
          <p className="text-gray-600 text-xs">
            © {currentYear} Anusha N. All rights reserved.
          </p>
        </div>
      </Card>
    </div>
  );
};

export default LotGenerator;