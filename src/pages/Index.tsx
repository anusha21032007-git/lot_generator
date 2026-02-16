"use client";

import React from 'react';
import LotGenerator from '@/components/LotGenerator';
import { MadeWithDyad } from "@/components/made-with-dyad";

const Index = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#0F1219] text-white flex flex-col items-center justify-between p-4 md:p-8">
      <div className="flex-1 flex items-center justify-center w-full">
        <LotGenerator />
      </div>
      
      <footer className="mt-12 text-center space-y-4">
        <p className="text-gray-500 text-sm">
          © {currentYear} Anusha N. All rights reserved.
        </p>
        <MadeWithDyad />
      </footer>
    </div>
  );
};

export default Index;