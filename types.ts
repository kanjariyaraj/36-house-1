// types.ts - Student Management System Types

// User and Authentication Types
export enum UserRole {
    Admin = 'Admin',
    Teacher = 'Teacher',
    Student = 'Student',
    Parent = 'Parent',
}

export interface User {
    id: string;
    email: string;
    role: UserRole;
    firstName?: string;
    lastName?: string;
}

// Student Types
export enum StudentStatus {
    Active = 'Active',
    Inactive = 'Inactive',
    Graduated = 'Graduated',
    Suspended = 'Suspended',
}

export interface Student {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    studentId: string;
    dateOfBirth: string;
    grade: string;
    section: string;
    parentId?: string;
    enrollmentDate: string;
    status: StudentStatus;
    phone?: string;
    address?: string;
    profileImage?: string;
}

// Teacher Types
export interface Teacher {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    employeeId: string;
    department: string;
    subjects: string[];
    phone?: string;
    joinDate: string;
    profileImage?: string;
}

// Course Types
export enum CourseStatus {
    Active = 'Active',
    Completed = 'Completed',
    Upcoming = 'Upcoming',
}

export interface Course {
    id: string;
    name: string;
    code: string;
    description: string;
    teacherId: string;
    teacherName: string;
    grade: string;
    section: string;
    schedule: string;
    room: string;
    status: CourseStatus;
    credits: number;
    semester: string;
}

// Grade Types
export enum GradeType {
    Assignment = 'Assignment',
    Quiz = 'Quiz',
    MidTerm = 'Mid-Term',
    Final = 'Final',
    Project = 'Project',
}

export interface Grade {
    id: string;
    studentId: string;
    studentName: string;
    courseId: string;
    courseName: string;
    gradeType: GradeType;
    score: number;
    maxScore: number;
    percentage: number;
    letterGrade: string;
    date: string;
    remarks?: string;
}

// Attendance Types
export enum AttendanceStatus {
    Present = 'Present',
    Absent = 'Absent',
    Late = 'Late',
    Excused = 'Excused',
}

export interface Attendance {
    id: string;
    studentId: string;
    studentName: string;
    courseId: string;
    courseName: string;
    date: string;
    status: AttendanceStatus;
    remarks?: string;
}

// Parent Types
export interface Parent {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    relationship: string;
    children: string[]; // Array of student IDs
}

// Analytics and Statistics Types
export interface StudentPerformance {
    studentId: string;
    studentName: string;
    gpa: number;
    attendanceRate: number;
    totalCourses: number;
    averageScore: number;
}

export interface CourseStatistics {
    courseId: string;
    courseName: string;
    totalStudents: number;
    averageScore: number;
    passRate: number;
    attendanceRate: number;
}

export interface SystemStatistics {
    totalStudents: number;
    totalTeachers: number;
    totalCourses: number;
    averageAttendance: number;
    averageGPA: number;
    activeStudents: number;
}

// Dashboard Data Types
export interface AdminDashboardData {
    statistics: SystemStatistics;
    recentStudents: Student[];
    recentGrades: Grade[];
    attendanceSummary: {
        date: string;
        present: number;
        absent: number;
        late: number;
    }[];
}

export interface TeacherDashboardData {
    courses: Course[];
    recentGrades: Grade[];
    todayAttendance: Attendance[];
    upcomingClasses: Course[];
}

export interface StudentDashboardData {
    student: Student;
    courses: Course[];
    grades: Grade[];
    attendance: Attendance[];
    gpa: number;
    attendanceRate: number;
}

export interface ParentDashboardData {
    children: Student[];
    grades: Grade[];
    attendance: Attendance[];
}

// Chat and Communication Types
export interface ChatMessage {
    role: 'user' | 'model';
    content: string;
}

// API Endpoints Type Map
export type ApiEndpoints = {
    '/api/students': Student[];
    '/api/students/:id': Student;
    '/api/teachers': Teacher[];
    '/api/teachers/:id': Teacher;
    '/api/courses': Course[];
    '/api/courses/:id': Course;
    '/api/grades': Grade[];
    '/api/grades/student/:studentId': Grade[];
    '/api/attendance': Attendance[];
    '/api/attendance/student/:studentId': Attendance[];
    '/api/dashboard/admin': AdminDashboardData;
    '/api/dashboard/teacher': TeacherDashboardData;
    '/api/dashboard/student': StudentDashboardData;
    '/api/dashboard/parent': ParentDashboardData;
    '/api/statistics': SystemStatistics;
    '/api/chatbot': { response: string };
};