import React, { FC } from 'react';
import { motion } from 'framer-motion';
import { Course, Grade, Attendance, AttendanceStatus, GradeType } from '../../types';
import StatisticsCard from '../StatisticsCard';
import DataTable, { Column } from '../DataTable';
import { BookIcon } from '../icons/BookIcon';
import { ClipboardCheckIcon } from '../icons/ClipboardCheckIcon';
import { ChartBarIcon } from '../icons/ChartBarIcon';
import { AcademicCapIcon } from '../icons/AcademicCapIcon';

// Mock data for student
const mockCourses: Course[] = [
    {
        id: 'C1',
        name: 'Advanced Mathematics',
        code: 'MATH301',
        description: 'Advanced calculus and algebra',
        teacherId: 'T1',
        teacherName: 'Sarah Anderson',
        grade: '11',
        section: 'A',
        schedule: 'Mon, Wed, Fri 9:00-10:00',
        room: 'Room 201',
        status: 'Active' as any,
        credits: 4,
        semester: 'Fall 2024',
    },
    {
        id: 'C2',
        name: 'Physics',
        code: 'PHY201',
        description: 'Introduction to Physics',
        teacherId: 'T2',
        teacherName: 'Robert Martinez',
        grade: '11',
        section: 'A',
        schedule: 'Tue, Thu 10:00-11:30',
        room: 'Lab 101',
        status: 'Active' as any,
        credits: 4,
        semester: 'Fall 2024',
    },
    {
        id: 'C3',
        name: 'English Literature',
        code: 'ENG201',
        description: 'Classic and modern literature',
        teacherId: 'T3',
        teacherName: 'Lisa Taylor',
        grade: '11',
        section: 'A',
        schedule: 'Mon, Wed 2:00-3:30',
        room: 'Room 105',
        status: 'Active' as any,
        credits: 3,
        semester: 'Fall 2024',
    },
];

const mockGrades: Grade[] = [
    {
        id: 'G1',
        studentId: '1',
        studentName: 'John Doe',
        courseId: 'C1',
        courseName: 'Advanced Mathematics',
        gradeType: GradeType.Assignment,
        score: 85,
        maxScore: 100,
        percentage: 85,
        letterGrade: 'B',
        date: '2024-11-01',
        remarks: 'Good work',
    },
    {
        id: 'G2',
        studentId: '1',
        studentName: 'John Doe',
        courseId: 'C1',
        courseName: 'Advanced Mathematics',
        gradeType: GradeType.Quiz,
        score: 92,
        maxScore: 100,
        percentage: 92,
        letterGrade: 'A',
        date: '2024-11-05',
        remarks: 'Excellent',
    },
    {
        id: 'G3',
        studentId: '1',
        studentName: 'John Doe',
        courseId: 'C2',
        courseName: 'Physics',
        gradeType: GradeType.MidTerm,
        score: 88,
        maxScore: 100,
        percentage: 88,
        letterGrade: 'B+',
        date: '2024-10-28',
    },
    {
        id: 'G4',
        studentId: '1',
        studentName: 'John Doe',
        courseId: 'C3',
        courseName: 'English Literature',
        gradeType: GradeType.Project,
        score: 95,
        maxScore: 100,
        percentage: 95,
        letterGrade: 'A',
        date: '2024-11-03',
        remarks: 'Outstanding work',
    },
];

const mockAttendance: Attendance[] = [
    {
        id: 'A1',
        studentId: '1',
        studentName: 'John Doe',
        courseId: 'C1',
        courseName: 'Advanced Mathematics',
        date: '2024-11-09',
        status: AttendanceStatus.Present,
    },
    {
        id: 'A2',
        studentId: '1',
        studentName: 'John Doe',
        courseId: 'C2',
        courseName: 'Physics',
        date: '2024-11-09',
        status: AttendanceStatus.Present,
    },
    {
        id: 'A3',
        studentId: '1',
        studentName: 'John Doe',
        courseId: 'C1',
        courseName: 'Advanced Mathematics',
        date: '2024-11-06',
        status: AttendanceStatus.Present,
    },
    {
        id: 'A4',
        studentId: '1',
        studentName: 'John Doe',
        courseId: 'C3',
        courseName: 'English Literature',
        date: '2024-11-04',
        status: AttendanceStatus.Late,
        remarks: 'Traffic delay',
    },
];

interface StudentDashboardProps {
    user: any;
}

const StudentDashboard: FC<StudentDashboardProps> = ({ user }) => {
    const courseColumns: Column<Course>[] = [
        { key: 'code', header: 'Course Code' },
        { key: 'name', header: 'Course Name' },
        { key: 'teacherName', header: 'Teacher' },
        { key: 'schedule', header: 'Schedule' },
        { key: 'room', header: 'Room' },
        { key: 'credits', header: 'Credits' },
    ];

    const gradeColumns: Column<Grade>[] = [
        { key: 'courseName', header: 'Course' },
        { key: 'gradeType', header: 'Type' },
        {
            key: 'score',
            header: 'Score',
            render: (grade) => `${grade.score}/${grade.maxScore}`,
        },
        {
            key: 'percentage',
            header: 'Percentage',
            render: (grade) => (
                <span className="font-semibold">{grade.percentage}%</span>
            ),
        },
        {
            key: 'letterGrade',
            header: 'Grade',
            render: (grade) => {
                const gradeColors: Record<string, string> = {
                    'A': 'text-green-600 dark:text-green-400',
                    'A-': 'text-green-600 dark:text-green-400',
                    'B+': 'text-blue-600 dark:text-blue-400',
                    'B': 'text-blue-600 dark:text-blue-400',
                    'B-': 'text-blue-600 dark:text-blue-400',
                    'C+': 'text-yellow-600 dark:text-yellow-400',
                    'C': 'text-yellow-600 dark:text-yellow-400',
                };
                return (
                    <span className={`font-bold text-lg ${gradeColors[grade.letterGrade] || 'text-slate-600'}`}>
                        {grade.letterGrade}
                    </span>
                );
            },
        },
        { key: 'date', header: 'Date' },
    ];

    const attendanceColumns: Column<Attendance>[] = [
        { key: 'courseName', header: 'Course' },
        { key: 'date', header: 'Date' },
        {
            key: 'status',
            header: 'Status',
            render: (attendance) => {
                const statusColors = {
                    [AttendanceStatus.Present]: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
                    [AttendanceStatus.Absent]: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
                    [AttendanceStatus.Late]: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
                    [AttendanceStatus.Excused]: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
                };
                return (
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[attendance.status]}`}>
                        {attendance.status}
                    </span>
                );
            },
        },
        { key: 'remarks', header: 'Remarks' },
    ];

    // Calculate statistics
    const totalGrades = mockGrades.reduce((sum, grade) => sum + grade.percentage, 0);
    const averageGrade = (totalGrades / mockGrades.length).toFixed(1);
    const gpa = (parseFloat(averageGrade) / 25).toFixed(2); // Simple GPA calculation
    
    const presentCount = mockAttendance.filter(a => a.status === AttendanceStatus.Present).length;
    const attendanceRate = Math.round((presentCount / mockAttendance.length) * 100);

    return (
        <div className="space-y-6">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
            >
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                        Student Dashboard
                    </h2>
                    <p className="mt-1 text-slate-600 dark:text-slate-400">
                        Welcome back, {user?.email || 'Student'}
                    </p>
                </div>
            </motion.div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatisticsCard
                    title="Current GPA"
                    value={gpa}
                    icon={<AcademicCapIcon className="w-6 h-6" />}
                    color="blue"
                    subtitle="Out of 4.0"
                    trend={{ value: 2, isPositive: true }}
                    delay={0.1}
                />
                <StatisticsCard
                    title="Enrolled Courses"
                    value={mockCourses.length}
                    icon={<BookIcon className="w-6 h-6" />}
                    color="green"
                    subtitle="This semester"
                    delay={0.2}
                />
                <StatisticsCard
                    title="Attendance Rate"
                    value={`${attendanceRate}%`}
                    icon={<ClipboardCheckIcon className="w-6 h-6" />}
                    color="purple"
                    subtitle="Overall attendance"
                    delay={0.3}
                />
                <StatisticsCard
                    title="Average Score"
                    value={`${averageGrade}%`}
                    icon={<ChartBarIcon className="w-6 h-6" />}
                    color="orange"
                    subtitle="All courses"
                    trend={{ value: 5, isPositive: true }}
                    delay={0.4}
                />
            </div>

            {/* Course Schedule */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700"
            >
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                    My Courses
                </h3>
                <DataTable
                    data={mockCourses}
                    columns={courseColumns}
                    searchPlaceholder="Search courses..."
                    emptyMessage="No courses enrolled"
                />
            </motion.div>

            {/* Recent Grades */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700"
            >
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                    Recent Grades
                </h3>
                <DataTable
                    data={mockGrades}
                    columns={gradeColumns}
                    searchPlaceholder="Search grades..."
                    emptyMessage="No grades available"
                />
            </motion.div>

            {/* Attendance Record */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700"
            >
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                    Attendance Record
                </h3>
                <DataTable
                    data={mockAttendance}
                    columns={attendanceColumns}
                    searchPlaceholder="Search attendance..."
                    emptyMessage="No attendance records"
                />
            </motion.div>
        </div>
    );
};

export default StudentDashboard;
