"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  MessageSquare,
  Plus,
  Search,
  Settings,
  Sparkles,
  ChevronLeft,
  MoreHorizontal,
  Trash2,
} from "lucide-react"

interface ChatItem {
  id: string
  title: string
  date: string
  isActive?: boolean
}

const mockChats: ChatItem[] = [
  { id: "1", title: "Marketing copy optimization", date: "Today", isActive: true },
  { id: "2", title: "Code documentation prompt", date: "Today" },
  { id: "3", title: "Email sequence generator", date: "Yesterday" },
  { id: "4", title: "Product description writer", date: "Yesterday" },
  { id: "5", title: "Blog post outline creator", date: "2 days ago" },
  { id: "6", title: "Social media content", date: "3 days ago" },
  { id: "7", title: "Technical spec writer", date: "1 week ago" },
]

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [activeChat, setActiveChat] = useState("1")
  const [hoveredChat, setHoveredChat] = useState<string | null>(null)

  return (
    <aside
      className={cn(
        "flex h-full flex-col border-r border-border/50 bg-sidebar/80 backdrop-blur-xl transition-all duration-300",
        isCollapsed ? "w-16" : "w-72"
      )}
    >
      {/* Header */}
      <div className="flex h-16 items-center justify-between border-b border-border/50 px-4">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-semibold tracking-tight text-foreground">
              PromptForge
            </span>
          </div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
        >
          <ChevronLeft
            className={cn(
              "h-4 w-4 transition-transform duration-300",
              isCollapsed && "rotate-180"
            )}
          />
        </button>
      </div>

      {/* New Chat Button */}
      <div className="p-3">
        <button
          className={cn(
            "flex w-full items-center gap-2 rounded-lg bg-gradient-to-r from-primary/20 to-primary/10 px-3 py-2.5 text-sm font-medium text-primary transition-all hover:from-primary/30 hover:to-primary/20",
            isCollapsed && "justify-center px-0"
          )}
        >
          <Plus className="h-4 w-4" />
          {!isCollapsed && <span>New Optimization</span>}
        </button>
      </div>

      {/* Search */}
      {!isCollapsed && (
        <div className="px-3 pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search history..."
              className="h-9 w-full rounded-lg border border-border/50 bg-input/50 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/50"
            />
          </div>
        </div>
      )}

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto px-3">
        {!isCollapsed && (
          <div className="mb-2 px-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            History
          </div>
        )}
        <div className="space-y-1">
          {mockChats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => setActiveChat(chat.id)}
              onMouseEnter={() => setHoveredChat(chat.id)}
              onMouseLeave={() => setHoveredChat(null)}
              className={cn(
                "group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-all",
                activeChat === chat.id
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground",
                isCollapsed && "justify-center px-0"
              )}
            >
              <MessageSquare className="h-4 w-4 shrink-0" />
              {!isCollapsed && (
                <>
                  <div className="flex-1 truncate">
                    <div className="truncate font-medium">{chat.title}</div>
                    <div className="text-xs text-muted-foreground">{chat.date}</div>
                  </div>
                  {hoveredChat === chat.id && (
                    <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                      <button className="rounded p-1 hover:bg-white/10">
                        <MoreHorizontal className="h-3 w-3" />
                      </button>
                      <button className="rounded p-1 text-destructive/70 hover:bg-destructive/10 hover:text-destructive">
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border/50 p-3">
        <button
          className={cn(
            "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground",
            isCollapsed && "justify-center px-0"
          )}
        >
          <Settings className="h-4 w-4" />
          {!isCollapsed && <span>Settings</span>}
        </button>
      </div>
    </aside>
  )
}
