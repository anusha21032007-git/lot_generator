"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Zap, RotateCcw, Play } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { showSuccess, showError } from "@/utils/toast";

const LotGenerator = () => {
  const [totalNumbers, setTotalNumbers] = useState<string>("");
  const [maxRange, setMaxRange] = useState<number | null>(null);
  const [currentNumber, setCurrentNumber] = useState<number | string>("?");
  const [isShuffling, setIsShuffling] = useState(false);
  const [history, setHistory] = useState<number[]>([]);
  
  const shuffleInterval = useRef<NodeJS.Timeout | null>(null);

  const handleSetRange = () => {
    const num = parseInt(totalNumbers);
    if (isNaN(num) || num <= 0) {
      showError("Please enter a valid positive number");
      return;
    }
    setMaxRange(num);
    setCurrentNumber("?");
    setHistory([]);
    showSuccess(`Range set to 1 - ${num}`);
  };

  const startShuffling = () => {
    if (!maxRange) {
      showError("Please set the total numbers first");
      return;
    }

    if (isShuffling) return;

    setIsShuffling(true);
    let count = 0;
    const duration = 20; // Number of cycles
    
    shuffleInterval.current = setInterval(() => {
      const randomNum = Math.floor(Math.random() * maxRange) + 1;
      setCurrentNumber(randomNum);
      count++;

      if (count >= duration) {
        if (shuffleInterval.current) clearInterval(shuffleInterval.current);
        const finalNum = Math.floor(Math.random() * maxRange) + 1;
        setCurrentNumber(finalNum);
        setHistory(prev => [finalNum, ...prev].slice(0, 10));
        setIsShuffling(false);
      }
    }, 50);
  };

  const handleReset = () => {
    setTotalNumbers("");
    setMaxRange(null);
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
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto">
      <Card className="w-full bg-[#1A1F2C] border-[#2D3748] p-8 shadow-2xl rounded-xl">
        <div className="flex flex-col items-center gap-2 mb-8">
          <div className="flex items-center gap-2 text-[#00F2FF]">
            <Zap className="w-8 h-8 fill-current" />
            <h1 className="text-3xl font-bold tracking-tight text-white">Hack-a-Lot</h1>
          </div>
          <p className="text-gray-400 text-sm">Enter the total number of tasks to start shuffling.</p>
        </div>

        <div className="flex gap-2 mb-8">
          <Input
            type="number"
            placeholder="Total Numbers to Shuffle"
            value={totalNumbers}
            onChange={(e) => setTotalNumbers(e.target.value)}
            className="bg-[#121620] border-[#2D3748] text-white placeholder:text-gray-600 focus-visible:ring-[#00F2FF]"
          />
          <Button 
            onClick={handleSetRange}
            className="bg-[#00F2FF] hover:bg-[#00D8E6] text-[#1A1F2C] font-bold px-6"
          >
            Set
          </Button>
        </div>

        <div className="relative flex items-center justify-center w-full aspect-square max-w-[240px] mx-auto mb-8 bg-[#242C3D] rounded-2xl border-2 border-[#2D3748] shadow-inner">
          <span className={`text-8xl font-bold ${currentNumber === '?' ? 'text-[#00F2FF]' : 'text-white'} transition-all duration-75`}>
            {currentNumber}
          </span>
        </div>

        <div className="flex gap-4">
          <Button
            onClick={startShuffling}
            disabled={isShuffling || !maxRange}
            className="flex-1 bg-[#00F2FF] hover:bg-[#00D8E6] text-[#1A1F2C] font-bold py-6 text-lg rounded-lg disabled:opacity-50"
          >
            <Play className="w-5 h-5 mr-2 fill-current" />
            {isShuffling ? "Shuffling..." : "Start shuffling"}
          </Button>
          <Button
            onClick={handleReset}
            variant="outline"
            className="bg-[#242C3D] border-[#2D3748] text-gray-300 hover:bg-[#2D3748] hover:text-white py-6 px-6 rounded-lg"
          >
            <RotateCcw className="w-5 h-5" />
          </Button>
        </div>
      </Card>

      {history.length > 0 && (
        <div className="mt-8 w-full">
          <h3 className="text-gray-500 text-xs uppercase tracking-widest mb-4 text-center">Recent Results</h3>
          <div className="flex flex-wrap justify-center gap-2">
            {history.map((num, i) => (
              <div key={i} className="w-10 h-10 flex items-center justify-center bg-[#1A1F2C] border border-[#2D3748] rounded-full text-[#00F2FF] text-sm font-medium">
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