"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Zap, RotateCcw, Play } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { showSuccess, showError } from "@/utils/toast";

const LotGenerator = () => {
  const [totalNumbers, setTotalNumbers] = useState<string>("");
  const [excludedInput, setExcludedInput] = useState<string>("");
  const [maxRange, setMaxRange] = useState<number | null>(null);
  const [excludedList, setExcludedList] = useState<number[]>([]);
  const [currentNumber, setCurrentNumber] = useState<number | string>("?");
  const [isShuffling, setIsShuffling] = useState(false);
  const [history, setHistory] = useState<number[]>([]);
  
  const shuffleInterval = useRef<NodeJS.Timeout | null>(null);

  const handleSetRange = () => {
    const num = parseInt(totalNumbers);
    if (isNaN(num) || num <= 0) {
      showError("Please enter a valid positive number for total tasks");
      return;
    }

    // Parse excluded numbers
    const excluded = excludedInput
      .split(',')
      .map(s => parseInt(s.trim()))
      .filter(n => !isNaN(n));

    // Check if all numbers are excluded
    if (excluded.length >= num) {
      showError("You cannot exclude all available numbers");
      return;
    }

    setMaxRange(num);
    setExcludedList(excluded);
    setCurrentNumber("?");
    setHistory([]);
    showSuccess(`Ready to shuffle 1 - ${num} (Excluding: ${excluded.join(', ') || 'None'})`);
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

    setIsShuffling(true);
    let count = 0;
    const duration = 25; // Number of cycles for animation
    
    shuffleInterval.current = setInterval(() => {
      // During animation, we just show random numbers from the range for effect
      const randomNum = Math.floor(Math.random() * maxRange) + 1;
      setCurrentNumber(randomNum);
      count++;

      if (count >= duration) {
        if (shuffleInterval.current) clearInterval(shuffleInterval.current);
        
        // Pick the actual final number using the logic (excluding numbers)
        const finalNum = getRandomNumber(maxRange, excludedList);
        
        if (finalNum === 0) {
          showError("No numbers available to pick");
          setCurrentNumber("?");
        } else {
          setCurrentNumber(finalNum);
          // Add to history in order of generation (newest first)
          setHistory(prev => [finalNum, ...prev].slice(0, 12));
        }
        setIsShuffling(false);
      }
    }, 40);
  };

  const handleReset = () => {
    setTotalNumbers("");
    setExcludedInput("");
    setMaxRange(null);
    setExcludedList([]);
    setCurrentNumber("?");
    setHistory([]);
    if (shuffleInterval.current) clearInterval(shuffleInterval.current);
    setIsShuffling(false);
  };

  useEffect(() => {
    return () => {
      if (shuffleInterval.current) clearInterval(shuffleInterval.current);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto px-4">
      <Card className="w-full bg-[#1A1F2C] border-[#2D3748] p-6 md:p-8 shadow-2xl rounded-2xl">
        <div className="flex flex-col items-center gap-2 mb-8">
          <div className="flex items-center gap-3 text-[#00F2FF]">
            <Zap className="w-10 h-10 fill-current" />
            <h1 className="text-4xl font-black tracking-tighter text-white italic">HACK-A-LOT</h1>
          </div>
          <p className="text-gray-400 text-sm font-medium">Enter the total number of tasks to start shuffling.</p>
        </div>

        <div className="space-y-4 mb-8">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Total Numbers</label>
            <Input
              type="number"
              placeholder="e.g. 50"
              value={totalNumbers}
              onChange={(e) => setTotalNumbers(e.target.value)}
              className="bg-[#121620] border-[#2D3748] text-white h-12 placeholder:text-gray-700 focus-visible:ring-[#00F2FF] rounded-xl"
            />
          </div>
          
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Excluded Numbers (comma separated)</label>
            <Input
              type="text"
              placeholder="e.g. 5, 12, 24"
              value={excludedInput}
              onChange={(e) => setExcludedInput(e.target.value)}
              className="bg-[#121620] border-[#2D3748] text-white h-12 placeholder:text-gray-700 focus-visible:ring-[#00F2FF] rounded-xl"
            />
          </div>

          <Button 
            onClick={handleSetRange}
            className="w-full bg-[#00F2FF] hover:bg-[#00D8E6] text-[#1A1F2C] font-black h-12 rounded-xl transition-all active:scale-[0.98]"
          >
            SET CONFIGURATION
          </Button>
        </div>

        <div className="relative flex items-center justify-center w-full aspect-square max-w-[220px] mx-auto mb-8 bg-[#242C3D] rounded-3xl border-4 border-[#2D3748] shadow-[inset_0_0_20px_rgba(0,0,0,0.4)]">
          <span className={`text-8xl font-black ${currentNumber === '?' ? 'text-[#00F2FF]/30' : 'text-white'} transition-all duration-75`}>
            {currentNumber}
          </span>
          {isShuffling && (
            <div className="absolute inset-0 rounded-3xl border-4 border-[#00F2FF] animate-pulse opacity-50" />
          )}
        </div>

        <div className="flex gap-3">
          <Button
            onClick={startShuffling}
            disabled={isShuffling || !maxRange}
            className="flex-1 bg-[#00F2FF] hover:bg-[#00D8E6] text-[#1A1F2C] font-black h-14 text-lg rounded-xl disabled:opacity-30 transition-all active:scale-[0.98]"
          >
            <Play className="w-5 h-5 mr-2 fill-current" />
            {isShuffling ? "SHUFFLING..." : "START SHUFFLE"}
          </Button>
          <Button
            onClick={handleReset}
            variant="outline"
            className="bg-[#242C3D] border-[#2D3748] text-gray-300 hover:bg-[#2D3748] hover:text-white h-14 px-6 rounded-xl transition-all"
          >
            <RotateCcw className="w-6 h-6" />
          </Button>
        </div>
      </Card>

      {history.length > 0 && (
        <div className="mt-10 w-full">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#2D3748]" />
            <h3 className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em]">Recent Results</h3>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#2D3748]" />
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {history.map((num, i) => (
              <div 
                key={i} 
                className="w-12 h-12 flex items-center justify-center bg-[#1A1F2C] border-2 border-[#2D3748] rounded-2xl text-[#00F2FF] text-lg font-black shadow-lg animate-in fade-in zoom-in duration-300"
              >
                {num}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LotGenerator;