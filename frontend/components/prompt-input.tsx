"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  Zap,
  LayoutGrid,
  GitBranch,
  Wand2,
  Copy,
  RotateCcw,
  Sparkles,
} from "lucide-react"

interface PresetButton {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  color: "blue" | "orange" | "cyan"
}

const presets: PresetButton[] = [
  {
    id: "aggressive",
    name: "Aggressive Core",
    description: "Maximum compression & clarity",
    icon: <Zap className="h-4 w-4" />,
    color: "orange",
  },
  {
    id: "structured",
    name: "Structured Layout",
    description: "Organized sections & formatting",
    icon: <LayoutGrid className="h-4 w-4" />,
    color: "blue",
  },
  {
    id: "chain",
    name: "Chain-of-Thought",
    description: "Step-by-step reasoning flow",
    icon: <GitBranch className="h-4 w-4" />,
    color: "cyan",
  },
]

interface PromptInputProps {
  onOptimize: (prompt: string, preset: string) => void
  isOptimizing: boolean
}

export function PromptInput({ onOptimize, isOptimizing }: PromptInputProps) {
  const [prompt, setPrompt] = useState("")
  const [selectedPreset, setSelectedPreset] = useState("aggressive")
  const [charCount, setCharCount] = useState(0)

  const handlePromptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value
    setPrompt(value)
    setCharCount(value.length)
  }

  const handleOptimize = () => {
    if (prompt.trim()) {
      onOptimize(prompt, selectedPreset)
    }
  }

  const getPresetStyles = (color: "blue" | "orange" | "cyan", isSelected: boolean) => {
    const baseStyles = "transition-all duration-200"
    
    if (isSelected) {
      switch (color) {
        case "blue":
          return cn(baseStyles, "border-primary bg-primary/10 text-primary shadow-[0_0_20px_rgba(14,165,233,0.15)]")
        case "orange":
          return cn(baseStyles, "border-accent bg-accent/10 text-accent shadow-[0_0_20px_rgba(249,115,22,0.15)]")
        case "cyan":
          return cn(baseStyles, "border-cyan-400 bg-cyan-400/10 text-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.15)]")
      }
    }
    
    return cn(baseStyles, "border-border/50 bg-card/50 text-muted-foreground hover:border-border hover:bg-card/80")
  }

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border/50 px-6 py-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-foreground">
            Prompt Optimizer
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Transform your prompts into high-performance instructions
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex h-9 items-center gap-2 rounded-lg border border-border/50 bg-card/50 px-3 text-sm text-muted-foreground transition-colors hover:bg-card hover:text-foreground">
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* Preset Selection */}
        <div className="mb-6">
          <label className="mb-3 block text-sm font-medium text-foreground">
            Optimization Preset
          </label>
          <div className="grid grid-cols-3 gap-3">
            {presets.map((preset) => (
              <button
                key={preset.id}
                onClick={() => setSelectedPreset(preset.id)}
                className={cn(
                  "group flex flex-col items-start rounded-xl border p-4 text-left backdrop-blur-sm",
                  getPresetStyles(preset.color, selectedPreset === preset.id)
                )}
              >
                <div className="mb-2 flex items-center gap-2">
                  {preset.icon}
                  <span className="font-medium">{preset.name}</span>
                </div>
                <span className="text-xs opacity-70">{preset.description}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Prompt Input */}
        <div className="mb-6">
          <div className="mb-3 flex items-center justify-between">
            <label className="text-sm font-medium text-foreground">
              Your Prompt
            </label>
            <span className="text-xs text-muted-foreground">
              {charCount} characters
            </span>
          </div>
          <div className="relative">
            <textarea
              value={prompt}
              onChange={handlePromptChange}
              placeholder="Enter your prompt here... The optimizer will enhance clarity, structure, and effectiveness based on your selected preset."
              className="min-h-[280px] w-full resize-none rounded-xl border border-border/50 bg-input/50 p-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/50"
            />
            <div className="absolute bottom-3 right-3 flex items-center gap-2">
              <button
                onClick={() => navigator.clipboard.writeText(prompt)}
                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                title="Copy to clipboard"
              >
                <Copy className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Optimize Button */}
        <button
          onClick={handleOptimize}
          disabled={!prompt.trim() || isOptimizing}
          className={cn(
            "flex w-full items-center justify-center gap-2 rounded-xl py-4 text-sm font-semibold transition-all",
            prompt.trim()
              ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30"
              : "cursor-not-allowed bg-muted text-muted-foreground"
          )}
        >
          {isOptimizing ? (
            <>
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Optimizing...
            </>
          ) : (
            <>
              <Wand2 className="h-4 w-4" />
              Optimize Prompt
            </>
          )}
        </button>

        {/* Tips */}
        <div className="mt-6 rounded-xl border border-border/30 bg-card/30 p-4 backdrop-blur-sm">
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground">
            <Sparkles className="h-4 w-4 text-primary" />
            Pro Tips
          </div>
          <ul className="space-y-1 text-xs text-muted-foreground">
            <li>• Be specific about your desired output format</li>
            <li>• Include context and constraints for better results</li>
            <li>• Use Chain-of-Thought for complex reasoning tasks</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
