import { Student } from '../types';
import { LogOut } from 'lucide-react';

interface HeaderProps {
    student: Student;
    onLogout: () => void;
}

export default function Header({ student, onLogout }: HeaderProps) {
    return (
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div>
                <h1 className="text-3xl font-bold text-white">Welcome, {student.studentName.split(' ')[0]}!</h1>
                <p className="text-gray-400 mt-1">Here is your attendance summary.</p>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-2 mt-4 sm:mt-0 flex items-center gap-3 border border-gray-700">
                <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-bold">
                    {student.studentName.charAt(0)}
                </div>
                <div className="text-left hidden md:block">
                    <p className="text-white font-semibold text-sm">{student.studentName}</p>
                    <p className="text-gray-400 text-xs">{student.hallticket} • {student.section}</p>
                </div>
                 <button onClick={onLogout} className="lg:hidden p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-md transition-colors">
                  <LogOut size={18} />
                </button>
            </div>
        </header>
    );
}
