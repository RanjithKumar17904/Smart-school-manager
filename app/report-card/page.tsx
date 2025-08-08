"use client"

import { useState } from "react"
import { ProtectedRoute } from "@/components/protected-route"
import { Sidebar } from "@/components/sidebar"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Download, FileText, Plus, Edit, Award, TrendingUp } from 'lucide-react'

// Mock data
const students = [
  { id: "1", name: "Alice Johnson", rollNo: "001", class: "Class 10A" },
  { id: "2", name: "Bob Smith", rollNo: "002", class: "Class 10A" },
  { id: "3", name: "Charlie Brown", rollNo: "003", class: "Class 10A" },
]

const subjects = ["Mathematics", "Physics", "Chemistry", "English", "History", "Geography"]

const reportCards = [
  {
    id: "1",
    student: "Alice Johnson",
    rollNo: "001",
    class: "Class 10A",
    term: "Mid-term 2024",
    totalMarks: 600,
    obtainedMarks: 520,
    percentage: 86.7,
    grade: "A",
    subjects: [
      { name: "Mathematics", marks: 92, total: 100, grade: "A+" },
      { name: "Physics", marks: 88, total: 100, grade: "A" },
      { name: "Chemistry", marks: 85, total: 100, grade: "A" },
      { name: "English", marks: 90, total: 100, grade: "A+" },
      { name: "History", marks: 82, total: 100, grade: "A" },
      { name: "Geography", marks: 83, total: 100, grade: "A" },
    ],
  },
  {
    id: "2",
    student: "Bob Smith",
    rollNo: "002",
    class: "Class 10A",
    term: "Mid-term 2024",
    totalMarks: 600,
    obtainedMarks: 465,
    percentage: 77.5,
    grade: "B+",
    subjects: [
      { name: "Mathematics", marks: 78, total: 100, grade: "B+" },
      { name: "Physics", marks: 75, total: 100, grade: "B" },
      { name: "Chemistry", marks: 80, total: 100, grade: "A-" },
      { name: "English", marks: 82, total: 100, grade: "A" },
      { name: "History", marks: 76, total: 100, grade: "B+" },
      { name: "Geography", marks: 74, total: 100, grade: "B" },
    ],
  },
]

// Add student-specific report card data
const studentReportCards = {
  "student@school.com": [
    {
      id: "student-1",
      student: "Mike Student",
      rollNo: "003",
      class: "Class 10A",
      term: "Mid-term 2024",
      totalMarks: 600,
      obtainedMarks: 485,
      percentage: 80.8,
      grade: "A-",
      subjects: [
        { name: "Mathematics", marks: 85, total: 100, grade: "A" },
        { name: "Physics", marks: 78, total: 100, grade: "B+" },
        { name: "Chemistry", marks: 82, total: 100, grade: "A" },
        { name: "English", marks: 88, total: 100, grade: "A" },
        { name: "History", marks: 76, total: 100, grade: "B+" },
        { name: "Geography", marks: 76, total: 100, grade: "B+" },
      ],
    },
    {
      id: "student-2",
      student: "Mike Student",
      rollNo: "003",
      class: "Class 10A",
      term: "Final 2023",
      totalMarks: 600,
      obtainedMarks: 465,
      percentage: 77.5,
      grade: "B+",
      subjects: [
        { name: "Mathematics", marks: 80, total: 100, grade: "A-" },
        { name: "Physics", marks: 75, total: 100, grade: "B" },
        { name: "Chemistry", marks: 78, total: 100, grade: "B+" },
        { name: "English", marks: 85, total: 100, grade: "A" },
        { name: "History", marks: 72, total: 100, grade: "B" },
        { name: "Geography", marks: 75, total: 100, grade: "B" },
      ],
    },
  ],
}

export default function ReportCardPage() {
  const { user } = useAuth()
  const [selectedStudent, setSelectedStudent] = useState("")
  const [selectedTerm, setSelectedTerm] = useState("Mid-term 2024")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [selectedReportCard, setSelectedReportCard] = useState<any>(null)

  const canCreateReports = user?.role === "admin" || user?.role === "teacher"
  const isStudent = user?.role === "student"

  // Get appropriate report cards based on user role
  const getCurrentReportCards = () => {
    if (isStudent) {
      return studentReportCards[user.email as keyof typeof studentReportCards] || []
    }
    return reportCards
  }

  const currentReportCards = getCurrentReportCards()

  const handleViewReportCard = (reportCard: any) => {
    setSelectedReportCard(reportCard)
    setIsViewDialogOpen(true)
  }

  const handleDownloadPDF = (reportCard: any) => {
    // In a real app, this would generate and download a PDF
    alert(`Downloading PDF for ${reportCard.student}`)
  }

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A+":
        return "bg-green-100 text-green-800"
      case "A":
        return "bg-green-100 text-green-700"
      case "A-":
        return "bg-blue-100 text-blue-700"
      case "B+":
        return "bg-blue-100 text-blue-600"
      case "B":
        return "bg-yellow-100 text-yellow-700"
      case "B-":
        return "bg-yellow-100 text-yellow-600"
      default:
        return "bg-gray-100 text-gray-700"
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
                {isStudent ? "My Report Cards" : "Report Cards"}
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-muted-foreground">
                {isStudent
                  ? "View and download your academic reports"
                  : canCreateReports
                    ? "Enter marks and generate downloadable PDF report cards"
                    : "View and download report cards"}
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8 lg:mb-10">
              <Card className="gradient-card hover-lift animate-slide-up">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1 truncate">
                        {isStudent ? "My Reports" : "Total Reports"}
                      </p>
                      <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-600">
                        {currentReportCards.length}
                      </p>
                    </div>
                    <div className="p-2 sm:p-3 rounded-xl bg-blue-50 flex-shrink-0">
                      <FileText className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="gradient-card hover-lift animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1 truncate">
                        {isStudent ? "Current Grade" : "Average Grade"}
                      </p>
                      <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-green-600">
                        {isStudent ? currentReportCards[0]?.grade || "N/A" : "A-"}
                      </p>
                    </div>
                    <div className="p-2 sm:p-3 rounded-xl bg-green-50 flex-shrink-0">
                      <Award className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="gradient-card hover-lift animate-slide-up sm:col-span-2 lg:col-span-1" style={{ animationDelay: '0.2s' }}>
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-1 truncate">
                        {isStudent ? "Current Percentage" : "Class Average"}
                      </p>
                      <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-purple-600">
                        {isStudent ? `${currentReportCards[0]?.percentage || 0}%` : "82.1%"}
                      </p>
                    </div>
                    <div className="p-2 sm:p-3 rounded-xl bg-purple-50 flex-shrink-0">
                      <TrendingUp className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Controls */}
            {canCreateReports && (
              <Card className="gradient-card mb-6 sm:mb-8 lg:mb-10 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <CardContent className="p-4 sm:p-6">
                  <div className="space-y-4 sm:space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="student-select" className="text-xs sm:text-sm font-medium">
                          Select Student:
                        </Label>
                        <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                          <SelectTrigger className="h-10 sm:h-11 text-sm sm:text-base">
                            <SelectValue placeholder="Choose student" />
                          </SelectTrigger>
                          <SelectContent>
                            {students.map((student) => (
                              <SelectItem key={student.id} value={student.id}>
                                {student.name} ({student.rollNo})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="term-select" className="text-xs sm:text-sm font-medium">
                          Select Term:
                        </Label>
                        <Select value={selectedTerm} onValueChange={setSelectedTerm}>
                          <SelectTrigger className="h-10 sm:h-11 text-sm sm:text-base">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Mid-term 2024">Mid-term 2024</SelectItem>
                            <SelectItem value="Final 2024">Final 2024</SelectItem>
                            <SelectItem value="Mid-term 2023">Mid-term 2023</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <Button 
                      onClick={() => setIsCreateDialogOpen(true)} 
                      className="w-full sm:w-auto h-10 sm:h-11 text-sm sm:text-base touch-target"
                    >
                      <Plus className="mr-2 h-4 w-4" />
                      Create Report Card
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Report Cards List */}
            <Card className="gradient-card advanced-shadow-lg animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <CardHeader className="pb-4 sm:pb-6">
                <CardTitle className="text-lg sm:text-xl lg:text-2xl">
                  {isStudent ? "My Report Cards" : "Generated Report Cards"}
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  {isStudent ? "View and download your academic reports" : "Manage student report cards"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 sm:space-y-6">
                  {currentReportCards.map((reportCard, index) => (
                    <div key={reportCard.id} className="border rounded-lg sm:rounded-xl p-4 sm:p-6 hover:bg-accent/50 transition-colors animate-slide-up" style={{ animationDelay: `${0.5 + index * 0.1}s` }}>
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4 sm:mb-6 gap-3 lg:gap-6">
                        <div className="min-w-0 flex-1">
                          <h3 className="text-base sm:text-lg lg:text-xl font-semibold truncate">
                            {reportCard.student}
                          </h3>
                          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                            Roll No: {reportCard.rollNo} • {reportCard.class} • {reportCard.term}
                          </p>
                        </div>
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
                          <Badge className={`text-base sm:text-lg lg:text-xl px-3 py-1.5 ${getGradeColor(reportCard.grade)}`}>
                            {reportCard.grade}
                          </Badge>
                          <p className="text-xs sm:text-sm text-muted-foreground">
                            {reportCard.obtainedMarks}/{reportCard.totalMarks} ({reportCard.percentage}%)
                          </p>
                        </div>
                      </div>

                      {/* Mobile-optimized subjects grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 mb-4 sm:mb-6">
                        {reportCard.subjects.map((subject, subjectIndex) => (
                          <div key={subjectIndex} className="text-center p-2 sm:p-3 bg-muted/50 rounded-lg">
                            <p className="text-xs font-medium text-muted-foreground truncate mb-1" title={subject.name}>
                              {subject.name.length > 8 ? subject.name.substring(0, 8) + "..." : subject.name}
                            </p>
                            <p className="text-sm sm:text-base font-semibold mb-1">
                              {subject.marks}/{subject.total}
                            </p>
                            <Badge variant="outline" className={`text-xs ${getGradeColor(subject.grade)}`}>
                              {subject.grade}
                            </Badge>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleViewReportCard(reportCard)}
                          className="flex-1 h-9 sm:h-10 text-xs sm:text-sm touch-target"
                        >
                          <FileText className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                          View Details
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDownloadPDF(reportCard)}
                          className="flex-1 h-9 sm:h-10 text-xs sm:text-sm touch-target"
                        >
                          <Download className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                          Download PDF
                        </Button>
                        {canCreateReports && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 sm:flex-none h-9 sm:h-10 text-xs sm:text-sm touch-target bg-transparent"
                          >
                            <Edit className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                            <span className="hidden sm:inline">Edit</span>
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Create Report Card Dialog */}
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogContent className="w-[95vw] max-w-4xl mx-auto max-h-[90vh] overflow-y-auto mobile-scroll">
                <DialogHeader>
                  <DialogTitle className="text-lg sm:text-xl">Create Report Card</DialogTitle>
                  <DialogDescription className="text-xs sm:text-sm">
                    Enter marks for each subject to generate a report card
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 sm:space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="student" className="text-xs sm:text-sm font-medium">
                        Student
                      </Label>
                      <Select>
                        <SelectTrigger className="h-10 sm:h-11 text-sm sm:text-base">
                          <SelectValue placeholder="Select student" />
                        </SelectTrigger>
                        <SelectContent>
                          {students.map((student) => (
                            <SelectItem key={student.id} value={student.id}>
                              {student.name} ({student.rollNo})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="term" className="text-xs sm:text-sm font-medium">
                        Term
                      </Label>
                      <Select>
                        <SelectTrigger className="h-10 sm:h-11 text-sm sm:text-base">
                          <SelectValue placeholder="Select term" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Mid-term 2024">Mid-term 2024</SelectItem>
                          <SelectItem value="Final 2024">Final 2024</SelectItem>
                          <SelectItem value="Mid-term 2023">Mid-term 2023</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs sm:text-sm font-medium">Subject Marks</Label>
                    <div className="grid grid-cols-1 gap-3 sm:gap-4 mt-2">
                      {subjects.map((subject) => (
                        <div key={subject} className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 border rounded-lg">
                          <Label className="w-20 sm:w-24 lg:w-28 text-xs sm:text-sm font-medium flex-shrink-0">
                            {subject}:
                          </Label>
                          <Input 
                            type="number" 
                            placeholder="0" 
                            max="100" 
                            min="0" 
                            className="flex-1 h-9 sm:h-10 text-sm sm:text-base" 
                          />
                          <span className="text-xs sm:text-sm text-muted-foreground whitespace-nowrap flex-shrink-0">
                            / 100
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <Button
                      onClick={() => {
                        setIsCreateDialogOpen(false)
                        alert("Report card created successfully!")
                      }}
                      className="flex-1 h-10 sm:h-11 text-sm sm:text-base touch-target"
                    >
                      Generate Report Card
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

            {/* View Report Card Dialog */}
            <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
              <DialogContent className="w-[95vw] max-w-4xl mx-auto max-h-[90vh] overflow-y-auto mobile-scroll">
                <DialogHeader>
                  <DialogTitle className="text-lg sm:text-xl">Report Card Details</DialogTitle>
                  <DialogDescription className="text-xs sm:text-sm">
                    Detailed view of the report card
                  </DialogDescription>
                </DialogHeader>

                {selectedReportCard && (
                  <div className="space-y-4 sm:space-y-6">
                    {/* Header */}
                    <div className="text-center border-b pb-4 sm:pb-6">
                      <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">Smart School Manager</h2>
                      <p className="text-muted-foreground text-sm sm:text-base mt-1">Academic Report Card</p>
                    </div>

                    {/* Student Info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 text-sm sm:text-base">
                      <div className="space-y-2 sm:space-y-3">
                        <p>
                          <strong>Student Name:</strong> {selectedReportCard.student}
                        </p>
                        <p>
                          <strong>Roll Number:</strong> {selectedReportCard.rollNo}
                        </p>
                      </div>
                      <div className="space-y-2 sm:space-y-3">
                        <p>
                          <strong>Class:</strong> {selectedReportCard.class}
                        </p>
                        <p>
                          <strong>Term:</strong> {selectedReportCard.term}
                        </p>
                      </div>
                    </div>

                    {/* Subjects Table */}
                    <div>
                      <h3 className="text-base sm:text-lg lg:text-xl font-semibold mb-4 sm:mb-6">
                        Subject-wise Performance
                      </h3>
                      <div className="border rounded-lg overflow-hidden">
                        {/* Mobile-optimized table */}
                        <div className="overflow-x-auto mobile-scroll">
                          <table className="w-full min-w-[500px]">
                            <thead className="bg-muted">
                              <tr>
                                <th className="text-left p-2 sm:p-3 lg:p-4 border-b text-xs sm:text-sm font-medium">
                                  Subject
                                </th>
                                <th className="text-center p-2 sm:p-3 lg:p-4 border-b text-xs sm:text-sm font-medium">
                                  Marks
                                </th>
                                <th className="text-center p-2 sm:p-3 lg:p-4 border-b text-xs sm:text-sm font-medium">
                                  Total
                                </th>
                                <th className="text-center p-2 sm:p-3 lg:p-4 border-b text-xs sm:text-sm font-medium">
                                  %
                                </th>
                                <th className="text-center p-2 sm:p-3 lg:p-4 border-b text-xs sm:text-sm font-medium">
                                  Grade
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {selectedReportCard.subjects.map((subject: any, index: number) => (
                                <tr key={index} className="border-b hover:bg-muted/50">
                                  <td className="p-2 sm:p-3 lg:p-4 font-medium text-xs sm:text-sm">
                                    {subject.name}
                                  </td>
                                  <td className="p-2 sm:p-3 lg:p-4 text-center text-xs sm:text-sm">
                                    {subject.marks}
                                  </td>
                                  <td className="p-2 sm:p-3 lg:p-4 text-center text-xs sm:text-sm">
                                    {subject.total}
                                  </td>
                                  <td className="p-2 sm:p-3 lg:p-4 text-center text-xs sm:text-sm">
                                    {Math.round((subject.marks / subject.total) * 100)}%
                                  </td>
                                  <td className="p-2 sm:p-3 lg:p-4 text-center">
                                    <Badge className={`text-xs ${getGradeColor(subject.grade)}`}>
                                      {subject.grade}
                                    </Badge>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                            <tfoot className="bg-muted">
                              <tr>
                                <td className="p-2 sm:p-3 lg:p-4 font-bold text-xs sm:text-sm">Total</td>
                                <td className="p-2 sm:p-3 lg:p-4 text-center font-bold text-xs sm:text-sm">
                                  {selectedReportCard.obtainedMarks}
                                </td>
                                <td className="p-2 sm:p-3 lg:p-4 text-center font-bold text-xs sm:text-sm">
                                  {selectedReportCard.totalMarks}
                                </td>
                                <td className="p-2 sm:p-3 lg:p-4 text-center font-bold text-xs sm:text-sm">
                                  {selectedReportCard.percentage}%
                                </td>
                                <td className="p-2 sm:p-3 lg:p-4 text-center">
                                  <Badge className={`text-sm sm:text-base lg:text-lg px-2 sm:px-3 py-1 ${getGradeColor(selectedReportCard.grade)}`}>
                                    {selectedReportCard.grade}
                                  </Badge>
                                </td>
                              </tr>
                            </tfoot>
                          </table>
                        </div>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        <strong>Generated on:</strong> {new Date().toLocaleDateString()}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-4">
                      <Button 
                        onClick={() => handleDownloadPDF(selectedReportCard)} 
                        className="flex-1 h-10 sm:h-11 text-sm sm:text-base touch-target"
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Download PDF
                      </Button>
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
