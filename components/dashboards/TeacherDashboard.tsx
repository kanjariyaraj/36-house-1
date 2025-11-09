import React, { FC, useState } from 'react';
import { motion } from 'framer-motion';
import { Course, Grade, Attendance, AttendanceStatus, GradeType } from '../../types';
import StatisticsCard from '../StatisticsCard';
import DataTable, { Column } from '../DataTable';
import { BookIcon } from '../icons/BookIcon';
import { ClipboardCheckIcon } from '../icons/ClipboardCheckIcon';
import { ChartBarIcon } from '../icons/ChartBarIcon';
import { UsersIcon } from '../icons/UsersIcon';

// Mock data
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
        name: 'Calculus II',
        code: 'MATH302',
        description: 'Intermediate calculus',
        teacherId: 'T1',
        teacherName: 'Sarah Anderson',
        grade: '12',
        section: 'B',
        schedule: 'Tue, Thu 11:00-12:30',
        room: 'Room 201',
        status: 'Active' as any,
        credits: 4,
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
        studentId: '2',
        studentName: 'Jane Smith',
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
        studentId: '3',
        studentName: 'Michael Johnson',
        courseId: 'C1',
        courseName: 'Advanced Mathematics',
        gradeType: GradeType.Assignment,
        score: 78,
        maxScore: 100,
        percentage: 78,
        letterGrade: 'C+',
        date: '2024-11-01',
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
        studentId: '2',
        studentName: 'Jane Smith',
        courseId: 'C1',
        courseName: 'Advanced Mathematics',
        date: '2024-11-09',
        status: AttendanceStatus.Present,
    },
    {
        id: 'A3',
        studentId: '3',
        studentName: 'Michael Johnson',
        courseId: 'C1',
        courseName: 'Advanced Mathematics',
        date: '2024-11-09',
        status: AttendanceStatus.Absent,
        remarks: 'Sick leave',
    },
];

interface TeacherDashboardProps {
    user: any;
}

const TeacherDashboard: FC<TeacherDashboardProps> = ({ user }) => {
    const [activeTab, setActiveTab] = useState<'courses' | 'grades' | 'attendance'>('courses');
    const [selectedCourse, setSelectedCourse] = useState<string | null>(null);

    const courseColumns: Column<Course>[] = [
        { key: 'code', header: 'Course Code' },
        { key: 'name', header: 'Course Name' },
        { key: 'grade', header: 'Grade' },
        { key: 'section', header: 'Section' },
        { key: 'schedule', header: 'Schedule' },
        { key: 'room', header: 'Room' },
    ];

    const gradeColumns: Column<Grade>[] = [
        { key: 'studentName', header: 'Student' },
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
            render: (grade) => `${grade.percentage}%`,
        },
        {
            key: 'letterGrade',
            header: 'Grade',
            render: (grade) => (
                <span className="font-bold text-blue-600 dark:text-blue-400">
                    {grade.letterGrade}
                </span>
            ),
        },
        { key: 'date', header: 'Date' },
    ];

    const attendanceColumns: Column<Attendance>[] = [
        { key: 'studentName', header: 'Student' },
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
                        Teacher Dashboard
                    </h2>
                    <p className="mt-1 text-slate-600 dark:text-slate-400">
                        Welcome back, {user?.email || 'Teacher'}
                    </p>
                </div>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 font-semibold"
                >
                    + Add Grade
                </motion.button>
            </motion.div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatisticsCard
                    title="My Courses"
                    value={mockCourses.length}
                    icon={<BookIcon className="w-6 h-6" />}
                    color="blue"
                    subtitle="Active courses"
                    delay={0.1}
                />
                <StatisticsCard
                    title="Total Students"
                    value="45"
                    icon={<UsersIcon className="w-6 h-6" />}
                    color="green"
                    subtitle="Across all courses"
                    delay={0.2}
                />
                <StatisticsCard
                    title="Attendance Rate"
                    value={`${attendanceRate}%`}
                    icon={<ClipboardCheckIcon className="w-6 h-6" />}
                    color="purple"
                    subtitle="Today's attendance"
                    delay={0.3}
                />
                <StatisticsCard
                    title="Avg. Class Score"
                    value="84.5"
                    icon={<ChartBarIcon className="w-6 h-6" />}
                    color="orange"
                    subtitle="Last assessment"
                    trend={{ value: 5, isPositive: true }}
                    delay={0.4}
                />
            </div>

            {/* Tabs */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700"
            >
                <div className="flex gap-4 mb-6 border-b border-slate-200 dark:border-slate-700">
                    <button
                        onClick={() => setActiveTab('courses')}
                        className={`pb-3 px-4 font-semibold transition-colors ${
                            activeTab === 'courses'
                                ? 'text-blue-600 border-b-2 border-blue-600'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                    >
                        My Courses
                    </button>
                    <button
                        onClick={() => setActiveTab('grades')}
                        className={`pb-3 px-4 font-semibold transition-colors ${
                            activeTab === 'grades'
                                ? 'text-blue-600 border-b-2 border-blue-600'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                    >
                        Grades
                    </button>
                    <button
                        onClick={() => setActiveTab('attendance')}
                        className={`pb-3 px-4 font-semibold transition-colors ${
                            activeTab === 'attendance'
                                ? 'text-blue-600 border-b-2 border-blue-600'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                    >
                        Attendance
                    </button>
                </div>

                {/* Tab Content */}
                {activeTab === 'courses' && (
                    <DataTable
                        data={mockCourses}
                        columns={courseColumns}
                        searchPlaceholder="Search courses..."
                        emptyMessage="No courses found"
                    />
                )}
                {activeTab === 'grades' && (
                    <DataTable
                        data={mockGrades}
                        columns={gradeColumns}
                        searchPlaceholder="Search grades..."
                        emptyMessage="No grades recorded"
                    />
                )}
                {activeTab === 'attendance' && (
                    <DataTable
                        data={mockAttendance}
                        columns={attendanceColumns}
                        searchPlaceholder="Search attendance..."
                        emptyMessage="No attendance records"
                    />
                )}
            </motion.div>
        </div>
    );
};

export default TeacherDashboard;
