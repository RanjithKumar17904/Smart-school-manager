"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Sparkles, Shield, Users, BookOpen } from 'lucide-react'
import { useToast } from "@/hooks/use-toast"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const { login, user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    if (user) {
      router.push("/dashboard")
    }
  }, [user, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      const success = await login(email, password)
      if (!success) {
        setError("Invalid email or password")
        toast({
          title: "Login Failed",
          description: "Please check your credentials and try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      setError("An error occurred during login")
    } finally {
      setIsLoading(false)
    }
  }

  const demoAccounts = [
    { role: "Admin", email: "admin@school.com", password: "admin123", icon: Shield, color: "text-red-600", bgColor: "bg-red-50" },
    { role: "Teacher", email: "teacher@school.com", password: "teacher123", icon: Users, color: "text-blue-600", bgColor: "bg-blue-50" },
    { role: "Student", email: "student@school.com", password: "student123", icon: BookOpen, color: "text-green-600", bgColor: "bg-green-50" },
  ]

  const fillDemoCredentials = (email: string, password: string) => {
    setEmail(email)
    setPassword(password)
  }

  return (
    <div className="min-h-screen flex items-center justify-center gradient-bg mobile-safe-area">
      <div className="responsive-container py-6 sm:py-8 lg:py-12">
        <div className="max-w-sm sm:max-w-md lg:max-w-lg mx-auto space-y-6 sm:space-y-8 animate-fade-in">
          {/* Header */}
          <div className="text-center">
            <div className="flex justify-center mb-4 sm:mb-6">
              <div className="relative">
                <div className="p-3 sm:p-4 lg:p-5 rounded-2xl bg-gradient-primary shadow-2xl">
                  <GraduationCap className="h-10 w-10 sm:h-12 sm:w-12 lg:h-14 lg:w-14 text-white" />
                </div>
                <div className="absolute -top-1 -right-1">
                  <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-400 animate-pulse" />
                </div>
              </div>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gradient-primary mb-2 leading-tight">
              Smart School Manager
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-muted-foreground mb-3">
              Welcome to the future of education
            </p>
            <Badge variant="secondary" className="px-2 sm:px-3 py-1 text-xs sm:text-sm">
              <Sparkles className="h-3 w-3 mr-1" />
              Advanced Learning Platform
            </Badge>
          </div>

          {/* Login Card */}
          <Card className="gradient-card advanced-shadow-lg animate-slide-up">
            <CardHeader className="pb-4 sm:pb-6 text-center">
              <CardTitle className="text-lg sm:text-xl lg:text-2xl">Sign In</CardTitle>
              <CardDescription className="text-xs sm:text-sm">
                Enter your credentials to access your dashboard
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 sm:space-y-6">
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs sm:text-sm font-semibold">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="Enter your email"
                    className="h-11 sm:h-12 text-sm sm:text-base border-border/50 focus:border-primary transition-colors"
                    autoComplete="email"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-xs sm:text-sm font-semibold">
                    Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Enter your password"
                    className="h-11 sm:h-12 text-sm sm:text-base border-border/50 focus:border-primary transition-colors"
                    autoComplete="current-password"
                  />
                </div>

                {error && (
                  <Alert variant="destructive" className="animate-scale-in">
                    <AlertDescription className="text-xs sm:text-sm">{error}</AlertDescription>
                  </Alert>
                )}

                <Button
                  type="submit"
                  className="w-full h-11 sm:h-12 text-sm sm:text-base touch-target bg-gradient-primary hover:opacity-90 transition-all duration-200 shadow-lg hover-lift"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Signing in...
                    </div>
                  ) : (
                    "Sign In"
                  )}
                </Button>
              </form>

              {/* Demo Accounts */}
              <div className="space-y-3 sm:space-y-4">
                <div className="text-center">
                  <p className="text-xs sm:text-sm font-semibold text-muted-foreground mb-3 sm:mb-4">
                    Try Demo Accounts
                  </p>
                </div>
                <div className="grid gap-2 sm:gap-3">
                  {demoAccounts.map((account, index) => (
                    <Button
                      key={account.role}
                      variant="outline"
                      onClick={() => fillDemoCredentials(account.email, account.password)}
                      className={`w-full justify-start p-3 sm:p-4 h-auto border-border/50 hover:border-primary/50 transition-all duration-200 hover-lift animate-slide-up`}
                      style={{ animationDelay: `${(index + 1) * 0.1}s` }}
                    >
                      <div className={`p-1.5 sm:p-2 rounded-lg ${account.bgColor} mr-2 sm:mr-3 flex-shrink-0`}>
                        <account.icon className={`h-4 w-4 sm:h-5 sm:w-5 ${account.color}`} />
                      </div>
                      <div className="text-left min-w-0 flex-1">
                        <p className="font-semibold text-xs sm:text-sm truncate">{account.role} Demo</p>
                        <p className="text-xs text-muted-foreground truncate">{account.email}</p>
                      </div>
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="text-center animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <p className="text-xs text-muted-foreground">
              Powered by Smart School Manager • Secure & Reliable
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
