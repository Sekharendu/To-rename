import { useState } from "react";
import TopBar from "./components/TopBar";
import Sidebar from "./components/Sidebar";
import Editor from "./components/Editor";

export default function App() {
  const [selectedNoteId, setSelectedNoteId] = useState("2-1");

  return (
    <div className="flex flex-col h-screen w-screen bg-dark-bg">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          selectedNoteId={selectedNoteId}
          onSelectNote={setSelectedNoteId}
        />
        <Editor />
      </div>
    </div>
  );
}
