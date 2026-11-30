/**
 * useManage(): the current screen's props from anywhere inside it, for
 * components deeper than the screen's root.
 */
import { createContext, useContext } from "react";
import type { ManageScreenProps } from "./types";

export const ManageContext = createContext<ManageScreenProps | null>(null);

/** What the dashboard tells the current page: its screen, the person, the pages they may open, the parts switched off, where it renders. */
export function useManage(): ManageScreenProps {
    const value = useContext(ManageContext);
    if (!value) throw new Error("useManage() is only available inside a staff panel screen.");
    return value;
}

