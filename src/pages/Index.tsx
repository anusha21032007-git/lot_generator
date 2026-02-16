"use client";

import React from 'react';
import LotGenerator from '@/components/LotGenerator';

const Index = () => {
  return (
    <div className="h-screen bg-[#0F1219] text-white flex flex-col items-center justify-center p-4 overflow-hidden">
      <div className="w-full max-w-2xl">
        <LotGenerator />
      </div>
    </div>
  );
};

export default Index;