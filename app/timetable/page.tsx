"use client"

import { useState } from "react"
import { ProtectedRoute } from "@/components/protected-route"
import { Sidebar } from "@/components/sidebar"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus, Edit, Trash2, Clock } from 'lucide-react'

// Mock timetable data
const timetableData = {
  "Class 10A": {
    Monday: [
      { time: "9:00-10:00", subject: "Mathematics", teacher: "Mr. Smith", room: "Room 101" },
      { time: "10:00-11:00", subject: "Physics", teacher: "Dr. Johnson", room: "Lab 1" },
      { time: "11:30-12:30", subject: "English", teacher: "Ms. Brown", room: "Room 102" },
      { time: "1:30-2:30", subject: "Chemistry", teacher: "Dr. Wilson", room: "Lab 2" },
    ],
    Tuesday: [
      { time: "9:00-10:00", subject: "English", teacher: "Ms. Brown", room: "Room 102" },
      { time: "10:00-11:00", subject: "Mathematics", teacher: "Mr. Smith", room: "Room 101" },
      { time: "11:30-12:30", subject: "History", teacher: "Mr. Davis", room: "Room 103" },
      { time: "1:30-2:30", subject: "Physics", teacher: "Dr. Johnson", room: "Lab 1" },
    ],
    Wednesday: [
      { time: "9:00-10:00", subject: "Chemistry", teacher: "Dr. Wilson", room: "Lab 2" },
      { time: "10:00-11:00", subject: "English", teacher: "Ms. Brown", room: "Room 102" },
      { time: "11:30-12:30", subject: "Mathematics", teacher: "Mr. Smith", room: "Room 101" },
      { time: "1:30-2:30", subject: "Geography", teacher: "Ms. Taylor", room: "Room 104" },
    ],
    Thursday: [
      { time: "9:00-10:00", subject: "Physics", teacher: "Dr. Johnson", room: "Lab 1" },
      { time: "10:00-11:00", subject: "History", teacher: "Mr. Davis", room: "Room 103" },
      { time: "11:30-12:30", subject: "Chemistry", teacher: "Dr. Wilson", room: "Lab 2" },
      { time: "1:30-2:30", subject: "Mathematics", teacher: "Mr. Smith", room: "Room 101" },
    ],
    Friday: [
      { time: "9:00-10:00", subject: "Geography", teacher: "Ms. Taylor", room: "Room 104" },
      { time: "10:00-11:00", subject: "Mathematics", teacher: "Mr. Smith", room: "Room 101" },
      { time: "11:30-12:30", subject: "Physics", teacher: "Dr. Johnson", room: "Lab 1" },
      { time: "1:30-2:30", subject: "English", teacher: "Ms. Brown", room: "Room 102" },
    ],
  },
}

// Add mock data for teacher and student specific timetables
const teacherTimetables = {
  "teacher@school.com": {
    Monday: [
      { time: "9:00-10:00", subject: "Mathematics", class: "Class 10A", room: "Room 101" },
      { time: "11:30-12:30", subject: "Mathematics", class: "Class 9A", room: "Room 101" },
    ],
    Tuesday: [
      { time: "10:00-11:00", subject: "Mathematics", class: "Class 10A", room: "Room 101" },
      { time: "1:30-2:30", subject: "Mathematics", class: "Class 9B", room: "Room 101" },
    ],
    Wednesday: [
      { time: "11:30-12:30", subject: "Mathematics", class: "Class 10A", room: "Room 101" },
      { time: "9:00-10:00", subject: "Mathematics", class: "Class 9A", room: "Room 101" },
    ],
    Thursday: [
      { time: "1:30-2:30", subject: "Mathematics", class: "Class 10A", room: "Room 101" },
      { time: "10:00-11:00", subject: "Mathematics", class: "Class 9B", room: "Room 101" },
    ],
    Friday: [
      { time: "10:00-11:00", subject: "Mathematics", class: "Class 10A", room: "Room 101" },
      { time: "1:30-2:30", subject: "Mathematics", class: "Class 9A", room: "Room 101" },
    ],
  },
}

const studentTimetables = {
  "student@school.com": {
    Monday: [
      { time: "9:00-10:00", subject: "Mathematics", teacher: "Mr. Smith", room: "Room 101" },
      { time: "10:00-11:00", subject: "Physics", teacher: "Dr. Johnson", room: "Lab 1" },
      { time: "11:30-12:30", subject: "English", teacher: "Ms. Brown", room: "Room 102" },
      { time: "1:30-2:30", subject: "Chemistry", teacher: "Dr. Wilson", room: "Lab 2" },
    ],
    Tuesday: [
      { time: "9:00-10:00", subject: "English", teacher: "Ms. Brown", room: "Room 102" },
      { time: "10:00-11:00", subject: "Mathematics", teacher: "Mr. Smith", room: "Room 101" },
      { time: "11:30-12:30", subject: "History", teacher: "Mr. Davis", room: "Room 103" },
      { time: "1:30-2:30", subject: "Physics", teacher: "Dr. Johnson", room: "Lab 1" },
    ],
    Wednesday: [
      { time: "9:00-10:00", subject: "Chemistry", teacher: "Dr. Wilson", room: "Lab 2" },
      { time: "10:00-11:00", subject: "English", teacher: "Ms. Brown", room: "Room 102" },
      { time: "11:30-12:30", subject: "Mathematics", teacher: "Mr. Smith", room: "Room 101" },
      { time: "1:30-2:30", subject: "Geography", teacher: "Ms. Taylor", room: "Room 104" },
    ],
    Thursday: [
      { time: "9:00-10:00", subject: "Physics", teacher: "Dr. Johnson", room: "Lab 1" },
      { time: "10:00-11:00", subject: "History", teacher: "Mr. Davis", room: "Room 103" },
      { time: "11:30-12:30", subject: "Chemistry", teacher: "Dr. Wilson", room: "Lab 2" },
      { time: "1:30-2:30", subject: "Mathematics", teacher: "Mr. Smith", room: "Room 101" },
    ],
    Friday: [
      { time: "9:00-10:00", subject: "Geography", teacher: "Ms. Taylor", room: "Room 104" },
      { time: "10:00-11:00", subject: "Mathematics", teacher: "Mr. Smith", room: "Room 101" },
      { time: "11:30-12:30", subject: "Physics", teacher: "Dr. Johnson", room: "Lab 1" },
      { time: "1:30-2:30", subject: "English", teacher: "Ms. Brown", room: "Room 102" },
    ],
  },
}

const classes = ["Class 10A", "Class 10B", "Class 9A", "Class 9B"]
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]

export default function TimetablePage() {
  const { user } = useAuth()
  const [selectedClass, setSelectedClass] = useState("Class 10A")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingSlot, setEditingSlot] = useState<any>(null)

  // Get appropriate timetable based on user role
  const getCurrentTimetable = () => {
    if (user?.role === "student") {
      return studentTimetables[user.email as keyof typeof studentTimetables] || {}
    } else if (user?.role === "teacher") {
      return teacherTimetables[user.email as keyof typeof teacherTimetables] || {}
    } else {
      return timetableData[selectedClass as keyof typeof timetableData] || {}
    }
  }

  const currentTimetable = getCurrentTimetable()
  const canEdit = user?.role === "admin"
  const isPersonalView = user?.role === "student" || user?.role === "teacher"

  const handleAddSlot = () => {
    setEditingSlot(null)
    setIsDialogOpen(true)
  }

  const handleEditSlot = (day: string, slot: any) => {
    setEditingSlot({ day, ...slot })
    setIsDialogOpen(true)
  }

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen gradient-bg">
        <Sidebar />

        <div className="flex-1 lg:ml-72 mobile-safe-area">
          <div className="responsive-container py-4 sm:py-6 lg:py-8">
            {/* Header */}
            <div className="mb-6 sm:mb-8 lg:mb-10 animate-fade-in">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gradient-primary mb-2 leading-tight">
                {isPersonalView ? "My Timetable" : "Class Timetable"}
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-muted-foreground">
                {user?.role === "student"
                  ? "Your personal class schedule"
                  : user?.role === "teacher"
                    ? "Your teaching schedule"
                    : canEdit
                      ? "Create, edit and view class timetables"
                      : "View class timetables"}
              </p>
            </div>

            {/* Controls - Only show for admin */}
            {!isPersonalView && (
              <Card className="gradient-card mb-6 sm:mb-8 lg:mb-10 animate-slide-up">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 flex-1">
                      <Label htmlFor="class-select" className="text-xs sm:text-sm font-medium whitespace-nowrap">
                        Select Class:
                      </Label>
                      <Select value={selectedClass} onValueChange={setSelectedClass}>
                        <SelectTrigger className="w-full sm:w-48 lg:w-56 h-10 sm:h-11 text-sm sm:text-base">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {classes.map((cls) => (
                            <SelectItem key={cls} value={cls}>
                              {cls}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {canEdit && (
                      <Button 
                        onClick={handleAddSlot} 
                        className="w-full sm:w-auto lg:w-auto h-10 sm:h-11 text-sm sm:text-base touch-target"
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        <span className="hidden sm:inline">Add Time Slot</span>
                        <span className="sm:hidden">Add Slot</span>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Timetable Grid */}
            <Card className="gradient-card advanced-shadow-lg animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <CardHeader className="pb-4 sm:pb-6">
                <CardTitle className="flex items-center gap-2 text-lg sm:text-xl lg:text-2xl">
                  <Clock className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
                  <span className="truncate">
                    {isPersonalView ? `${user?.name}'s Timetable` : `${selectedClass} Timetable`}
                  </span>
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  {isPersonalView ? "Your weekly schedule" : "Weekly class schedule"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto mobile-scroll">
                  <div className="grid grid-cols-6 gap-2 sm:gap-3 lg:gap-4 min-w-[600px] lg:min-w-0">
                    {/* Header */}
                    <div className="font-semibold text-center p-2 sm:p-3 lg:p-4 bg-muted rounded-lg text-xs sm:text-sm">
                      Time
                    </div>
                    {days.map((day) => (
                      <div
                        key={day}
                        className="font-semibold text-center p-2 sm:p-3 lg:p-4 bg-muted rounded-lg text-xs sm:text-sm"
                      >
                        <span className="hidden sm:inline">{day}</span>
                        <span className="sm:hidden">{day.slice(0, 3)}</span>
                      </div>
                    ))}

                    {/* Time slots */}
                    {["9:00-10:00", "10:00-11:00", "11:30-12:30", "1:30-2:30"].map((timeSlot) => (
                      <>
                        <div
                          key={timeSlot}
                          className="font-medium text-center p-2 sm:p-3 lg:p-4 bg-muted/50 rounded-lg flex items-center justify-center text-xs sm:text-sm"
                        >
                          <span className="hidden sm:inline">{timeSlot}</span>
                          <span className="sm:hidden">{timeSlot.split('-')[0]}</span>
                        </div>
                        {days.map((day) => {
                          const slot = currentTimetable[day]?.find((s) => s.time === timeSlot)
                          return (
                            <div key={`${day}-${timeSlot}`} className="p-1 sm:p-2">
                              {slot ? (
                                <div className="bg-white border rounded-lg p-2 sm:p-3 h-full relative group touch-target hover:shadow-md transition-shadow">
                                  <div className="text-xs sm:text-sm font-semibold text-blue-600 mb-1 truncate">
                                    {slot.subject}
                                  </div>
                                  <div className="text-xs text-muted-foreground mb-1 truncate">
                                    {user?.role === "teacher"
                                      ? slot.class
                                      : user?.role === "student"
                                        ? slot.teacher
                                        : slot.teacher}
                                  </div>
                                  <Badge variant="outline" className="text-xs px-1.5 py-0.5">
                                    {slot.room}
                                  </Badge>

                                  {canEdit && (
                                    <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                      <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => handleEditSlot(day, slot)}
                                        className="h-6 w-6 p-0 touch-target"
                                      >
                                        <Edit className="h-3 w-3" />
                                      </Button>
                                    </div>
                                  )}
                                </div>
                              ) : (
                                <div className="bg-muted/30 border-2 border-dashed border-muted-foreground/20 rounded-lg p-2 sm:p-3 h-full flex items-center justify-center min-h-[60px] sm:min-h-[80px]">
                                  {canEdit ? (
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={handleAddSlot}
                                      className="text-muted-foreground hover:text-foreground touch-target h-8 w-8 p-0"
                                    >
                                      <Plus className="h-4 w-4" />
                                    </Button>
                                  ) : (
                                    <span className="text-muted-foreground text-xs">Free</span>
                                  )}
                                </div>
                              )}
                            </div>
                          )
                        })}
                      </>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Add/Edit Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogContent className="w-[95vw] max-w-md mx-auto max-h-[90vh] overflow-y-auto mobile-scroll">
                <DialogHeader>
                  <DialogTitle className="text-lg sm:text-xl">
                    {editingSlot ? "Edit Time Slot" : "Add Time Slot"}
                  </DialogTitle>
                  <DialogDescription className="text-xs sm:text-sm">
                    {editingSlot ? "Modify the existing time slot" : "Create a new time slot for the timetable"}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 sm:space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="day" className="text-xs sm:text-sm font-medium">
                      Day
                    </Label>
                    <Select defaultValue={editingSlot?.day}>
                      <SelectTrigger className="h-10 sm:h-11 text-sm sm:text-base">
                        <SelectValue placeholder="Select day" />
                      </SelectTrigger>
                      <SelectContent>
                        {days.map((day) => (
                          <SelectItem key={day} value={day}>
                            {day}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="time" className="text-xs sm:text-sm font-medium">
                      Time
                    </Label>
                    <Select defaultValue={editingSlot?.time}>
                      <SelectTrigger className="h-10 sm:h-11 text-sm sm:text-base">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="9:00-10:00">9:00-10:00</SelectItem>
                        <SelectItem value="10:00-11:00">10:00-11:00</SelectItem>
                        <SelectItem value="11:30-12:30">11:30-12:30</SelectItem>
                        <SelectItem value="1:30-2:30">1:30-2:30</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-xs sm:text-sm font-medium">
                      Subject
                    </Label>
                    <Input
                      id="subject"
                      placeholder="Enter subject name"
                      defaultValue={editingSlot?.subject}
                      className="h-10 sm:h-11 text-sm sm:text-base"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="teacher" className="text-xs sm:text-sm font-medium">
                      Teacher
                    </Label>
                    <Input
                      id="teacher"
                      placeholder="Enter teacher name"
                      defaultValue={editingSlot?.teacher}
                      className="h-10 sm:h-11 text-sm sm:text-base"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="room" className="text-xs sm:text-sm font-medium">
                      Room
                    </Label>
                    <Input
                      id="room"
                      placeholder="Enter room number"
                      defaultValue={editingSlot?.room}
                      className="h-10 sm:h-11 text-sm sm:text-base"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <Button
                      onClick={() => {
                        setIsDialogOpen(false)
                        // In a real app, save the data here
                      }}
                      className="flex-1 h-10 sm:h-11 text-sm sm:text-base touch-target"
                    >
                      {editingSlot ? "Update" : "Add"} Slot
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => setIsDialogOpen(false)} 
                      className="flex-1 sm:flex-none h-10 sm:h-11 text-sm sm:text-base touch-target"
                    >
                      Cancel
                    </Button>
                    {editingSlot && (
                      <Button 
                        variant="destructive" 
                        className="flex-1 sm:flex-none h-10 sm:h-11 text-sm sm:text-base touch-target"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
