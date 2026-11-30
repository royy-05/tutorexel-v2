"use client";

import React, { useState, useRef, useId } from "react";
import "./CurriculumBoardTabs.css";

export type CurriculumBoard = "cbse" | "icse";

export interface CurriculumBoardTabsProps {
  activeBoard?: CurriculumBoard;
  onBoardChange?: (board: CurriculumBoard) => void;
  cbseContent?: React.ReactNode;
  icseContent?: React.ReactNode;
  className?: string;
  cbseLabel?: string;
  icseLabel?: string;
}

export default function CurriculumBoardTabs({
  activeBoard: controlledBoard,
  onBoardChange,
  cbseContent,
  icseContent,
  className = "",
  cbseLabel = "CBSE Curriculum",
  icseLabel = "ICSE Curriculum",
}: CurriculumBoardTabsProps) {
  const [internalBoard, setInternalBoard] = useState<CurriculumBoard>("cbse");
  const isControlled = controlledBoard !== undefined;
  const currentBoard = isControlled ? controlledBoard : internalBoard;

  const tabListRef = useRef<HTMLDivElement>(null);
  const baseId = useId();

  const handleSelect = (board: CurriculumBoard) => {
    if (!isControlled) {
      setInternalBoard(board);
    }
    onBoardChange?.(board);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, current: CurriculumBoard) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const next: CurriculumBoard = current === "cbse" ? "icse" : "cbse";
      handleSelect(next);
      const targetButton = tabListRef.current?.querySelector<HTMLButtonElement>(
        `[data-board="${next}"]`
      );
      targetButton?.focus();
    }
  };

  const cbseTabId = `${baseId}-tab-cbse`;
  const icseTabId = `${baseId}-tab-icse`;
  const cbsePanelId = `${baseId}-panel-cbse`;
  const icsePanelId = `${baseId}-panel-icse`;

  return (
    <div className={`curriculum-tabs ${className}`}>
      <div
        className="curriculum-tabs__nav"
        role="tablist"
        aria-label="Select Curriculum Board"
        ref={tabListRef}
      >
        <button
          type="button"
          role="tab"
          id={cbseTabId}
          data-board="cbse"
          aria-selected={currentBoard === "cbse"}
          aria-controls={cbsePanelId}
          tabIndex={currentBoard === "cbse" ? 0 : -1}
          className={`curriculum-tabs__button ${
            currentBoard === "cbse" ? "curriculum-tabs__button--active" : ""
          }`}
          onClick={() => handleSelect("cbse")}
          onKeyDown={(e) => handleKeyDown(e, "cbse")}
        >
          <span className="curriculum-tabs__badge">CBSE</span>
          <span className="curriculum-tabs__text">{cbseLabel}</span>
        </button>

        <button
          type="button"
          role="tab"
          id={icseTabId}
          data-board="icse"
          aria-selected={currentBoard === "icse"}
          aria-controls={icsePanelId}
          tabIndex={currentBoard === "icse" ? 0 : -1}
          className={`curriculum-tabs__button ${
            currentBoard === "icse" ? "curriculum-tabs__button--active" : ""
          }`}
          onClick={() => handleSelect("icse")}
          onKeyDown={(e) => handleKeyDown(e, "icse")}
        >
          <span className="curriculum-tabs__badge">ICSE</span>
          <span className="curriculum-tabs__text">{icseLabel}</span>
        </button>
      </div>

      <div className="curriculum-tabs__panels">
        <div
          id={cbsePanelId}
          role="tabpanel"
          aria-labelledby={cbseTabId}
          hidden={currentBoard !== "cbse"}
          className="curriculum-tabs__panel"
        >
          {currentBoard === "cbse" && cbseContent}
        </div>

        <div
          id={icsePanelId}
          role="tabpanel"
          aria-labelledby={icseTabId}
          hidden={currentBoard !== "icse"}
          className="curriculum-tabs__panel"
        >
          {currentBoard === "icse" && icseContent}
        </div>
      </div>
    </div>
  );
}
