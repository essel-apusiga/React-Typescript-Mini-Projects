import React from "react";
import { Route, Routes } from "react-router-dom";
import ExtensionsApp from "./components/molecules/extensions-app/ExtensionsApp";
import Sidebar from "./components/molecules/sidebar/SIdeBar";
import TextAnalyzer from "./components/molecules/text-analyzer/TextAnalyzer";
import MarkdownWithPlugins from "./components/molecules/markdown/MarkdownEditor";
import Calculator from "./components/molecules/calculator/Calculator";
import ChatBot from "./components/molecules/chat bot/ChatBot";
import {
  FileCode,
  FileSearch,
  Puzzle,
  CalculatorIcon,
  Bot,
  Atom,
  ArrowLeft,
  Globe
} from "lucide-react";
import Demo from "./components/molecules/context-hook/Demo";
import Countries from "./components/molecules/countries/Countries";

const items = [
  {
    label: "Extensions Manager",
    href: "/",
    icon: <Puzzle className="w-6 h-6" />
  },
  {
    label: "Text Analyzer",
    href: "/text-analyzer",
    icon: <FileSearch className="w-6 h-6" />
  },
  {
    label: "Markdown Editor",
    href: "/markdown-editor",
    icon: <FileCode className="w-6 h-6" />
  },
  {
    label: "Calculator",
    href: "/calculator",
    icon: <CalculatorIcon className="w-6 h-6" />
  },
  { label: "ChatBot", href: "/chat-bot", icon: <Bot className="w-6 h-6" /> },
  {
    label: "useContextHookDemo",
    href: "/useContextHookDemo",
    icon: <Atom className="w-6 h-6" />
  }
  ,{
    label: "Countries",
    href: "/countries",
    icon: <Globe className="w-6 h-6" />
  }
];

const App: React.FC = () => {
  return (
    <div className="bg-gray-900 text-white w-screen h-screen flex overflow-hidden">
      <Sidebar items={items}>
        {/* Sidebar Content */}
      </Sidebar>

      {/* Main Content Area - Scrollable */}
      <div className="flex-1 h-full overflow-y-auto">
        <Routes>
          <Route path="/" element={<ExtensionsApp />} />
          <Route path="/text-analyzer" element={<TextAnalyzer />} />
          <Route path="/markdown-editor" element={<MarkdownWithPlugins />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/chat-bot" element={<ChatBot />} />
          <Route path="/useContextHookDemo/:id" element={<Demo />} />
          <Route path="/useContextHookDemo/*" element={<Demo />} />
          <Route path="/countries" element={<Countries />} />
          <Route
            path="*"
            element={
              <div className="text-2xl wi-full min-h-screen mx-auto flex items-center justify-center">
                <button onClick={() => window.history.back()} className="bg-white text-black py-2 px-4 cursor-pointer active:bg-amber-400 rounded flex justify-between items-center focus:ring-2 focus:ring-offset-2 focus:ring-amber-800">
                  {" "}<ArrowLeft className="w-6 h-6" /> Go back
                </button>
              </div>
            }
          />
          {/* Add other routes as needed */}
        </Routes>
      </div>
    </div>
  );
};

export default App;
