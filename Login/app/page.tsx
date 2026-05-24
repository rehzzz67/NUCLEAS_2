"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

export default function LoginPage() {
  const [signInEmail, setSignInEmail] = useState("")
  const [signInPassword, setSignInPassword] = useState("")
  const [signUpEmail, setSignUpEmail] = useState("")
  const [signUpPassword, setSignUpPassword] = useState("")
  const [signUpConfirmPassword, setSignUpConfirmPassword] = useState("")

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Sign in:", { email: signInEmail, password: signInPassword })
  }

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Sign up:", { email: signUpEmail, password: signUpPassword })
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-950 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-neutral-400">
            Enter your credentials to continue
          </p>
        </div>

        <Tabs defaultValue="signin" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-neutral-900">
            <TabsTrigger
              value="signin"
              className="data-[state=active]:bg-neutral-800 data-[state=active]:text-white text-neutral-400"
            >
              Sign In
            </TabsTrigger>
            <TabsTrigger
              value="signup"
              className="data-[state=active]:bg-neutral-800 data-[state=active]:text-white text-neutral-400"
            >
              Sign Up
            </TabsTrigger>
          </TabsList>

          <TabsContent value="signin" className="mt-6">
            <form onSubmit={handleSignIn} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signin-email" className="text-neutral-300">
                  Email
                </Label>
                <Input
                  id="signin-email"
                  type="email"
                  placeholder="name@example.com"
                  value={signInEmail}
                  onChange={(e) => setSignInEmail(e.target.value)}
                  className="border-neutral-800 bg-neutral-900 text-white placeholder:text-neutral-500 focus-visible:border-neutral-700 focus-visible:ring-neutral-700/50"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signin-password" className="text-neutral-300">
                  Password
                </Label>
                <Input
                  id="signin-password"
                  type="password"
                  placeholder="••••••••"
                  value={signInPassword}
                  onChange={(e) => setSignInPassword(e.target.value)}
                  className="border-neutral-800 bg-neutral-900 text-white placeholder:text-neutral-500 focus-visible:border-neutral-700 focus-visible:ring-neutral-700/50"
                  required
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  className="text-sm text-neutral-400 hover:text-white transition-colors"
                >
                  Forgot password?
                </button>
              </div>
              <Button
                type="submit"
                className="w-full bg-white text-neutral-950 hover:bg-neutral-200"
              >
                Sign In
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="signup" className="mt-6">
            <form onSubmit={handleSignUp} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signup-email" className="text-neutral-300">
                  Email
                </Label>
                <Input
                  id="signup-email"
                  type="email"
                  placeholder="name@example.com"
                  value={signUpEmail}
                  onChange={(e) => setSignUpEmail(e.target.value)}
                  className="border-neutral-800 bg-neutral-900 text-white placeholder:text-neutral-500 focus-visible:border-neutral-700 focus-visible:ring-neutral-700/50"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-password" className="text-neutral-300">
                  Password
                </Label>
                <Input
                  id="signup-password"
                  type="password"
                  placeholder="••••••••"
                  value={signUpPassword}
                  onChange={(e) => setSignUpPassword(e.target.value)}
                  className="border-neutral-800 bg-neutral-900 text-white placeholder:text-neutral-500 focus-visible:border-neutral-700 focus-visible:ring-neutral-700/50"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label
                  htmlFor="signup-confirm-password"
                  className="text-neutral-300"
                >
                  Confirm Password
                </Label>
                <Input
                  id="signup-confirm-password"
                  type="password"
                  placeholder="••••••••"
                  value={signUpConfirmPassword}
                  onChange={(e) => setSignUpConfirmPassword(e.target.value)}
                  className="border-neutral-800 bg-neutral-900 text-white placeholder:text-neutral-500 focus-visible:border-neutral-700 focus-visible:ring-neutral-700/50"
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-white text-neutral-950 hover:bg-neutral-200"
              >
                Create Account
              </Button>
            </form>
          </TabsContent>
        </Tabs>

        <p className="mt-6 text-center text-sm text-neutral-500">
          By continuing, you agree to our{" "}
          <a href="#" className="text-neutral-300 hover:text-white transition-colors">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="text-neutral-300 hover:text-white transition-colors">
            Privacy Policy
          </a>
        </p>
      </div>
    </main>
  )
}
