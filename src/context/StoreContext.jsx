import React, { createContext, useContext } from "react";
import { useCoffeeData } from "../hooks/useCoffeeData";

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const store = useCoffeeData();

  return (
    <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used inside a StoreProvider");
  }
  return context;
}
