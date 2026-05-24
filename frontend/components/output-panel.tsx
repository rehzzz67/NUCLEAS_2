"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  Copy,
  Check,
  Download,
  ArrowUpRight,
  Sparkles,
  Clock,
  BarChart3,
  FileText,
} from "lucide-react"

interface OutputPanelProps {
  output: string | null
  isOptimizing: boolean
  stats: {
    originalLength: number
    optimizedLength: number
    improvement: number
    preset: string
  } | null
}

export function OutputPanel({ output, isOptimizing, stats }: OutputPanelProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (output) {
      await navigator.clipboard.writeText(output)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleDownload = () => {
    if (output) {
      const blob = new Blob([output], { type: "text/plain" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = "optimized-prompt.txt"
      a.click()
      URL.revokeObjectURL(url)
    }
  }

  return (
    <div className="flex h-full flex-col border-l border-border/50 bg-sidebar/60 backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border/50 px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-primary/20 to-accent/20">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
          </div>
          <h2 className="font-semibold text-foreground">Optimized Output</h2>
        </div>
        {output && (
          <div className="flex items-center gap-1">
            <button
              onClick={handleCopy}
              className="flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-green-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
            <button
              onClick={handleDownload}
              className="flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
            >
              <Download className="h-3.5 w-3.5" />
              Export
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {isOptimizing ? (
          <div className="flex h-full flex-col items-center justify-center">
            <div className="relative mb-6">
              <div className="h-16 w-16 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="h-6 w-6 animate-pulse text-primary" />
              </div>
            </div>
            <p className="text-sm font-medium text-foreground">Optimizing your prompt...</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Analyzing structure and enhancing clarity
            </p>
          </div>
        ) : output ? (
          <div className="space-y-6">
            {/* Stats Cards */}
            {stats && (
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-lg border border-border/30 bg-card/30 p-3">
                  <div className="mb-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <FileText className="h-3 w-3" />
                    Original
                  </div>
                  <div className="text-lg font-semibold text-foreground">
                    {stats.originalLength}
                    <span className="text-xs font-normal text-muted-foreground"> chars</span>
                  </div>
                </div>
                <div className="rounded-lg border border-border/30 bg-card/30 p-3">
                  <div className="mb-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <BarChart3 className="h-3 w-3" />
                    Optimized
                  </div>
                  <div className="text-lg font-semibold text-primary">
                    {stats.optimizedLength}
                    <span className="text-xs font-normal text-muted-foreground"> chars</span>
                  </div>
                </div>
                <div className="rounded-lg border border-border/30 bg-card/30 p-3">
                  <div className="mb-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <ArrowUpRight className="h-3 w-3" />
                    Improvement
                  </div>
                  <div className="text-lg font-semibold text-accent">
                    +{stats.improvement}%
                  </div>
                </div>
              </div>
            )}

            {/* Output Text */}
            <div className="rounded-xl border border-border/50 bg-input/30 p-4">
              <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-foreground">
                {output}
              </pre>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2">
              <button className="flex h-9 flex-1 items-center justify-center gap-2 rounded-lg border border-primary/50 bg-primary/10 text-sm font-medium text-primary transition-colors hover:bg-primary/20">
                <ArrowUpRight className="h-4 w-4" />
                Use in Chat
              </button>
              <button className="flex h-9 flex-1 items-center justify-center gap-2 rounded-lg border border-border/50 bg-card/50 text-sm font-medium text-muted-foreground transition-colors hover:bg-card hover:text-foreground">
                <Clock className="h-4 w-4" />
                Save to History
              </button>
            </div>
          </div>
        ) : (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-border/30 bg-card/30">
              <Sparkles className="h-8 w-8 text-muted-foreground/50" />
            </div>
            <p className="text-sm font-medium text-muted-foreground">
              No output yet
            </p>
            <p className="mt-1 max-w-[200px] text-xs text-muted-foreground/70">
              Enter a prompt and select a preset to see the optimized result
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-border/50 px-6 py-3">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Powered by advanced NLP</span>
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
            <span>System ready</span>
          </div>
        </div>
      </div>
    </div>
  )
}
