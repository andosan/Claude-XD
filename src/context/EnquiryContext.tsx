"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Product } from "@/lib/supabase";

interface EnquiryContextType {
  enquiryList: Product[];
  addToEnquiry: (product: Product) => void;
  removeFromEnquiry: (productId: string) => void;
  clearEnquiry: () => void;
  isInEnquiry: (productId: string) => boolean;
}

const EnquiryContext = createContext<EnquiryContextType | undefined>(undefined);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [enquiryList, setEnquiryList] = useState<Product[]>([]);

  const addToEnquiry = (product: Product) => {
    setEnquiryList((prev) => {
      if (prev.some((p) => p.id === product.id)) {
        return prev;
      }
      return [...prev, product];
    });
  };

  const removeFromEnquiry = (productId: string) => {
    setEnquiryList((prev) => prev.filter((p) => p.id !== productId));
  };

  const clearEnquiry = () => {
    setEnquiryList([]);
  };

  const isInEnquiry = (productId: string) => {
    return enquiryList.some((p) => p.id === productId);
  };

  return (
    <EnquiryContext.Provider
      value={{
        enquiryList,
        addToEnquiry,
        removeFromEnquiry,
        clearEnquiry,
        isInEnquiry,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const context = useContext(EnquiryContext);
  if (context === undefined) {
    throw new Error("useEnquiry must be used within an EnquiryProvider");
  }
  return context;
}
