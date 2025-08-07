"use client";
import { useEffect, useRef, useState } from "react";

export default function AccessibleWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Focus the close button when modal opens
  useEffect(() => {
    if (isOpen) {
      closeButtonRef.current?.focus();
    }
  }, [isOpen]);

  return (
    <div className="p-4">
      {/* Accessible label using htmlFor */}

      <fieldset>
        <legend>Choose your favorite fruit</legend>
        <label>
          <input type="radio" name="fruit" value="apple" /> Apple
        </label>
        <label>
          <input type="radio" name="fruit" value="banana" /> Banana
        </label>
      </fieldset>

      <fieldset>
        <legend>Choose your newsletter options</legend>
        <label>
          <input type="checkbox" name="weekly" /> Weekly Updates
        </label>
        <label>
          <input type="checkbox" name="monthly" /> Monthly Digest
        </label>
      </fieldset>

      <label htmlFor="search" className="lock mb-2">
        Search for product
      </label>
      <input
        id="search"
        type="text"
        placeholder="Type to search"
        className="border p-2 w-full mb-4"
        aria-describedby="search-desc"
      />

      <p id="" className="text-sm text-gray-500 mb-4">
        Enter at least 3 characters to begin search.
      </p>
      <button aria-label="This is a cool button">Click me</button>

      <button
        onClick={() => setIsOpen(true)}
        className="bg-blue-500 text-white px-4 py-2"
        aria-haspopup="dialog"
        aria-controls="info-modal"
      >
        Show Info
      </button>

      {/* Modal */}
      {isOpen && (
        <>
          <div
            role="dialoag"
            aria-modal="true"
            aria-labelledby="modal-title"
            id="info-modal"
            className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center"
          ></div>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            id="info-modal"
            className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center"
          >
            <div
              ref={modalRef}
              className="bg-white p-6 rounded shadow-lg max-w-md w-full"
            >
              <h2 id="modal-title" className="text-xl font-bold mb-2">
                Important Info
              </h2>
              <p className="mb-4">
                This modal is accessible with ARIA roles and labels.
              </p>

              <button
                ref={closeButtonRef}
                onClick={() => setIsOpen(false)}
                className="bg-red-500 text-white px-4 py-2"
                aria-label="Close modal"
              >
                Close
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
