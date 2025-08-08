"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { Sidebar } from "@/components/sidebar"
import { Chatbot } from "@/components/chatbot"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, Calendar, FileText, CalendarDays, TrendingUp, Clock, BookOpen, Award, Sparkles, Target, Zap } from 'lucide-react'
import { useRouter } from "next/navigation"

export default function DashboardPage() {
  const { user } = useAuth()
  const router = useRouter()

  const getDashboardData = () => {
    switch (user?.role) {
      case "admin":
        return {
          title: "Admin Dashboard",
          subtitle: "Manage your school with powerful insights",
          stats: [
            { title: "Total Students", value: "1,234", icon: Users, color: "text-blue-600", bgColor: "bg-blue-50", trend: "+12%" },
            { title: "Total Teachers", value: "56", icon: BookOpen, color: "text-emerald-600", bgColor: "bg-emerald-50", trend: "+3%" },
            { title: "Active Classes", value: "24", icon: Calendar, color: "text-purple-600", bgColor: "bg-purple-50", trend: "+2%" },
            { title: "Upcoming Events", value: "8", icon: CalendarDays, color: "text-orange-600", bgColor: "bg-orange-50", trend: "+5%" },
          ],
          widgets: [
            { title: "Today's Attendance", value: "92%", description: "Overall attendance rate", trend: "+2.5%", icon: Target, color: "text-green-600" },
            { title: "Next Event", value: "Science Fair", description: "Tomorrow at 10:00 AM", trend: "24h", icon: Sparkles, color: "text-purple-600" },
            { title: "Report Cards", value: "156", description: "Generated this month", trend: "+12", icon: FileText, color: "text-blue-600" },
          ],
        }
      case "teacher":
        return {
          title: "Teacher Dashboard",
          subtitle: "Empower your students with excellence",
          stats: [
            { title: "My Classes", value: "6", icon: BookOpen, color: "text-blue-600", bgColor: "bg-blue-50", trend: "+1%" },
            { title: "Students", value: "180", icon: Users, color: "text-emerald-600", bgColor: "bg-emerald-50", trend: "+5%" },
            { title: "Assignments", value: "12", icon: FileText, color: "text-purple-600", bgColor: "bg-purple-50", trend: "+3%" },
            { title: "Events", value: "3", icon: CalendarDays, color: "text-orange-600", bgColor: "bg-orange-50", trend: "+1%" },
          ],
          widgets: [
            { title: "Today's Attendance", value: "89%", description: "Your classes average", trend: "+1.2%", icon: Target, color: "text-green-600" },
            { title: "Next Class", value: "Math 10A", description: "Today at 2:00 PM", trend: "2h", icon: Clock, color: "text-blue-600" },
            { title: "Pending Reports", value: "8", description: "Report cards to complete", trend: "Due soon", icon: Zap, color: "text-orange-600" },
          ],
        }
      case "student":
        return {
          title: "Student Dashboard",
          subtitle: "Track your academic journey",
          stats: [
            { title: "My Attendance", value: "94%", icon: Clock, color: "text-blue-600", bgColor: "bg-blue-50", trend: "+2%" },
            { title: "Subjects", value: "8", icon: BookOpen, color: "text-emerald-600", bgColor: "bg-emerald-50", trend: "0%" },
            { title: "Assignments", value: "5", icon: FileText, color: "text-purple-600", bgColor: "bg-purple-50", trend: "-2%" },
            { title: "Events", value: "2", icon: CalendarDays, color: "text-orange-600", bgColor: "bg-orange-50", trend: "+1%" },
          ],
          widgets: [
            { title: "Overall Grade", value: "A-", description: "Current semester average", trend: "+0.2", icon: Award, color: "text-green-600" },
            { title: "Latest Report", value: "Mid-term", description: "Available for download", trend: "New", icon: FileText, color: "text-blue-600" },
          ],
        }
      default:
        return { title: "Dashboard", subtitle: "", stats: [], widgets: [] }
    }
  }

  const dashboardData = getDashboardData()

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen gradient-bg">
        <Sidebar />

        <div className="flex-1 lg:ml-72 mobile-safe-area">
          <div className="responsive-container py-4 sm:py-6 lg:py-8">
            {/* Header Section */}
            <div className="mb-6 sm:mb-8 lg:mb-10 animate-fade-in">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-6">
                <div className="space-y-2 sm:space-y-3">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gradient-primary leading-tight">
                    {dashboardData.title}
                  </h1>
                  <p className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-2xl">
                    {dashboardData.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Welcome back, {user?.name}! 👋
                  </p>
                </div>
                <div className="flex items-center gap-2 lg:gap-3">
                  <Badge variant="secondary" className="px-3 py-1.5 text-xs sm:text-sm">
                    <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5" />
                    {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8 lg:mb-10">
              {dashboardData.stats.map((stat, index) => (
                <Card 
                  key={index} 
                  className="gradient-card hover-lift animate-slide-up touch-target" 
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-3 sm:p-4 lg:p-6">
                    <div className="flex items-center justify-between mb-2 sm:mb-3">
                      <div className={`p-1.5 sm:p-2 lg:p-3 rounded-lg sm:rounded-xl ${stat.bgColor}`}>
                        <stat.icon className={`h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 ${stat.color}`} />
                      </div>
                      <Badge variant="outline" className="text-xs text-green-600 border-green-200 px-1.5 py-0.5">
                        {stat.trend}
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs sm:text-sm font-medium text-muted-foreground truncate">
                        {stat.title}
                      </p>
                      <p className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-foreground">
                        {stat.value}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Widgets Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8 lg:mb-10">
              {dashboardData.widgets.map((widget, index) => (
                <Card 
                  key={index} 
                  className="gradient-card hover-lift animate-slide-up" 
                  style={{ animationDelay: `${(index + 4) * 0.1}s` }}
                >
                  <CardHeader className="pb-2 sm:pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm sm:text-base lg:text-lg flex items-center gap-2">
                        <widget.icon className={`h-4 w-4 sm:h-5 sm:w-5 ${widget.color}`} />
                        <span className="truncate">{widget.title}</span>
                      </CardTitle>
                      <Badge variant="secondary" className="text-green-600 text-xs px-2 py-0.5 flex-shrink-0">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        {widget.trend}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="mb-2">
                      <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground">
                        {widget.value}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">
                      {widget.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Actions */}
            <Card className="gradient-card advanced-shadow-lg animate-slide-up" style={{ animationDelay: '0.7s' }}>
              <CardHeader className="pb-4 sm:pb-6">
                <div className="flex items-center gap-2 sm:gap-3">
                  <Zap className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                  <CardTitle className="text-base sm:text-lg lg:text-xl">Quick Actions</CardTitle>
                </div>
                <CardDescription className="text-xs sm:text-sm">
                  Frequently used features for faster workflow
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4">
                  {user?.role === "admin" && (
                    <>
                      <Button
                        variant="outline"
                        className="h-16 sm:h-20 lg:h-24 flex-col bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:from-blue-100 hover:to-blue-200 touch-target hover-lift p-2 sm:p-3"
                        onClick={() => router.push("/attendance")}
                      >
                        <Users className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 mb-1 sm:mb-2 text-blue-600" />
                        <span className="text-xs sm:text-sm font-medium text-center leading-tight">
                          Manage Users
                        </span>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-16 sm:h-20 lg:h-24 flex-col bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 hover:from-purple-100 hover:to-purple-200 touch-target hover-lift p-2 sm:p-3"
                        onClick={() => router.push("/timetable")}
                      >
                        <Calendar className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 mb-1 sm:mb-2 text-purple-600" />
                        <span className="text-xs sm:text-sm font-medium text-center leading-tight">
                          Create Timetable
                        </span>
                      </Button>
                    </>
                  )}
                  {(user?.role === "admin" || user?.role === "teacher") && (
                    <>
                      <Button
                        variant="outline"
                        className="h-16 sm:h-20 lg:h-24 flex-col bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200 hover:from-emerald-100 hover:to-emerald-200 touch-target hover-lift p-2 sm:p-3"
                        onClick={() => router.push("/attendance")}
                      >
                        <Users className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 mb-1 sm:mb-2 text-emerald-600" />
                        <span className="text-xs sm:text-sm font-medium text-center leading-tight">
                          Mark Attendance
                        </span>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-16 sm:h-20 lg:h-24 flex-col bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 hover:from-orange-100 hover:to-orange-200 touch-target hover-lift p-2 sm:p-3"
                        onClick={() => router.push("/report-card")}
                      >
                        <FileText className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 mb-1 sm:mb-2 text-orange-600" />
                        <span className="text-xs sm:text-sm font-medium text-center leading-tight">
                          Generate Reports
                        </span>
                      </Button>
                    </>
                  )}
                  <Button
                    variant="outline"
                    className="h-16 sm:h-20 lg:h-24 flex-col bg-gradient-to-br from-pink-50 to-pink-100 border-pink-200 hover:from-pink-100 hover:to-pink-200 touch-target hover-lift p-2 sm:p-3"
                    onClick={() => router.push("/events")}
                  >
                    <CalendarDays className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 mb-1 sm:mb-2 text-pink-600" />
                    <span className="text-xs sm:text-sm font-medium text-center leading-tight">
                      View Events
                    </span>
                  </Button>
                  {user?.role === "student" && (
                    <>
                      <Button
                        variant="outline"
                        className="h-16 sm:h-20 lg:h-24 flex-col bg-gradient-to-br from-indigo-50 to-indigo-100 border-indigo-200 hover:from-indigo-100 hover:to-indigo-200 touch-target hover-lift p-2 sm:p-3"
                        onClick={() => router.push("/timetable")}
                      >
                        <Calendar className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 mb-1 sm:mb-2 text-indigo-600" />
                        <span className="text-xs sm:text-sm font-medium text-center leading-tight">
                          My Timetable
                        </span>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-16 sm:h-20 lg:h-24 flex-col bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200 hover:from-teal-100 hover:to-teal-200 touch-target hover-lift p-2 sm:p-3"
                        onClick={() => router.push("/report-card")}
                      >
                        <Award className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 mb-1 sm:mb-2 text-teal-600" />
                        <span className="text-xs sm:text-sm font-medium text-center leading-tight">
                          View Grades
                        </span>
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* AI Chatbot */}
        <Chatbot dashboardData={dashboardData} />
      </div>
    </ProtectedRoute>
  )
}
