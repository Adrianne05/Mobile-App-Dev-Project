import { createContext, useContext, useState, ReactNode } from "react";

type Selection = {
  selected: string[];
  note: string;
};

type OnboardingContextType = {
  answers: Record<string, Selection>
  saveSelection: (key: string, selection: Selection) => void;
}

const OnboardingContext = createContext<OnboardingContextType | undefined> (undefined);

export function OnboardingProvider({children}: {children: ReactNode}) {
  const [answers, setAnswer] = useState<Record<string, Selection>>({});

  const saveSelection = (key: string, selection: Selection) => {
    setAnswer((prev) => ({...prev, [key]: selection}));
  }
  return (
    <OnboardingContext.Provider value={{ answers, saveSelection }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (!context) throw new Error("useOnboarding must be used inside OnboardingProvider");
  return context;
}