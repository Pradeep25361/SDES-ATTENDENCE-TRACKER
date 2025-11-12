import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { BarChart as BarChartIcon, Target } from 'lucide-react';
import { Student } from '../../types';

interface OverviewTabProps {
  student: Student;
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

export default function OverviewTab({ student }: OverviewTabProps) {
  const attendanceData = student.subjects.map(sub => ({
    name: sub.name.length > 15 ? sub.name.substring(0, 12) + '...' : sub.name,
    percentage: sub.percentage
  }));

  const pieData = [
    { name: 'Present', value: student.totalPresent, color: '#ffffff' },
    { name: 'Absent', value: student.totalPeriods - student.totalPresent, color: '#4b5563' }
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <BarChartIcon size={24} className="text-white" />
          Subject-wise Attendance
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={attendanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
            <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 255, 255, 0.1)' }}/>
            <Bar dataKey="percentage" fill="#ffffff" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Target size={24} className="text-white" />
          Overall Distribution
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '8px' }}/>
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
