import React from "react";
import { Route, Routes } from "react-router-dom";
import ExtensionsApp from "./components/molecules/extensions-app/ExtensionsApp";
import Sidebar from "./components/molecules/sidebar/SIdeBar";
import TextAnalyzer from "./components/molecules/text-analyzer/TextAnalyzer";

const items = [
  { label: "Extensions", href: "/" },
  { label: "Text Analyzer", href: "/text-analyzer" },
];

const App: React.FC = () => {
  return (
    <div className="bg-gray-900 text-white w-screen h-screen flex overflow-hidden">
      {/* Sidebar - Fixed width, full height */}
      <Sidebar items={items} />

      {/* Main Content Area - Scrollable */}
      <div className="flex-1 h-full overflow-y-auto p-6">
        <Routes>
          <Route path="/" element={<ExtensionsApp />} />
          <Route path="/text-analyzer" element={<TextAnalyzer />} />
          {/* Add other routes as needed */}
        </Routes>
      </div>
    </div>
  );
};

export default App;
