import {createContext, useContext, useState} from "react";

//what every exercise needs to have
type Exercise = {
    id: number;
    name: string;
    category: string;
    equipment: string;
    description: string;
};

type SavedContextType = {
    saved: Exercise[];
    save: (exercise: Exercise) => void;
};

const SavedContext = createContext<SavedContextType | undefined>(undefined);

export function SavedProvider({children}: {children: React.ReactNode}) {
    const [saved, setSaved] = useState<Exercise[]>([]);

    const save = (exercise: Exercise) => {
        const found = saved.find((e) => e.id === exercise.id);
        if (found) {
            return;
        }
        setSaved([...saved, exercise]);
    };

    return (
        <SavedContext.Provider value = {{saved, save}}>
            {children}
        </SavedContext.Provider>
    );
}

export function useSaved() {
    const data = useContext(SavedContext);

    if (data === undefined) {
        throw new Error("useSaved must be used inside SavedProvider");
    }
    return data;
}