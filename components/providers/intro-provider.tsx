"use client";

import { createContext, useContext, useEffect, useState } from "react";

const IntroContext = createContext({
  done: false,
  finish: () => {},
});

export const useIntro = () => useContext(IntroContext);

export default function IntroProvider({ children }: { children: React.ReactNode }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    window.scrollTo(0, 0);
    return () => {
      html.style.overflow = prev;
    };
  }, [done]);

  return (
    <IntroContext.Provider value={{ done, finish: () => setDone(true) }}>
      {children}
    </IntroContext.Provider>
  );
}