import { useState } from "react";
import Markdown from "react-markdown";
import { Clipboard, Check } from "lucide-react";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
export default function MarkdownWithPlugins() {
  const [markdown, setMarkdown] = useState<
    string
  >(`# Welcome to the Markdown Editor!

This **editor** supports:

- GitHub Flavored Markdown (GFM)
- \`inline code\` and code blocks
- Syntax **highlighting**
- Tables, links, blockquotes, and more!

## Code Block Example

\`\`\`js
function greet(name) {
  return \`Hello, \${name}!\`;
}
\`\`\`

> Try editing the markdown!
`);

  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(markdown).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="flex flex-col lg:flex-row w-full h-screen p-4 gap-4 bg-gray-900 text-white">
      {/* Markdown Editor */}
      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-semibold text-lg">Markdown Editor</h2>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 text-sm text-white px-3 py-1 border border-gray-600 rounded hover:bg-gray-700"
          >
            {copied
              ? <Check className="w-4 h-4 text-green-400" />
              : <Clipboard className="w-4 h-4" />}
            <span>
              {copied ? "Copied" : "Copy"}
            </span>
          </button>
        </div>
        <textarea
          value={markdown}
          onChange={e => setMarkdown(e.target.value)}
          className="flex-1 resize-none bg-gray-800 border border-gray-700 p-4 rounded text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Write your markdown here..."
        />
      </div>

      {/* Markdown Preview */}
      <div className="flex-1 flex flex-col">
        <h2 className="font-semibold text-lg mb-2">Preview</h2>
        <div className="flex-1 overflow-auto max-w-none bg-gray-800 border border-gray-700 p-4 rounded">
          <Markdown skipHtml={false} remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>{markdown}</Markdown>
        </div>
      </div>
    </div>
  );
}
