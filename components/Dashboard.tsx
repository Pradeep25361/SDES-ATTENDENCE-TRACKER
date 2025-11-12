import { useState } from 'react';
import { Student } from '../types';
import Sidebar from './Sidebar';
import Header from './Header';
import OverviewTab from './tabs/OverviewTab';
import SubjectsTab from './tabs/SubjectsTab';
import AnalysisTab from './tabs/AnalysisTab';
import ClassViewTab from './tabs/ClassViewTab';
import { MOCK_STUDENTS } from '../constants';

interface DashboardProps {
  student: Student;
  onLogout: () => void;
}

export default function Dashboard({ student, onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab student={student} />;
      case 'subjects':
        return <SubjectsTab student={student} />;
      case 'analysis':
        return <AnalysisTab student={student} />;
      case 'class':
        return <ClassViewTab allStudents={MOCK_STUDENTS} currentStudent={student} />;
      default:
        return <OverviewTab student={student} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-black">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={onLogout} />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 ml-16 sm:ml-20 lg:ml-64 transition-all duration-300">
        <Header student={student} onLogout={onLogout} />
        <div className="mt-8">
            {renderContent()}
        </div>
        <footer className="mt-12 text-center border-t border-gray-800 pt-8">
          <p className="text-gray-400 mb-4 text-sm">🎓 SDES Attendance Tracker</p>
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-3 max-w-md mx-auto">
            <p className="text-gray-300 text-xs">
              🕚 Attendance updates daily at 11:00 PM by admin
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
