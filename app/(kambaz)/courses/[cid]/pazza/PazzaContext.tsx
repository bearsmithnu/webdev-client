"use client";
import { createContext, useContext, useState, type ReactNode } from "react";

type PazzaContextVaue = {
  folders: any[],
  setFolders: (folders: any[]) => void;
  selectedFolder: string | null,
  setSelectedFolder: (folder: string | null) => void;
  instructors: any[];
  setInstructors: (instructors: any[]) => void;
  students: any[];
  setStudents: (students: any[]) => void;
};

const PazzaContext = createContext<PazzaContextVaue | null>(null);

export function PazzaProvider({ children }: { children: ReactNode }) {
  const [folders, setFolders] = useState<any[]>([]);
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [instructors, setInstructors] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);

  return (
    <PazzaContext.Provider value={{
      folders, setFolders,
      selectedFolder, setSelectedFolder,
      instructors, setInstructors,
      students, setStudents
    }}>
      {children}
    </PazzaContext.Provider>
  );
}

export function usePazzaContext() {
  const value = useContext(PazzaContext);
  if (!value) {
    throw new Error("useFolderContext must be used inside FolderProvider");
  }
  return value;
}
