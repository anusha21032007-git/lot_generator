"use client";

import React from 'react';
import LotGenerator from '@/components/LotGenerator';

const Index = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#0F1219] text-white flex flex-col items-center justify-between p-4 md:p-8 font-sans">
      <div className="flex-1 flex items-center justify-center w-full py-12">
        <LotGenerator />
      </div>
      
      <footer className="w-full py-8 text-center">
        <p className="text-gray-600 text-xs font-bold tracking-widest uppercase">
          © {currentYear} Anusha N. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Index;