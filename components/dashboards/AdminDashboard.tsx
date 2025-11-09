import React, { FC, useState } from 'react';
import { motion } from 'framer-motion';
import { Student, Teacher, Course, StudentStatus } from '../../types';
import StatisticsCard from '../StatisticsCard';
import DataTable, { Column } from '../DataTable';
import { UsersIcon } from '../icons/UsersIcon';
import { BookIcon } from '../icons/BookIcon';
import { AcademicCapIcon } from '../icons/AcademicCapIcon';
import { ChartBarIcon } from '../icons/ChartBarIcon';

// Mock data for demonstration
const mockStudents: Student[] = [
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
        lastName: 'Smith',
        email: 'jane.smith@school.com',
        studentId: 'STU002',
        dateOfBirth: '2005-07-22',
        grade: '10',
        section: 'B',
        enrollmentDate: '2020-09-01',
        status: StudentStatus.Active,
        phone: '555-0102',
    },
    {
        id: '3',
        firstName: 'Michael',
        lastName: 'Johnson',
        email: 'michael.j@school.com',
        studentId: 'STU003',
        dateOfBirth: '2004-11-08',
        grade: '11',
        section: 'A',
        enrollmentDate: '2019-09-01',
        status: StudentStatus.Active,
        phone: '555-0103',
    },
    {
        id: '4',
        firstName: 'Emily',
        lastName: 'Brown',
        email: 'emily.b@school.com',
        studentId: 'STU004',
        dateOfBirth: '2006-01-30',
        grade: '9',
        section: 'C',
        enrollmentDate: '2021-09-01',
        status: StudentStatus.Active,
        phone: '555-0104',
    },
    {
        id: '5',
        firstName: 'David',
        lastName: 'Wilson',
        email: 'david.w@school.com',
        studentId: 'STU005',
        dateOfBirth: '2003-05-12',
        grade: '12',
        section: 'A',
        enrollmentDate: '2018-09-01',
        status: StudentStatus.Active,
        phone: '555-0105',
    },
];

const mockTeachers: Teacher[] = [
    {
        id: 'T1',
        firstName: 'Sarah',
        lastName: 'Anderson',
        email: 'sarah.a@school.com',
        employeeId: 'EMP001',
        department: 'Mathematics',
        subjects: ['Algebra', 'Calculus'],
        phone: '555-0201',
        joinDate: '2015-08-15',
    },
    {
        id: 'T2',
        firstName: 'Robert',
        lastName: 'Martinez',
        email: 'robert.m@school.com',
        employeeId: 'EMP002',
        department: 'Science',
        subjects: ['Physics', 'Chemistry'],
        phone: '555-0202',
        joinDate: '2016-09-01',
    },
    {
        id: 'T3',
        firstName: 'Lisa',
        lastName: 'Taylor',
        email: 'lisa.t@school.com',
        employeeId: 'EMP003',
        department: 'English',
        subjects: ['Literature', 'Writing'],
        phone: '555-0203',
        joinDate: '2017-08-20',
    },
];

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
        grade: '10',
        section: 'A',
        schedule: 'Tue, Thu 10:00-11:30',
        room: 'Lab 101',
        status: 'Active' as any,
        credits: 4,
        semester: 'Fall 2024',
    },
];

interface AdminDashboardProps {
    onAddStudent?: () => void;
}

const AdminDashboard: FC<AdminDashboardProps> = ({ onAddStudent }) => {
    const [activeTab, setActiveTab] = useState<'students' | 'teachers' | 'courses'>('students');

    const studentColumns: Column<Student>[] = [
        { key: 'studentId', header: 'Student ID' },
        {
            key: 'firstName',
            header: 'Name',
            render: (student) => `${student.firstName} ${student.lastName}`,
        },
        { key: 'email', header: 'Email' },
        { key: 'grade', header: 'Grade' },
        { key: 'section', header: 'Section' },
        {
            key: 'status',
            header: 'Status',
            render: (student) => (
                <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        student.status === StudentStatus.Active
                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                            : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                    }`}
                >
                    {student.status}
                </span>
            ),
        },
    ];

    const teacherColumns: Column<Teacher>[] = [
        { key: 'employeeId', header: 'Employee ID' },
        {
            key: 'firstName',
            header: 'Name',
            render: (teacher) => `${teacher.firstName} ${teacher.lastName}`,
        },
        { key: 'email', header: 'Email' },
        { key: 'department', header: 'Department' },
        {
            key: 'subjects',
            header: 'Subjects',
            render: (teacher) => teacher.subjects.join(', '),
        },
    ];

    const courseColumns: Column<Course>[] = [
        { key: 'code', header: 'Course Code' },
        { key: 'name', header: 'Course Name' },
        { key: 'teacherName', header: 'Teacher' },
        { key: 'grade', header: 'Grade' },
        { key: 'section', header: 'Section' },
        { key: 'schedule', header: 'Schedule' },
        { key: 'credits', header: 'Credits' },
    ];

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
                        Admin Dashboard
                    </h2>
                    <p className="mt-1 text-slate-600 dark:text-slate-400">
                        Manage students, teachers, and courses
                    </p>
                </div>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onAddStudent}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 font-semibold"
                >
                    + Add Student
                </motion.button>
            </motion.div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatisticsCard
                    title="Total Students"
                    value={mockStudents.length}
                    icon={<UsersIcon className="w-6 h-6" />}
                    color="blue"
                    subtitle="Active students"
                    trend={{ value: 12, isPositive: true }}
                    delay={0.1}
                />
                <StatisticsCard
                    title="Total Teachers"
                    value={mockTeachers.length}
                    icon={<AcademicCapIcon className="w-6 h-6" />}
                    color="green"
                    subtitle="Faculty members"
                    trend={{ value: 5, isPositive: true }}
                    delay={0.2}
                />
                <StatisticsCard
                    title="Total Courses"
                    value={mockCourses.length}
                    icon={<BookIcon className="w-6 h-6" />}
                    color="purple"
                    subtitle="Active courses"
                    delay={0.3}
                />
                <StatisticsCard
                    title="Average GPA"
                    value="3.45"
                    icon={<ChartBarIcon className="w-6 h-6" />}
                    color="orange"
                    subtitle="School average"
                    trend={{ value: 3, isPositive: true }}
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
                        onClick={() => setActiveTab('students')}
                        className={`pb-3 px-4 font-semibold transition-colors ${
                            activeTab === 'students'
                                ? 'text-blue-600 border-b-2 border-blue-600'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                    >
                        Students
                    </button>
                    <button
                        onClick={() => setActiveTab('teachers')}
                        className={`pb-3 px-4 font-semibold transition-colors ${
                            activeTab === 'teachers'
                                ? 'text-blue-600 border-b-2 border-blue-600'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                    >
                        Teachers
                    </button>
                    <button
                        onClick={() => setActiveTab('courses')}
                        className={`pb-3 px-4 font-semibold transition-colors ${
                            activeTab === 'courses'
                                ? 'text-blue-600 border-b-2 border-blue-600'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                    >
                        Courses
                    </button>
                </div>

                {/* Tab Content */}
                {activeTab === 'students' && (
                    <DataTable
                        data={mockStudents}
                        columns={studentColumns}
                        searchPlaceholder="Search students..."
                        emptyMessage="No students found"
                    />
                )}
                {activeTab === 'teachers' && (
                    <DataTable
                        data={mockTeachers}
                        columns={teacherColumns}
                        searchPlaceholder="Search teachers..."
                        emptyMessage="No teachers found"
                    />
                )}
                {activeTab === 'courses' && (
                    <DataTable
                        data={mockCourses}
                        columns={courseColumns}
                        searchPlaceholder="Search courses..."
                        emptyMessage="No courses found"
                    />
                )}
            </motion.div>
        </div>
    );
};

export default AdminDashboard;
