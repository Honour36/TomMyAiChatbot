"use client";

import {
  ArrowDownIcon,
  ArrowUpIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CopyIcon,
  DownloadIcon,
  LoaderIcon,
  MicIcon,
  PencilIcon,
  RefreshCwIcon,
  SquareIcon,
  Code2Icon,
  PenLineIcon,
  BookOpenIcon,
  HeartIcon,
  SparklesIcon,
  ChevronDownIcon,
} from "lucide-react";
import {
  ActionBarPrimitive,
  AuiIf,
  BranchPickerPrimitive,
  ComposerPrimitive,
  ErrorPrimitive,
  MessagePrimitive,
  ThreadPrimitive,
} from "@assistant-ui/react";
import "@assistant-ui/react-markdown/styles/dot.css";

import { Button } from "@/components/ui/button";
import { TooltipIconButton } from "@/components/assistant-ui/tooltip-icon-button";
import { MarkdownText } from "@/components/assistant-ui/markdown-text";
import { ToolFallback } from "@/components/assistant-ui/tool-fallback";
import {
  ComposerAddAttachment,
  ComposerAttachments,
  UserMessageAttachments,
} from "@/components/assistant-ui/attachment";
import { cn } from "@/lib/utils";

const CHIP_BUTTONS = [
  { icon: Code2Icon, label: "Code" },
  { icon: PenLineIcon, label: "Write" },
  { icon: BookOpenIcon, label: "Learn" },
  { icon: HeartIcon, label: "Life stuff" },
  { icon: SparklesIcon, label: "Bot's choice" },
];

export function Thread() {
  return (
    <ThreadPrimitive.Root
      className="thread-root"
      style={
        {
          "--thread-max-width": "48rem",
          "--accent-color": "#3B82F6",
          "--accent-foreground": "#ffffff",
          backgroundColor: "#1a1a1a",
          color: "#e8e8e8"
        } as React.CSSProperties
      }
    >
      {/* Top-right Get Pro button */}
      <div className="thread-topbar">
        <button className="get-pro-btn" aria-label="Upgrade to Pro">
          Get Pro
        </button>
      </div>

      <ThreadPrimitive.Viewport
        turnAnchor="top"
        className="thread-viewport"
      >
        <AuiIf condition={(s) => s.thread.isEmpty}>
          <ThreadWelcome />
        </AuiIf>

        <ThreadPrimitive.Messages
          components={{
            UserMessage,
            EditComposer,
            AssistantMessage,
          }}
        />

        <ThreadPrimitive.ViewportFooter className="thread-viewport-footer">
          <ThreadScrollToBottom />
          <AuiIf condition={(s) => !s.thread.isEmpty}>
            <Composer />
          </AuiIf>
        </ThreadPrimitive.ViewportFooter>
      </ThreadPrimitive.Viewport>
    </ThreadPrimitive.Root>
  );
}

/* ─── Welcome Screen ──────────────────────────────────────────────────── */

function ThreadWelcome() {
  return (
    <div className="welcome-root">
      <div className="welcome-hero">
        {/* Spinning asterisk icon */}
        <div className="welcome-icon-wrap" aria-hidden="true">
          <svg
            className="welcome-asterisk"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            width="52"
            height="52"
          >
            <line x1="32" y1="4" x2="32" y2="60" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" />
            <line x1="4" y1="32" x2="60" y2="32" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" />
            <line x1="11.03" y1="11.03" x2="52.97" y2="52.97" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" />
            <line x1="52.97" y1="11.03" x2="11.03" y2="52.97" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" />
          </svg>
        </div>

        <h1 className="welcome-heading">
          TomChatbot <span className="welcome-heading-accent">returns!</span>
        </h1>
        <p className="welcome-subheading">
          Your intelligent companion — ready to code, write, and explore.
        </p>
      </div>

      {/* Composer inside welcome */}
      <div className="welcome-composer-wrap">
        <Composer />

        {/* Chip buttons */}
        <div className="chip-row" role="list">
          {CHIP_BUTTONS.map(({ icon: Icon, label }) => (
            <ThreadPrimitive.Suggestion
              key={label}
              prompt={label}
              asChild
            >
              <button className="chip-btn" role="listitem" aria-label={label}>
                <Icon size={14} className="chip-icon" />
                <span>{label}</span>
              </button>
            </ThreadPrimitive.Suggestion>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Composer ────────────────────────────────────────────────────────── */

function Composer() {
  return (
    <ComposerPrimitive.Root className="composer-root">
      <ComposerPrimitive.AttachmentDropzone className="composer-box">
        <ComposerAttachments />
        <ComposerPrimitive.Input
          placeholder=""
          className="composer-input"
          rows={1}
          autoFocus
          aria-label="Message input"
          style={{ backgroundColor: "transparent", color: "#e8e8e8" }}
        />
        <ComposerAction />
      </ComposerPrimitive.AttachmentDropzone>
    </ComposerPrimitive.Root>
  );
}

function ComposerAction() {
  return (
    <div className="composer-action-row">
      {/* Left — attach */}
      <div className="composer-attach-wrap">
        <ComposerAddAttachment />
      </div>

      {/* Right — model selector + voice + send */}
      <div className="composer-right-actions">
        {/* Model selector pill */}
        <button className="model-selector-btn" aria-label="Select model">
          <span>Tom v1.1</span>
          <ChevronDownIcon size={12} />
        </button>

        {/* Voice icon */}
        <button className="composer-icon-btn" aria-label="Voice input">
          <MicIcon size={15} />
        </button>

        {/* Send / Stop */}
        <AuiIf condition={(s) => !s.thread.isRunning}>
          <ComposerPrimitive.Send asChild>
            <TooltipIconButton
              tooltip="Send message"
              side="top"
              variant="default"
              size="icon"
              className="send-btn"
              aria-label="Send message"
            >
              <ArrowUpIcon size={15} />
            </TooltipIconButton>
          </ComposerPrimitive.Send>
        </AuiIf>

        <AuiIf condition={(s) => s.thread.isRunning}>
          <ComposerPrimitive.Cancel asChild>
            <button
              type="button"
              className="stop-btn"
              aria-label="Stop generating"
            >
              <SquareIcon size={12} style={{ fill: "currentColor" }} />
            </button>
          </ComposerPrimitive.Cancel>
        </AuiIf>
      </div>
    </div>
  );
}

/* ─── Scroll to bottom ────────────────────────────────────────────────── */

function ThreadScrollToBottom() {
  return (
    <ThreadPrimitive.ScrollToBottom asChild>
      <TooltipIconButton
        tooltip="Scroll to bottom"
        variant="outline"
        className="scroll-to-bottom-btn"
      >
        <ArrowDownIcon />
      </TooltipIconButton>
    </ThreadPrimitive.ScrollToBottom>
  );
}

/* ─── Messages ────────────────────────────────────────────────────────── */

function UserMessage() {
  return (
    <MessagePrimitive.Root
      className="user-message-root"
      data-role="user"
    >
      <UserMessageAttachments />
      <div className="user-message-bubble-wrap">
        <div className="user-message-bubble">
          <MessagePrimitive.Parts />
        </div>
        <div className="user-action-bar-wrap">
          <UserActionBar />
        </div>
      </div>
      <BranchPicker className="user-branch-picker" />
    </MessagePrimitive.Root>
  );
}

function UserActionBar() {
  return (
    <ActionBarPrimitive.Root
      hideWhenRunning
      autohide="not-last"
      className="action-bar"
    >
      <ActionBarPrimitive.Edit asChild>
        <TooltipIconButton tooltip="Edit" className="action-bar-btn">
          <PencilIcon />
        </TooltipIconButton>
      </ActionBarPrimitive.Edit>
    </ActionBarPrimitive.Root>
  );
}

function EditComposer() {
  return (
    <MessagePrimitive.Root className="edit-composer-root">
      <ComposerPrimitive.Root className="edit-composer-box">
        <ComposerPrimitive.Input
          className="edit-composer-input"
          autoFocus
        />
        <div className="edit-composer-actions">
          <ComposerPrimitive.Cancel asChild>
            <Button variant="ghost" size="sm">Cancel</Button>
          </ComposerPrimitive.Cancel>
          <ComposerPrimitive.Send asChild>
            <Button size="sm">Update</Button>
          </ComposerPrimitive.Send>
        </div>
      </ComposerPrimitive.Root>
    </MessagePrimitive.Root>
  );
}

function AssistantMessage() {
  return (
    <MessagePrimitive.Root
      className="assistant-message-root"
      data-role="assistant"
    >
      <div className="assistant-message-body">
        <MessagePrimitive.Parts
          components={{
            Text: MarkdownText,
            tools: { Fallback: ToolFallback },
          }}
        />
        <MessageError />
        <AuiIf condition={(s) => s.thread.isRunning && s.message.content.length === 0}>
          <div className="thinking-indicator">
            <LoaderIcon className="thinking-spinner" size={15} />
            <span>Thinking…</span>
          </div>
        </AuiIf>
      </div>
      <div className="assistant-action-row">
        <BranchPicker />
        <AssistantActionBar />
      </div>
    </MessagePrimitive.Root>
  );
}

function MessageError() {
  return (
    <MessagePrimitive.Error>
      <ErrorPrimitive.Root className="message-error">
        <ErrorPrimitive.Message className="line-clamp-2" />
      </ErrorPrimitive.Root>
    </MessagePrimitive.Error>
  );
}

function AssistantActionBar() {
  return (
    <ActionBarPrimitive.Root
      hideWhenRunning
      autohide="not-last"
      className="action-bar"
    >
      <ActionBarPrimitive.Copy asChild>
        <TooltipIconButton tooltip="Copy" className="action-bar-btn">
          <AuiIf condition={(s) => s.message.isCopied}><CheckIcon /></AuiIf>
          <AuiIf condition={(s) => !s.message.isCopied}><CopyIcon /></AuiIf>
        </TooltipIconButton>
      </ActionBarPrimitive.Copy>
      <ActionBarPrimitive.ExportMarkdown asChild>
        <TooltipIconButton tooltip="Export Markdown" className="action-bar-btn">
          <DownloadIcon />
        </TooltipIconButton>
      </ActionBarPrimitive.ExportMarkdown>
      <ActionBarPrimitive.Reload asChild>
        <TooltipIconButton tooltip="Regenerate" className="action-bar-btn">
          <RefreshCwIcon />
        </TooltipIconButton>
      </ActionBarPrimitive.Reload>
    </ActionBarPrimitive.Root>
  );
}

function BranchPicker({ className, ...rest }: { className?: string }) {
  return (
    <BranchPickerPrimitive.Root
      hideWhenSingleBranch
      className={cn("branch-picker", className)}
      {...rest}
    >
      <BranchPickerPrimitive.Previous asChild>
        <TooltipIconButton tooltip="Previous" className="action-bar-btn">
          <ChevronLeftIcon />
        </TooltipIconButton>
      </BranchPickerPrimitive.Previous>
      <span className="branch-picker-count">
        <BranchPickerPrimitive.Number /> / <BranchPickerPrimitive.Count />
      </span>
      <BranchPickerPrimitive.Next asChild>
        <TooltipIconButton tooltip="Next" className="action-bar-btn">
          <ChevronRightIcon />
        </TooltipIconButton>
      </BranchPickerPrimitive.Next>
    </BranchPickerPrimitive.Root>
  );
}
