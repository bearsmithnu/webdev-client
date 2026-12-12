"use client";
import { createContext, useContext, type ReactNode } from "react";

type PazzaContextVaue = {
  posts: any[],
  setPosts: (posts: any[]) => void;
  folders: any[],
  setFolders: (folders: any[]) => void;
  selectedFolder: string | null,
  setSelectedFolder: (folder: string | null) => void;
  enrolled: any[];
  setEnrolled: (enrolled: any[]) => void;
  instructorView: boolean;
  setInstructorView: (is: boolean) => void;
  setContext: () => Promise<void>;
};

const PazzaContext = createContext<PazzaContextVaue | null>(null);

export function PazzaProvider({ context, children }: { context: any; children: ReactNode }) {

  return (
    <PazzaContext.Provider value={context}>
      {children}
    </PazzaContext.Provider>
  );
}

export function usePazzaContext() {
  const value = useContext(PazzaContext);
  if (!value) {
    throw new Error("usePazzaContext must be used inside PazzaProvider");
  }
  return value;
}
