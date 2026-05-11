'use client';
import React, { createContext, useContext, useState } from 'react';

interface UIState {
  cartOpen: boolean;
  searchOpen: boolean;
  setCartOpen: (v: boolean) => void;
  setSearchOpen: (v: boolean) => void;
}

const UIContext = createContext<UIState>({
  cartOpen: false, searchOpen: false,
  setCartOpen: () => {}, setSearchOpen: () => {},
});

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  return (
    <UIContext.Provider value={{ cartOpen, setCartOpen, searchOpen, setSearchOpen }}>
      {children}
    </UIContext.Provider>
  );
}

export const useUI = () => useContext(UIContext);
