import { BookOpen } from 'lucide-react';
import { Student } from '../../types';

interface SubjectsTabProps {
  student: Student;
}

export default function SubjectsTab({ student }: SubjectsTabProps) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
      <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <BookOpen size={24} className="text-white" />
        Subject Details
      </h3>
      <div className="space-y-4">
        {student.subjects.map((subject, idx) => (
          <div key={idx} className="bg-gray-800/50 rounded-xl p-4 border border-gray-700 hover:border-white/50 transition-all">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3">
              <div>
                <h4 className="text-white font-semibold">{subject.name}</h4>
                <p className="text-gray-400 text-sm">{subject.present} / {subject.total} classes</p>
              </div>
              <div className={`text-2xl font-bold mt-2 sm:mt-0 ${subject.percentage >= 75 ? 'text-white' : 'text-gray-400'}`}>
                {subject.percentage.toFixed(1)}%
              </div>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2.5 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${subject.percentage >= 75 ? 'bg-white' : 'bg-gray-500'}`}
                style={{ width: `${subject.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
