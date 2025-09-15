import React from "react";
import Tooltip from "./components/Tooltip";

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-8">
      <div className="space-y-6 text-center">
        <div>
          <Tooltip content="I'm a tooltip on top" placement="top">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md">
              Hover me (top)
            </button>
          </Tooltip>
        </div>

        <div className="flex gap-6 items-center justify-center">
          <Tooltip content="Tooltip on left" placement="left">
            <span className="px-3 py-2 bg-white border rounded shadow-sm">
              Hover left
            </span>
          </Tooltip>

          <Tooltip content="Tooltip on right" placement="right">
            <span className="px-3 py-2 bg-white border rounded shadow-sm">
              Hover right
            </span>
          </Tooltip>
        </div>

        <div>
          <Tooltip content="I'm at the bottom" placement="bottom">
            <span className="text-blue-600 underline cursor-help">
              Hover me (bottom)
            </span>
          </Tooltip>
        </div>
      </div>
    </div>
  );
}
