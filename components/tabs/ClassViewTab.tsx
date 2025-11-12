import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users } from 'lucide-react';
import { Student } from '../../types';

interface ClassViewTabProps {
  allStudents: Student[];
  currentStudent: Student;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-800 p-2 border border-gray-700 rounded-md shadow-lg">
        <p className="text-gray-300 font-medium">{`${label}`}</p>
        <p className="text-white">{`Attendance: ${payload[0].value}%`}</p>
      </div>
    );
  }
  return null;
};

export default function ClassViewTab({ allStudents, currentStudent }: ClassViewTabProps) {
  const classStudents = allStudents.map(s => ({
    name: s.studentName.split(' ')[0],
    attendance: s.percentage,
    isCurrentUser: s.hallticket === currentStudent.hallticket,
  }));

  const sortedStudents = [...allStudents].sort((a, b) => b.percentage - a.percentage);
  const classRank = sortedStudents.findIndex(s => s.hallticket === currentStudent.hallticket) + 1;
  const classAverage = (allStudents.reduce((acc, s) => acc + s.percentage, 0) / allStudents.length).toFixed(1);

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
      <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <Users size={24} className="text-white" />
        Class Attendance Comparison
      </h3>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={classStudents}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
          <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
          <YAxis stroke="#9ca3af" fontSize={12} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 255, 255, 0.1)' }}/>
          <Bar dataKey="attendance" radius={[4, 4, 0, 0]}>
            {
              classStudents.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.isCurrentUser ? '#ffffff' : '#6b7280'} />
              ))
            }
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="text-center p-4 bg-gray-800/50 rounded-xl border border-gray-700">
          <p className="text-gray-400 text-sm">Class Average</p>
          <p className="text-white text-2xl font-bold">{classAverage}%</p>
        </div>
        <div className="text-center p-4 bg-gray-800/50 rounded-xl border border-gray-700">
          <p className="text-gray-400 text-sm">Your Rank</p>
          <p className="text-white text-2xl font-bold">#{classRank}</p>
        </div>
        <div className="text-center p-4 bg-gray-800/50 rounded-xl border border-gray-700">
          <p className="text-gray-400 text-sm">Total Students</p>
          <p className="text-white text-2xl font-bold">{allStudents.length}</p>
        </div>
      </div>
    </div>
  );
}
// Adding dummy Cell component as it is used by Bar
const Cell = (props: any) => {
  return <rect {...props}/>;
};
