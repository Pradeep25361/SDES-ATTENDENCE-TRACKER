import { Award, TrendingUp } from 'lucide-react';
import { Student } from '../../types';

interface AnalysisTabProps {
  student: Student;
}

export default function AnalysisTab({ student }: AnalysisTabProps) {
  const isGoodStanding = student.percentage >= 75;
  const lowestSubject = [...student.subjects].sort((a, b) => a.percentage - b.percentage)[0];

  const daysToReach90 = Math.ceil((0.9 * (student.totalPeriods + 20) - student.totalPresent));
  const safeToMiss = Math.max(0, Math.floor(student.totalPresent / 0.75 - student.totalPeriods));

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Award size={24} className="text-white" />
          Performance Insights
        </h3>
        <div className="space-y-4">
          <div className={`flex items-center gap-3 p-4 rounded-xl ${isGoodStanding ? 'bg-white/5 border border-white/10' : 'bg-gray-500/10 border border-gray-500/20'}`}>
            <TrendingUp className={isGoodStanding ? "text-white" : "text-gray-400"} size={24} />
            <div>
              <p className="text-white font-semibold">{isGoodStanding ? 'Excellent Progress!' : 'Needs Improvement'}</p>
              <p className="text-gray-400 text-sm">{isGoodStanding ? "You're maintaining good attendance" : "Your attendance is below the required 75%"}</p>
            </div>
          </div>
          <div className="p-4 bg-gray-800/50 rounded-xl border border-gray-700">
            <p className="text-gray-400 text-sm mb-1">Classes needed for 90% (assuming 20 more total classes)</p>
            <p className="text-white text-2xl font-bold">{daysToReach90 > 0 ? daysToReach90 : "Goal Achieved"}</p>
          </div>
          <div className="p-4 bg-gray-800/50 rounded-xl border border-gray-700">
            <p className="text-gray-400 text-sm mb-1">Classes you can miss (to maintain 75%)</p>
            <p className="text-white text-2xl font-bold">{safeToMiss}</p>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">Recommendations</h3>
        <div className="space-y-3">
          <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
            <p className="text-white font-semibold mb-1">✅ {isGoodStanding ? 'Keep it up!' : 'Attendance Alert'}</p>
            <p className="text-gray-400 text-sm">{isGoodStanding ? 'Your attendance is above the minimum requirement.' : 'Focus on attending all classes to improve your percentage.'}</p>
          </div>
          <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
            <p className="text-white font-semibold mb-1">📚 Focus Area</p>
            <p className="text-gray-400 text-sm">{lowestSubject.name} needs attention - currently at {lowestSubject.percentage.toFixed(1)}%</p>
          </div>
          <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
            <p className="text-white font-semibold mb-1">🎯 Next Goal</p>
            <p className="text-gray-400 text-sm">Attend your next {Math.ceil(5 - (student.percentage % 5))} classes consecutively to see a percentage boost!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
