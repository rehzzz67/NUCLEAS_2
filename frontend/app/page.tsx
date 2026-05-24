"use client"

import { useState } from "react"
import { VideoBackground } from "@/components/video-background"
import { Sidebar } from "@/components/sidebar"
import { PromptInput } from "@/components/prompt-input"
import { OutputPanel } from "@/components/output-panel"

// Mock optimization function - simulates AI processing
const mockOptimize = async (prompt: string, preset: string): Promise<string> => {
  await new Promise((resolve) => setTimeout(resolve, 2000))

  const presetPrefixes: Record<string, string> = {
    aggressive: `[SYSTEM DIRECTIVE]
Act as an expert assistant. Execute the following task with precision and clarity.

[OBJECTIVE]
`,
    structured: `## Task Overview
The following prompt has been structured for optimal processing.

### Primary Instruction
`,
    chain: `Let's approach this step-by-step:

Step 1: Understand the core request
Step 2: Analyze requirements and constraints
Step 3: Generate comprehensive response

### Core Request:
`,
  }

  const presetSuffixes: Record<string, string> = {
    aggressive: `

[CONSTRAINTS]
- Provide direct, actionable output
- Eliminate unnecessary verbosity
- Focus on key deliverables

[OUTPUT FORMAT]
Structured response with clear sections`,
    structured: `

### Expected Output Format
- Clear section headers
- Bullet points for key items
- Numbered lists for sequences

### Quality Criteria
1. Accuracy and relevance
2. Comprehensive coverage
3. Professional formatting`,
    chain: `

### Execution Framework
1. First, analyze the input thoroughly
2. Then, identify key components
3. Next, formulate the response strategy
4. Finally, deliver the optimized output

### Verification
Confirm each step is completed before proceeding.`,
  }

  return `${presetPrefixes[preset] || presetPrefixes.aggressive}${prompt}${presetSuffixes[preset] || presetSuffixes.aggressive}`
}

export default function PromptOptimizerPage() {
  const [output, setOutput] = useState<string | null>(null)
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [stats, setStats] = useState<{
    originalLength: number
    optimizedLength: number
    improvement: number
    preset: string
  } | null>(null)

  const handleOptimize = async (prompt: string, preset: string) => {
    setIsOptimizing(true)
    setOutput(null)
    setStats(null)

    try {
      const optimizedPrompt = await mockOptimize(prompt, preset)
      setOutput(optimizedPrompt)
      
      const originalLength = prompt.length
      const optimizedLength = optimizedPrompt.length
      const improvement = Math.round(((optimizedLength - originalLength) / originalLength) * 100)
      
      setStats({
        originalLength,
        optimizedLength,
        improvement: Math.abs(improvement),
        preset,
      })
    } catch (error) {
      console.error("[v0] Optimization error:", error)
    } finally {
      setIsOptimizing(false)
    }
  }

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <VideoBackground />
      
      <div className="relative flex h-full">
        {/* Left Sidebar */}
        <Sidebar />
        
        {/* Main Content Area */}
        <div className="flex flex-1">
          {/* Center Panel - Prompt Input */}
          <main className="flex-1 bg-background/30 backdrop-blur-sm">
            <PromptInput onOptimize={handleOptimize} isOptimizing={isOptimizing} />
          </main>
          
          {/* Right Panel - Output */}
          <aside className="w-[420px]">
            <OutputPanel
              output={output}
              isOptimizing={isOptimizing}
              stats={stats}
            />
          </aside>
        </div>
      </div>
    </div>
  )
}
