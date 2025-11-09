import React, { FC, useState } from 'react';
import { motion } from 'framer-motion';
import { Student, Grade, Attendance, AttendanceStatus, StudentStatus } from '../../types';
import StatisticsCard from '../StatisticsCard';
import DataTable, { Column } from '../DataTable';
import { UsersIcon } from '../icons/UsersIcon';
import { ClipboardCheckIcon } from '../icons/ClipboardCheckIcon';
import { ChartBarIcon } from '../icons/ChartBarIcon';
import { AcademicCapIcon } from '../icons/AcademicCapIcon';

// Mock data for parent's children
const mockChildren: Student[] = [
    {
        id: '1',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@school.com',
        studentId: 'STU001',
        dateOfBirth: '2005-03-15',
        grade: '10',
        section: 'A',
        enrollmentDate: '2020-09-01',
        status: StudentStatus.Active,
        phone: '555-0101',
    },
    {
        id: '2',
        firstName: 'Jane',
        lastName: 'Doe',
        email: 'jane.doe@school.com',
        studentId: 'STU002',
        dateOfBirth: '2007-07-22',
        grade: '8',
        section: 'B',
        enrollmentDate: '2022-09-01',
        status: StudentStatus.Active,
        phone: '555-0102',
    },
];

const mockGrades: Grade[] = [
    {
        id: 'G1',
        studentId: '1',
        studentName: 'John Doe',
        courseId: 'C1',
        courseName: 'Advanced Mathematics',
        gradeType: 'Assignment' as any,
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
        courseId: 'C2',
        courseName: 'Physics',
        gradeType: 'Quiz' as any,
        score: 92,
        maxScore: 100,
        percentage: 92,
        letterGrade: 'A',
        date: '2024-11-05',
    },
    {
        id: 'G3',
        studentId: '2',
        studentName: 'Jane Doe',
        courseId: 'C3',
        courseName: 'English',
        gradeType: 'Assignment' as any,
        score: 88,
        maxScore: 100,
        percentage: 88,
        letterGrade: 'B+',
        date: '2024-11-03',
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
        studentId: '2',
        studentName: 'Jane Doe',
        courseId: 'C3',
        courseName: 'English',
        date: '2024-11-09',
        status: AttendanceStatus.Late,
        remarks: 'Bus delay',
    },
];

interface ParentDashboardProps {
    user: any;
}

const ParentDashboard: FC<ParentDashboardProps> = ({ user }) => {
    const [selectedChild, setSelectedChild] = useState<string>(mockChildren[0]?.id || '');

    const childGrades = mockGrades.filter(g => g.studentId === selectedChild);
    const childAttendance = mockAttendance.filter(a => a.studentId === selectedChild);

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
            render: (grade) => `${grade.percentage}%`,
        },
        {
            key: 'letterGrade',
            header: 'Grade',
            render: (grade) => (
                <span className="font-bold text-lg text-blue-600 dark:text-blue-400">
                    {grade.letterGrade}
                </span>
            ),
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

    // Calculate statistics for selected child
    const totalGrades = childGrades.reduce((sum, grade) => sum + grade.percentage, 0);
    const averageGrade = childGrades.length > 0 ? (totalGrades / childGrades.length).toFixed(1) : '0';
    const gpa = childGrades.length > 0 ? (parseFloat(averageGrade) / 25).toFixed(2) : '0.00';
    
    const presentCount = childAttendance.filter(a => a.status === AttendanceStatus.Present).length;
    const attendanceRate = childAttendance.length > 0 ? Math.round((presentCount / childAttendance.length) * 100) : 0;

    const selectedChildData = mockChildren.find(c => c.id === selectedChild);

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
                        Parent Dashboard
                    </h2>
                    <p className="mt-1 text-slate-600 dark:text-slate-400">
                        Monitor your children's academic progress
                    </p>
                </div>
            </motion.div>

            {/* Child Selector */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700"
            >
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Select Child
                </label>
                <select
                    value={selectedChild}
                    onChange={(e) => setSelectedChild(e.target.value)}
                    className="w-full md:w-64 px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    {mockChildren.map((child) => (
                        <option key={child.id} value={child.id}>
                            {child.firstName} {child.lastName} - Grade {child.grade}
                        </option>
                    ))}
                </select>
            </motion.div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatisticsCard
                    title="Current GPA"
                    value={gpa}
                    icon={<AcademicCapIcon className="w-6 h-6" />}
                    color="blue"
                    subtitle={`${selectedChildData?.firstName}'s GPA`}
                    delay={0.2}
                />
                <StatisticsCard
                    title="Average Score"
                    value={`${averageGrade}%`}
                    icon={<ChartBarIcon className="w-6 h-6" />}
                    color="green"
                    subtitle="All courses"
                    delay={0.3}
                />
                <StatisticsCard
                    title="Attendance Rate"
                    value={`${attendanceRate}%`}
                    icon={<ClipboardCheckIcon className="w-6 h-6" />}
                    color="purple"
                    subtitle="Overall attendance"
                    delay={0.4}
                />
                <StatisticsCard
                    title="Total Children"
                    value={mockChildren.length}
                    icon={<UsersIcon className="w-6 h-6" />}
                    color="orange"
                    subtitle="Enrolled students"
                    delay={0.5}
                />
            </div>

            {/* Recent Grades */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700"
            >
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                    Recent Grades - {selectedChildData?.firstName} {selectedChildData?.lastName}
                </h3>
                <DataTable
                    data={childGrades}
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
                    Attendance Record - {selectedChildData?.firstName} {selectedChildData?.lastName}
                </h3>
                <DataTable
                    data={childAttendance}
                    columns={attendanceColumns}
                    searchPlaceholder="Search attendance..."
                    emptyMessage="No attendance records"
                />
            </motion.div>
        </div>
    );
};

export default ParentDashboard;
