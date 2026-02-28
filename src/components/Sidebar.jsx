import { useState } from "react";
import {
  FileText,
  Star,
  Plus,
  FolderOutput,
  ChevronRight,
  ChevronDown,
  Notebook,
} from "lucide-react";

const notesData = [
  {
    id: "1",
    name: "Personal Retreats",
    type: "folder",
    expanded: false,
    children: [],
  },
  {
    id: "2",
    name: "Atomic Habits",
    type: "folder",
    expanded: true,
    children: [
      { id: "2-1", name: "Atomic Habits", type: "note" },
    ],
  },
];

export default function Sidebar({ selectedNoteId, onSelectNote }) {
  const [folders, setFolders] = useState(notesData);

  function toggleFolder(folderId) {
    setFolders((prev) =>
      prev.map((f) =>
        f.id === folderId ? { ...f, expanded: !f.expanded } : f
      )
    );
  }

  return (
    <aside className="flex flex-col w-[240px] bg-dark-sidebar border-r border-dark-border shrink-0 h-full">
      {/* Toolbar icons */}
      <div className="flex items-center gap-1 px-3 py-2 border-b border-dark-border">
        <button className="p-1.5 rounded hover:bg-dark-hover text-dark-text-muted hover:text-dark-text transition-colors">
          <FileText size={16} />
        </button>
        <button className="p-1.5 rounded hover:bg-dark-hover text-dark-text-muted hover:text-dark-text transition-colors">
          <Star size={16} />
        </button>
        <button className="p-1.5 rounded hover:bg-dark-hover text-dark-text-muted hover:text-dark-text transition-colors">
          <Plus size={16} />
        </button>
        <button className="p-1.5 rounded hover:bg-dark-hover text-dark-text-muted hover:text-dark-text transition-colors">
          <FolderOutput size={16} />
        </button>
      </div>

      {/* Folder tree */}
      <nav className="flex-1 overflow-y-auto py-1">
        {folders.map((folder) => (
          <div key={folder.id}>
            {/* Folder row */}
            <button
              onClick={() => toggleFolder(folder.id)}
              className="flex items-center gap-1.5 w-full px-3 py-1.5 text-sm text-dark-text hover:bg-dark-hover transition-colors text-left"
            >
              {folder.expanded ? (
                <ChevronDown size={14} className="text-dark-text-muted shrink-0" />
              ) : (
                <ChevronRight size={14} className="text-dark-text-muted shrink-0" />
              )}
              <span className="truncate">{folder.name}</span>
            </button>

            {/* Children */}
            {folder.expanded &&
              folder.children.map((child) => (
                <button
                  key={child.id}
                  onClick={() => onSelectNote(child.id)}
                  className={`flex items-center gap-2 w-full pl-8 pr-3 py-1.5 text-sm transition-colors text-left ${
                    selectedNoteId === child.id
                      ? "bg-dark-selected text-white"
                      : "text-dark-text hover:bg-dark-hover"
                  }`}
                >
                  <Notebook size={14} className="shrink-0" />
                  <span className="truncate">{child.name}</span>
                </button>
              ))}
          </div>
        ))}
      </nav>
    </aside>
  );
}
