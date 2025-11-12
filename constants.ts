
import { Student } from './types';
import { LayoutDashboard, BookOpen, TrendingUp, Users } from 'lucide-react';

export const MOCK_STUDENTS: Student[] = [
  {
    hallticket: '23E41A66B5',
    studentName: 'Yeruva Saipradeepreddy',
    section: 'AIML-B',
    percentage: 87.5,
    totalPresent: 245,
    totalPeriods: 280,
    subjects: [
      { name: 'Data Structures', present: 42, total: 48, percentage: 87.5 },
      { name: 'Operating Systems', present: 45, total: 50, percentage: 90.0 },
      { name: 'DBMS', present: 38, total: 46, percentage: 82.6 },
      { name: 'Web Technologies', present: 40, total: 44, percentage: 90.9 },
      { name: 'Software Engineering', present: 41, total: 48, percentage: 85.4 }
    ]
  },
  {
    hallticket: '23E41A6664',
    studentName: 'Beemnathi Uday',
    section: 'AIML-B',
    percentage: 92.3,
    totalPresent: 258,
    totalPeriods: 280,
    subjects: [
      { name: 'Data Structures', present: 46, total: 48, percentage: 95.8 },
      { name: 'Operating Systems', present: 48, total: 50, percentage: 96.0 },
      { name: 'DBMS', present: 43, total: 46, percentage: 93.5 },
      { name: 'Web Technologies', present: 42, total: 44, percentage: 95.5 },
      { name: 'Software Engineering', present: 44, total: 48, percentage: 91.7 }
    ]
  },
  {
    hallticket: '23P81A6215',
    studentName: 'Aditya Reddy',
    section: 'CSE-A',
    percentage: 78.2,
    totalPresent: 219,
    totalPeriods: 280,
    subjects: [
      { name: 'Data Structures', present: 38, total: 48, percentage: 79.2 },
      { name: 'Operating Systems', present: 40, total: 50, percentage: 80.0 },
      { name: 'DBMS', present: 35, total: 46, percentage: 76.1 },
      { name: 'Web Technologies', present: 34, total: 44, percentage: 77.3 },
      { name: 'Software Engineering', present: 36, total: 48, percentage: 75.0 }
    ]
  }
];

export const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'subjects', label: 'Subjects', icon: BookOpen },
  { id: 'analysis', label: 'Analysis', icon: TrendingUp },
  { id: 'class', label: 'Class View', icon: Users }
];
