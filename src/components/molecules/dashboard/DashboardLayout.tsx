import {
  Puzzle,
  FileSearch,
  FileCode,
  CalculatorIcon,
  Bot,
  Atom,
} from "lucide-react";
import Sidebar from "../sidebar/SIdeBar";

const items = [
  { label: "Extensions Manager", href: "/", icon: <Puzzle className="w-6 h-6" /> },
  { label: "Text Analyzer", href: "/text-analyzer", icon: <FileSearch className="w-6 h-6" /> },
  { label: "Markdown Editor", href: "/markdown-editor", icon: <FileCode className="w-6 h-6" /> },
  { label: "Calculator", href: "/calculator", icon: <CalculatorIcon className="w-6 h-6" /> },
  { label: "ChatBot", href: "/chat-bot", icon: <Bot className="w-6 h-6" /> },
  { label: "useContextHookDemo", href: "/useContextHookDemo", icon: <Atom className="w-6 h-6" /> },
];

export default function DashboardLayout() {
  return (
    <div className="flex h-screen w-screen bg-gray-900 text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="">
        <Sidebar items={items} />
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4">
        

      </main>
    </div>
  );
}
