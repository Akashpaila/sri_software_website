import { useEffect, useState } from 'react';
import { Award, BookOpen, Calendar, TrendingUp, Target, Clock } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface DashboardHomeProps {
  studentId: string;
  studentName: string;
}

export default function DashboardHome({ studentId, studentName }: DashboardHomeProps) {
  const [stats, setStats] = useState({
    attendance: 0,
    projectScore: 0,
    testScore: 0,
    performance: 'Loading...',
    pendingTasks: 0,
    completedProjects: 0,
  });

  useEffect(() => {
    loadDashboardData();
  }, [studentId]);

  const loadDashboardData = async () => {
    try {
      const [studentData, tasks, projects, attendance] = await Promise.all([
        supabase.from('student_registrations').select('*').eq('student_id', studentId).maybeSingle(),
        supabase.from('student_tasks').select('*').eq('student_id', studentId),
        supabase.from('student_projects').select('*').eq('student_id', studentId),
        supabase.from('student_attendance').select('*').eq('student_id', studentId),
      ]);

      if (studentData.data) {
        setStats({
          attendance: studentData.data.attendance_percentage || 0,
          projectScore: studentData.data.project_score || 0,
          testScore: studentData.data.test_score || 0,
          performance: studentData.data.performance_rating || 'Not Evaluated',
          pendingTasks: tasks.data?.filter((t: any) => t.status === 'pending').length || 0,
          completedProjects: projects.data?.filter((p: any) => p.status === 'completed').length || 0,
        });
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 text-white">
        <h2 className="text-3xl font-bold mb-2">Welcome Back, {studentName}!</h2>
        <p className="text-blue-100">Here's your learning progress overview</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <Calendar className="w-10 h-10 text-blue-600" />
            <span className="text-3xl font-bold text-gray-900 dark:text-white">{stats.attendance}%</span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Attendance</h3>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <Award className="w-10 h-10 text-green-600" />
            <span className="text-3xl font-bold text-gray-900 dark:text-white">{stats.projectScore}</span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Project Score</h3>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <BookOpen className="w-10 h-10 text-purple-600" />
            <span className="text-3xl font-bold text-gray-900 dark:text-white">{stats.testScore}</span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Test Score</h3>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-10 h-10 text-orange-600" />
            <span className="text-lg font-bold text-gray-900 dark:text-white">{stats.performance}</span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Performance</h3>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3 mb-4">
            <Target className="w-6 h-6 text-blue-600" />
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Pending Tasks</h3>
          </div>
          <p className="text-3xl font-bold text-blue-600">{stats.pendingTasks}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Tasks awaiting submission</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3 mb-4">
            <Clock className="w-6 h-6 text-green-600" />
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Completed Projects</h3>
          </div>
          <p className="text-3xl font-bold text-green-600">{stats.completedProjects}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Successfully completed</p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <button className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors text-left">
            <BookOpen className="w-6 h-6 text-blue-600 mb-2" />
            <p className="font-medium text-gray-900 dark:text-white">Add Note</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Create daily note</p>
          </button>
          <button className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors text-left">
            <Target className="w-6 h-6 text-green-600 mb-2" />
            <p className="font-medium text-gray-900 dark:text-white">Submit Task</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Complete assignment</p>
          </button>
          <button className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors text-left">
            <Award className="w-6 h-6 text-purple-600 mb-2" />
            <p className="font-medium text-gray-900 dark:text-white">View Progress</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Check performance</p>
          </button>
        </div>
      </div>
    </div>
  );
}
