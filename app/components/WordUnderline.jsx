import React from "react";

export default function WordUnderline({ word }) {
  return (
    <span className="relative">
      <span className="gradient-text z-10">{word}</span>
      <span className="absolute inset-x-0 -bottom-1 w-full">
        <img src="/underline.svg" alt="underline" className="w-full" />
      </span>
    </span>
  );
}
