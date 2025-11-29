import { createContext, useEffect, useState } from "react";
import app_const, { APP_CONST } from "../constants/app_const";

export const LayoutContext = createContext();

export default function LayoutContextProvider({ children }) {
    const [sidebarIndex, setSidebarIndex] = useState(() => {
      // load from localStorage on first render
      const saved = localStorage.getItem(APP_CONST.SIDEBAR_PREFIX);
      return saved ? parseInt(saved, 10) : 0;
    });
  
    useEffect(() => {
      localStorage.setItem(APP_CONST.SIDEBAR_PREFIX, sidebarIndex);
    }, [sidebarIndex]);
  
    return (
      <LayoutContext.Provider value={{ sidebarIndex, setSidebarIndex }}>
        {children}
      </LayoutContext.Provider>
    );
  }
  