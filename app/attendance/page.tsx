"use client"

import { useState } from "react"
import { ProtectedRoute } from "@/components/protected-route"
import { Sidebar } from "@/components/sidebar"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Download, Users, TrendingUp } from 'lucide-react'
import { format } from "date-fns"
import { cn } from "@/lib/utils"

// Mock data
const classes = [
  { id: "1", name: "Class 10A", subject: "Mathematics" },
  { id: "2", name: "Class 10B", subject: "Physics" },
  { id: "3", name: "Class 9A", subject: "Chemistry" },
]

const students = [
  { id: "1", name: "Alice Johnson", rollNo: "001", present: true },
  { id: "2", name: "Bob Smith", rollNo: "002", present: true },
  { id: "3", name: "Charlie Brown", rollNo: "003", present: false },
  { id: "4", name: "Diana Prince", rollNo: "004", present: true },
  { id: "5", name: "Edward Norton", rollNo: "005", present: true },
  { id: "6", name: "Fiona Green", rollNo: "006", present: false },
]

export default function AttendancePage() {
  const { user } = useAuth()
  const [selectedClass, setSelectedClass] = useState("")
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [attendanceData, setAttendanceData] = useState(students)

  const handleAttendanceChange = (studentId: string, present: boolean) => {
    setAttendanceData((prev) => prev.map((student) => (student.id === studentId ? { ...student, present } : student)))
  }

  const presentCount = attendanceData.filter((s) => s.present).length
  const totalCount = attendanceData.length
  const attendancePercentage = Math.round((presentCount / totalCount) * 100)

  const saveAttendance = () => {
    // In a real app, this would save to the backend
    alert("Attendance saved successfully!")
  }

  return (
    <ProtectedRoute allowedRoles={["admin", "teacher"]}>
      <div className="flex min-h-screen gradient-bg">
        <Sidebar />

        <div className="flex-1 lg:ml-72 mobile-safe-area">
          <div className="responsive-container py-4 sm:py-6 lg:py-8">
            {/* Header */}
            <div className="mb-6 sm:mb-8 lg:mb-10 animate-fade-in">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gradient-primary mb-2 leading-tight">
                Student Attendance
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-muted-foreground">
                Mark daily attendance and view reports
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8 lg:mb-10">
              <Card className="gradient-card hover-lift animate-slide-up">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1 truncate">
                        Present Today
                      </p>
                      <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-green-600">
                        {presentCount}
                      </p>
                    </div>
                    <div className="p-2 sm:p-3 rounded-xl bg-green-50 flex-shrink-0">
                      <Users className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="gradient-card hover-lift animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1 truncate">
                        Total Students
                      </p>
                      <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-600">
                        {totalCount}
                      </p>
                    </div>
                    <div className="p-2 sm:p-3 rounded-xl bg-blue-50 flex-shrink-0">
                      <Users className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="gradient-card hover-lift animate-slide-up sm:col-span-2 lg:col-span-1" style={{ animationDelay: '0.2s' }}>
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1 truncate">
                        Attendance Rate
                      </p>
                      <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-purple-600">
                        {attendancePercentage}%
                      </p>
                    </div>
                    <div className="p-2 sm:p-3 rounded-xl bg-purple-50 flex-shrink-0">
                      <TrendingUp className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Attendance Form */}
            <Card className="gradient-card advanced-shadow-lg mb-6 sm:mb-8 lg:mb-10 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <CardHeader className="pb-4 sm:pb-6">
                <CardTitle className="text-lg sm:text-xl lg:text-2xl">Mark Attendance</CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Select class and date to mark attendance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:gap-6">
                  <div className="space-y-2">
                    <label className="text-xs sm:text-sm font-medium block">Select Class</label>
                    <Select value={selectedClass} onValueChange={setSelectedClass}>
                      <SelectTrigger className="h-11 sm:h-12 text-sm sm:text-base">
                        <SelectValue placeholder="Choose a class" />
                      </SelectTrigger>
                      <SelectContent>
                        {classes.map((cls) => (
                          <SelectItem key={cls.id} value={cls.id}>
                            {cls.name} - {cls.subject}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs sm:text-sm font-medium block">Select Date</label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal h-11 sm:h-12 text-sm sm:text-base",
                            !selectedDate && "text-muted-foreground",
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4 flex-shrink-0" />
                          <span className="truncate">
                            {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                          </span>
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={(date) => date && setSelectedDate(date)}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                {selectedClass && (
                  <div className="space-y-4 sm:space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <h3 className="text-base sm:text-lg lg:text-xl font-semibold">Student List</h3>
                      <Badge variant="outline" className="text-sm sm:text-base px-3 py-1 self-start sm:self-auto">
                        {presentCount}/{totalCount} Present
                      </Badge>
                    </div>

                    <div className="space-y-3 sm:space-y-4">
                      {attendanceData.map((student) => (
                        <div
                          key={student.id}
                          className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 sm:p-4 lg:p-5 border rounded-lg sm:rounded-xl hover:bg-accent/50 transition-colors touch-target"
                        >
                          <div className="flex items-center space-x-3 sm:space-x-4 mb-3 sm:mb-0 w-full sm:w-auto">
                            <Checkbox
                              id={student.id}
                              checked={student.present}
                              onCheckedChange={(checked) => handleAttendanceChange(student.id, checked as boolean)}
                              className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="font-medium text-sm sm:text-base truncate">{student.name}</p>
                              <p className="text-xs sm:text-sm text-muted-foreground">Roll No: {student.rollNo}</p>
                            </div>
                          </div>
                          <Badge 
                            variant={student.present ? "default" : "destructive"}
                            className="text-xs sm:text-sm px-2 sm:px-3 py-1 self-start sm:self-auto"
                          >
                            {student.present ? "Present" : "Absent"}
                          </Badge>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
                      <Button onClick={saveAttendance} className="flex-1 h-11 sm:h-12 text-sm sm:text-base touch-target">
                        Save Attendance
                      </Button>
                      <Button variant="outline" className="flex-1 sm:flex-none h-11 sm:h-12 text-sm sm:text-base touch-target">
                        <Download className="mr-2 h-4 w-4" />
                        Export Report
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Attendance */}
            <Card className="gradient-card animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <CardHeader className="pb-4 sm:pb-6">
                <CardTitle className="text-lg sm:text-xl lg:text-2xl">Recent Attendance Records</CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Last 7 days attendance summary
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 sm:space-y-4">
                  {[...Array(7)].map((_, index) => {
                    const date = new Date()
                    date.setDate(date.getDate() - index)
                    const attendance = Math.floor(Math.random() * 20) + 80

                    return (
                      <div key={index} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 sm:p-4 lg:p-5 border rounded-lg sm:rounded-xl hover:bg-accent/50 transition-colors">
                        <div className="mb-3 sm:mb-0 min-w-0 flex-1">
                          <p className="font-medium text-sm sm:text-base truncate">
                            {format(date, "EEEE, MMM dd")}
                          </p>
                          <p className="text-xs sm:text-sm text-muted-foreground truncate">
                            Class 10A - Mathematics
                          </p>
                        </div>
                        <div className="text-left sm:text-right self-start sm:self-auto">
                          <Badge
                            variant={attendance >= 90 ? "default" : attendance >= 75 ? "secondary" : "destructive"}
                            className="text-sm sm:text-base px-2 sm:px-3 py-1 mb-1"
                          >
                            {attendance}%
                          </Badge>
                          <p className="text-xs sm:text-sm text-muted-foreground">
                            {Math.floor((attendance / 100) * totalCount)}/{totalCount} students
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
