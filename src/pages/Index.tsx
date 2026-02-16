"use client";

import React from 'react';
import LotGenerator from '@/components/LotGenerator';

const Index = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="h-screen bg-[#0F1219] text-white flex flex-col items-center justify-center p-4 overflow-hidden">
      <div className="w-full max-w-2xl">
        <LotGenerator />
      </div>
      
      <footer className="absolute bottom-8 w-full text-center">
        <p className="text-gray-600 text-sm">
          © {currentYear} Anusha N. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Index;