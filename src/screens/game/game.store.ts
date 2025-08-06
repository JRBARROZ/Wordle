import { create } from "zustand";

export type IGameStore = {
    animation: {
        rowNumber: number | null;
        type: "FLIP" | "VIBRATE" | null;
    },
    setRowToAnimate: (row: IGameStore["animation"]) => void;
    resetAnimation: () => void
}

export const gameStore = create<IGameStore>((set) => ({
    animation: {
        rowNumber: null,
        type: null
    },
    setRowToAnimate: (row) => set(() => ({
        animation: {
            rowNumber: row.rowNumber,
            type: row.type
        }
    })),
    resetAnimation: () =>
        set(() => ({
            animation: { rowNumber: null, type: null }
        }))
}))