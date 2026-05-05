"use client";

import { useState } from "react";
import {
  MessageSquarePlus,
  Search,
  MessagesSquare,
  FolderOpen,
  Sparkles,
  Code2,
  Palette,
  ChevronLeft,
  Zap,
} from "lucide-react";

const recentChats = [
  "How to center a div in CSS",
  "Explain React Server Components",
  "Best practices for TypeScript generics",
  "Write a Python web scraper",
  "Summarize the book Atomic Habits",
  "Plan a 7-day trip to Japan",
  "Debug my Express.js middleware",
  "Difference between REST and GraphQL",
];

const navItems = [
  { icon: MessageSquarePlus, label: "New Chat", id: "new-chat" },
  { icon: Search, label: "Search", id: "search" },
  { icon: MessagesSquare, label: "Chats", id: "chats" },
  { icon: FolderOpen, label: "Projects", id: "projects" },
  { icon: Sparkles, label: "Artifacts", id: "artifacts" },
  {
    icon: Code2,
    label: "Code",
    id: "code",
    badge: "Upgrade",
  },
  { icon: Palette, label: "Customize", id: "customize" },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState("new-chat");

  return (
    <aside
      className="sidebar-root"
      style={{
        width: collapsed ? "60px" : "260px",
        backgroundColor: "#111111",
        color: "#e8e8e8"
      }}
    >
      {/* Header */}
      <div className="sidebar-header" style={{ borderBottom: "1px solid #1e1e1e" }}>
        {!collapsed && (
          <span className="sidebar-brand" style={{ color: "#e8e8e8" }}>
            TomChatbot
          </span>
        )}
        <button
          className="sidebar-collapse-btn"
          onClick={() => setCollapsed(!collapsed)}
          aria-label="Toggle sidebar"
        >
          <ChevronLeft
            size={16}
            style={{
              transform: collapsed ? "rotate(180deg)" : "none",
              transition: "transform 0.25s ease",
            }}
          />
        </button>
      </div>

      {/* Nav Items */}
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`sidebar-nav-item ${activeItem === item.id ? "sidebar-nav-item--active" : ""}`}
            onClick={() => setActiveItem(item.id)}
            aria-label={item.label}
            title={collapsed ? item.label : undefined}
          >
            <item.icon size={16} className="sidebar-nav-icon" />
            {!collapsed && (
              <>
                <span className="sidebar-nav-label">{item.label}</span>
                {item.badge && (
                  <span className="sidebar-badge">{item.badge}</span>
                )}
              </>
            )}
          </button>
        ))}
      </nav>

      {/* Recents */}
      {!collapsed && (
        <div className="sidebar-recents">
          <p className="sidebar-section-label">Recents</p>
          <ul className="sidebar-recents-list">
            {recentChats.map((title, i) => (
              <li key={i} className="sidebar-recent-item" title={title}>
                <span className="sidebar-recent-text">{title}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* User Footer */}
      <div className="sidebar-footer">
        <div className="sidebar-user-avatar">TM</div>
        {!collapsed && (
          <div className="sidebar-user-info">
            <span className="sidebar-user-name">Tom</span>
            <span className="sidebar-user-plan">
              <Zap size={10} style={{ display: "inline", marginRight: 3 }} />
              Free plan
            </span>
          </div>
        )}
      </div>
    </aside>
  );
}
