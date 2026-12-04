"use client";

import { useEffect, useRef, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa6";

export default function PasswordInput({
  id,
  name,
  placeholder,
  autoComplete,
}: {
  id: string;
  name: string;
  placeholder?: string;
  autoComplete: string;
}) {
  const [visible, setVisible] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const form = inputRef.current?.form;
    if (!form) return;

    function hidePassword() {
      setVisible(false);
    }

    form.addEventListener("submit", hidePassword);
    return () => form.removeEventListener("submit", hidePassword);
  }, []);

  return (
    <div className="relative">
      <input
        ref={inputRef}
        type={visible ? "text" : "password"}
        id={id}
        name={name}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="w-full border border-gray-300 py-1 pl-2 pr-8 rounded text-sm"
      />
      <button
        type="button"
        onClick={() => setVisible(!visible)}
        title={visible ? "Ukryj hasło" : "Pokaż hasło"}
        className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 cursor-pointer"
      >
        {visible ? <FaEyeSlash /> : <FaEye />}
      </button>
    </div>
  );
}
