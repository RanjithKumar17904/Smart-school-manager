"use client"

import { useState } from "react"
import { ProtectedRoute } from "@/components/protected-route"
import { Sidebar } from "@/components/sidebar"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarDays, MapPin, Clock, Users, Plus, Edit, CalendarIcon, CheckCircle, XCircle } from 'lucide-react'
import { format } from "date-fns"

// Mock events data
const eventsData = [
  {
    id: "1",
    title: "Science Fair 2024",
    description: "Annual science exhibition showcasing student projects and innovations.",
    date: new Date("2024-03-15"),
    time: "10:00 AM",
    location: "Main Auditorium",
    category: "Academic",
    maxParticipants: 200,
    registeredCount: 156,
    status: "upcoming",
    organizer: "Science Department",
  },
  {
    id: "2",
    title: "Sports Day",
    description: "Inter-class sports competition with various athletic events.",
    date: new Date("2024-03-20"),
    time: "9:00 AM",
    location: "School Playground",
    category: "Sports",
    maxParticipants: 500,
    registeredCount: 423,
    status: "upcoming",
    organizer: "Sports Department",
  },
  {
    id: "3",
    title: "Cultural Festival",
    description: "Celebration of arts, music, and cultural diversity.",
    date: new Date("2024-03-25"),
    time: "6:00 PM",
    location: "School Auditorium",
    category: "Cultural",
    maxParticipants: 300,
    registeredCount: 89,
    status: "upcoming",
    organizer: "Cultural Committee",
  },
  {
    id: "4",
    title: "Parent-Teacher Meeting",
    description: "Quarterly meeting to discuss student progress.",
    date: new Date("2024-02-28"),
    time: "2:00 PM",
    location: "Classrooms",
    category: "Academic",
    maxParticipants: 150,
    registeredCount: 150,
    status: "completed",
    organizer: "Administration",
  },
]

const categories = ["Academic", "Sports", "Cultural", "Social", "Other"]

export default function EventsPage() {
  const { user } = useAuth()
  const [events, setEvents] = useState(eventsData)
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<any>(null)
  const [registeredEvents, setRegisteredEvents] = useState<string[]>(["1", "4"])

  const canManageEvents = user?.role === "admin"
  const isStudent = user?.role === "student"

  const filteredEvents = events.filter((event) => selectedCategory === "All" || event.category === selectedCategory)

  const upcomingEvents = filteredEvents.filter((event) => event.status === "upcoming")
  const completedEvents = filteredEvents.filter((event) => event.status === "completed")

  const handleRegisterEvent = (eventId: string) => {
    if (registeredEvents.includes(eventId)) {
      setRegisteredEvents((prev) => prev.filter((id) => id !== eventId))
    } else {
      setRegisteredEvents((prev) => [...prev, eventId])
    }
  }

  const handleViewEvent = (event: any) => {
    setSelectedEvent(event)
    setIsViewDialogOpen(true)
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Academic":
        return "bg-blue-100 text-blue-800"
      case "Sports":
        return "bg-green-100 text-green-800"
      case "Cultural":
        return "bg-purple-100 text-purple-800"
      case "Social":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming":
        return "bg-green-100 text-green-800"
      case "completed":
        return "bg-gray-100 text-gray-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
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
                Event Management
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-muted-foreground">
                {canManageEvents ? "Create and manage school events" : "View and register for school events"}
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8 lg:mb-10">
              <Card className="gradient-card hover-lift animate-slide-up">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1 truncate">
                        Total Events
                      </p>
                      <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-600">
                        {events.length}
                      </p>
                    </div>
                    <div className="p-2 sm:p-3 rounded-xl bg-blue-50 flex-shrink-0">
                      <CalendarDays className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="gradient-card hover-lift animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1 truncate">
                        Upcoming
                      </p>
                      <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-green-600">
                        {upcomingEvents.length}
                      </p>
                    </div>
                    <div className="p-2 sm:p-3 rounded-xl bg-green-50 flex-shrink-0">
                      <Clock className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="gradient-card hover-lift animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1 truncate">
                        {isStudent ? "Registered" : "Completed"}
                      </p>
                      <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-purple-600">
                        {isStudent ? registeredEvents.length : completedEvents.length}
                      </p>
                    </div>
                    <div className="p-2 sm:p-3 rounded-xl bg-purple-50 flex-shrink-0">
                      {isStudent ? (
                        <CheckCircle className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-purple-600" />
                      ) : (
                        <Users className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-purple-600" />
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="gradient-card hover-lift animate-slide-up col-span-2 lg:col-span-1" style={{ animationDelay: '0.3s' }}>
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1 truncate">
                        Total Participants
                      </p>
                      <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-orange-600">
                        {events.reduce((sum, event) => sum + event.registeredCount, 0)}
                      </p>
                    </div>
                    <div className="p-2 sm:p-3 rounded-xl bg-orange-50 flex-shrink-0">
                      <Users className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-orange-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Controls */}
            <Card className="gradient-card mb-6 sm:mb-8 lg:mb-10 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <CardContent className="p-4 sm:p-6">
                <div className="flex flex-col gap-4 sm:gap-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
                      <Label className="text-xs sm:text-sm font-medium whitespace-nowrap">Filter by Category:</Label>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          variant={selectedCategory === "All" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedCategory("All")}
                          className="h-8 sm:h-9 text-xs sm:text-sm touch-target"
                        >
                          All
                        </Button>
                        {categories.map((category) => (
                          <Button
                            key={category}
                            variant={selectedCategory === category ? "default" : "outline"}
                            size="sm"
                            onClick={() => setSelectedCategory(category)}
                            className="h-8 sm:h-9 text-xs sm:text-sm touch-target"
                          >
                            {category}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {canManageEvents && (
                      <Button 
                        onClick={() => setIsCreateDialogOpen(true)}
                        className="w-full sm:w-auto h-10 sm:h-11 text-sm sm:text-base touch-target"
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Create Event
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Events Grid */}
            <div className="space-y-6 sm:space-y-8 lg:space-y-10">
              {/* Upcoming Events */}
              <div className="animate-slide-up" style={{ animationDelay: '0.5s' }}>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-4 sm:mb-6">
                  Upcoming Events
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                  {upcomingEvents.map((event, index) => (
                    <Card key={event.id} className="gradient-card hover-lift animate-slide-up" style={{ animationDelay: `${0.6 + index * 0.1}s` }}>
                      <CardHeader className="p-4 sm:p-6">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <CardTitle className="text-base sm:text-lg lg:text-xl line-clamp-2">
                              {event.title}
                            </CardTitle>
                            <CardDescription className="mt-2 text-xs sm:text-sm line-clamp-3">
                              {event.description}
                            </CardDescription>
                          </div>
                          <Badge className={`${getCategoryColor(event.category)} text-xs sm:text-sm px-2 py-1 flex-shrink-0`}>
                            {event.category}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="p-4 sm:p-6 pt-0">
                        <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                          <div className="flex items-center text-xs sm:text-sm text-muted-foreground">
                            <CalendarIcon className="mr-2 h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                            <span className="truncate">{format(event.date, "PPP")}</span>
                          </div>
                          <div className="flex items-center text-xs sm:text-sm text-muted-foreground">
                            <Clock className="mr-2 h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                            <span>{event.time}</span>
                          </div>
                          <div className="flex items-center text-xs sm:text-sm text-muted-foreground">
                            <MapPin className="mr-2 h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                            <span className="truncate">{event.location}</span>
                          </div>
                          <div className="flex items-center text-xs sm:text-sm text-muted-foreground">
                            <Users className="mr-2 h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                            <span>{event.registeredCount}/{event.maxParticipants} registered</span>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2 sm:gap-3">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => handleViewEvent(event)} 
                            className="w-full h-9 sm:h-10 text-xs sm:text-sm touch-target"
                          >
                            View Details
                          </Button>

                          <div className="flex gap-2">
                            {isStudent && (
                              <Button
                                size="sm"
                                variant={registeredEvents.includes(event.id) ? "destructive" : "default"}
                                onClick={() => handleRegisterEvent(event.id)}
                                className="flex-1 h-9 sm:h-10 text-xs sm:text-sm touch-target"
                              >
                                {registeredEvents.includes(event.id) ? (
                                  <>
                                    <XCircle className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                                    <span className="hidden sm:inline">Unregister</span>
                                    <span className="sm:hidden">Leave</span>
                                  </>
                                ) : (
                                  <>
                                    <CheckCircle className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                                    <span className="hidden sm:inline">Register</span>
                                    <span className="sm:hidden">Join</span>
                                  </>
                                )}
                              </Button>
                            )}

                            {canManageEvents && (
                              <Button 
                                variant="outline" 
                                size="sm"
                                className="flex-shrink-0 h-9 sm:h-10 w-9 sm:w-10 p-0 touch-target"
                              >
                                <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Completed Events */}
              {completedEvents.length > 0 && (
                <div className="animate-slide-up" style={{ animationDelay: '0.8s' }}>
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-4 sm:mb-6">
                    Completed Events
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                    {completedEvents.map((event, index) => (
                      <Card key={event.id} className="gradient-card opacity-75 hover-lift animate-slide-up" style={{ animationDelay: `${0.9 + index * 0.1}s` }}>
                        <CardHeader className="p-4 sm:p-6">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0 flex-1">
                              <CardTitle className="text-base sm:text-lg lg:text-xl line-clamp-2">
                                {event.title}
                              </CardTitle>
                              <CardDescription className="mt-2 text-xs sm:text-sm line-clamp-3">
                                {event.description}
                              </CardDescription>
                            </div>
                            <Badge className={`${getStatusColor(event.status)} text-xs sm:text-sm px-2 py-1 flex-shrink-0`}>
                              Completed
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent className="p-4 sm:p-6 pt-0">
                          <div className="space-y-2 sm:space-y-3 mb-4">
                            <div className="flex items-center text-xs sm:text-sm text-muted-foreground">
                              <CalendarIcon className="mr-2 h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                              <span className="truncate">{format(event.date, "PPP")}</span>
                            </div>
                            <div className="flex items-center text-xs sm:text-sm text-muted-foreground">
                              <Users className="mr-2 h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                              <span>{event.registeredCount} participants</span>
                            </div>
                          </div>

                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleViewEvent(event)}
                            className="w-full h-9 sm:h-10 text-xs sm:text-sm touch-target"
                          >
                            View Details
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Create Event Dialog */}
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogContent className="w-[95vw] max-w-2xl mx-auto max-h-[90vh] overflow-y-auto mobile-scroll">
                <DialogHeader>
                  <DialogTitle className="text-lg sm:text-xl">Create New Event</DialogTitle>
                  <DialogDescription className="text-xs sm:text-sm">
                    Fill in the details to create a new school event
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 sm:space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-xs sm:text-sm font-medium">Event Title</Label>
                    <Input 
                      id="title" 
                      placeholder="Enter event title" 
                      className="h-10 sm:h-11 text-sm sm:text-base"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-xs sm:text-sm font-medium">Description</Label>
                    <Textarea 
                      id="description" 
                      placeholder="Enter event description" 
                      rows={3} 
                      className="text-sm sm:text-base resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="category" className="text-xs sm:text-sm font-medium">Category</Label>
                      <select className="w-full p-2 sm:p-3 border rounded-md text-sm sm:text-base h-10 sm:h-11">
                        {categories.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="maxParticipants" className="text-xs sm:text-sm font-medium">Max Participants</Label>
                      <Input 
                        id="maxParticipants" 
                        type="number" 
                        placeholder="100" 
                        className="h-10 sm:h-11 text-sm sm:text-base"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs sm:text-sm font-medium">Event Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-start text-left font-normal bg-transparent h-10 sm:h-11 text-sm sm:text-base"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            Pick a date
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar mode="single" initialFocus />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="time" className="text-xs sm:text-sm font-medium">Time</Label>
                      <Input 
                        id="time" 
                        type="time" 
                        className="h-10 sm:h-11 text-sm sm:text-base"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location" className="text-xs sm:text-sm font-medium">Location</Label>
                    <Input 
                      id="location" 
                      placeholder="Enter event location" 
                      className="h-10 sm:h-11 text-sm sm:text-base"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <Button
                      onClick={() => {
                        setIsCreateDialogOpen(false)
                        alert("Event created successfully!")
                      }}
                      className="flex-1 h-10 sm:h-11 text-sm sm:text-base touch-target"
                    >
                      Create Event
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => setIsCreateDialogOpen(false)}
                      className="flex-1 sm:flex-none h-10 sm:h-11 text-sm sm:text-base touch-target"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            {/* View Event Dialog */}
            <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
              <DialogContent className="w-[95vw] max-w-2xl mx-auto max-h-[90vh] overflow-y-auto mobile-scroll">
                <DialogHeader>
                  <DialogTitle className="text-lg sm:text-xl">Event Details</DialogTitle>
                </DialogHeader>

                {selectedEvent && (
                  <div className="space-y-4 sm:space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <h2 className="text-xl sm:text-2xl font-bold line-clamp-2">{selectedEvent.title}</h2>
                        <p className="text-muted-foreground mt-2 text-sm sm:text-base line-clamp-4">
                          {selectedEvent.description}
                        </p>
                      </div>
                      <Badge className={`${getCategoryColor(selectedEvent.category)} text-sm px-3 py-1 flex-shrink-0`}>
                        {selectedEvent.category}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <div className="space-y-3 sm:space-y-4">
                        <div className="flex items-center">
                          <CalendarIcon className="mr-3 h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground flex-shrink-0" />
                          <div className="min-w-0">
                            <p className="font-medium text-sm sm:text-base">Date</p>
                            <p className="text-muted-foreground text-xs sm:text-sm truncate">
                              {format(selectedEvent.date, "PPP")}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <Clock className="mr-3 h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground flex-shrink-0" />
                          <div>
                            <p className="font-medium text-sm sm:text-base">Time</p>
                            <p className="text-muted-foreground text-xs sm:text-sm">{selectedEvent.time}</p>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-3 sm:space-y-4">
                        <div className="flex items-center">
                          <MapPin className="mr-3 h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground flex-shrink-0" />
                          <div className="min-w-0">
                            <p className="font-medium text-sm sm:text-base">Location</p>
                            <p className="text-muted-foreground text-xs sm:text-sm truncate">
                              {selectedEvent.location}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <Users className="mr-3 h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground flex-shrink-0" />
                          <div>
                            <p className="font-medium text-sm sm:text-base">Participants</p>
                            <p className="text-muted-foreground text-xs sm:text-sm">
                              {selectedEvent.registeredCount}/{selectedEvent.maxParticipants}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        <strong>Organized by:</strong> {selectedEvent.organizer}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-4">
                      {isStudent && selectedEvent.status === "upcoming" && (
                        <Button
                          variant={registeredEvents.includes(selectedEvent.id) ? "destructive" : "default"}
                          onClick={() => handleRegisterEvent(selectedEvent.id)}
                          className="flex-1 h-10 sm:h-11 text-sm sm:text-base touch-target"
                        >
                          {registeredEvents.includes(selectedEvent.id) ? (
                            <>
                              <XCircle className="mr-2 h-4 w-4" />
                              Unregister
                            </>
                          ) : (
                            <>
                              <CheckCircle className="mr-2 h-4 w-4" />
                              Register
                            </>
                          )}
                        </Button>
                      )}
                      <Button 
                        variant="outline" 
                        onClick={() => setIsViewDialogOpen(false)}
                        className="flex-1 sm:flex-none h-10 sm:h-11 text-sm sm:text-base touch-target"
                      >
                        Close
                      </Button>
                    </div>
                  </div>
                )}
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
