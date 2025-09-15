import React, { useState } from "react";
import Modal from "./components/Modal";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <button
        onClick={() => setIsOpen(true)}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Open Modal
      </button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <h2 className="text-xl font-bold mb-4">Animated Modal</h2>
        <p className="text-gray-600 mb-4">
          This modal now supports smooth fade-in and fade-out transitions.
        </p>
        <button
          onClick={() => setIsOpen(false)}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
        >
          Close
        </button>
      </Modal>
    </div>
  );
}
