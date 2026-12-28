import { useState } from 'react';
import { Lock, Key, BarChart3, Users, Calendar, FileText, Settings, Trophy, Upload, Download, PenLine, Award } from 'lucide-react';
import { api, errorMessage, useApi } from '../api';
import ClubMarks from '../components/dashboard/ClubMarks';
import ManageClaims from '../components/dashboard/ManageClaims';
import ManageClubs from '../components/dashboard/ManageClubs';
import ManageEvents from '../components/dashboard/ManageEvents';
import ManagePosts from '../components/dashboard/ManagePosts';
import type { Claim } from '../../shared/badges';
import type { Club } from '../../shared/clubs';
import { buildLeaderboard, todayInSriLanka, type ClubEvent } from '../../shared/leaderboard';
import type { Post } from '../../shared/posts';
import { RULES } from '../../shared/rules';
import { useLanguage } from '../language';

const BoardDashboard = ({ onLogout }: { onLogout: () => Promise<void> }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [error, setError] = useState('');
  const clubs = useApi<Club[]>('clubs');
  const events = useApi<ClubEvent[]>('events');
  const posts = useApi<Post[]>('posts');
  const claims = useApi<Claim[]>('claims');
  const waiting = claims.data?.filter((c) => c.status === 'pending').length ?? 0;
  const loadError = error || clubs.error || events.error || posts.error || claims.error;

  const reloadAll = async () => {
    await Promise.all([clubs.reload(), events.reload()]);
  };

  const handleLogout = async () => {
    try {
      await api('session', 'DELETE');
      await onLogout();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  const standings =
    clubs.data && events.data ? buildLeaderboard(clubs.data, events.data, RULES, todayInSriLanka()).standings : [];
  const leaders = standings.filter((s) => s.rank === 1 && s.marks > 0);
  const dashboardStats = [
    { label: 'Total Clubs', value: clubs.data?.length ?? '–', icon: Users, color: 'bg-brand-500' },
    { label: 'Recorded Events', value: events.data?.length ?? '–', icon: Calendar, color: 'bg-purple-500' },
    { label: leaders.length > 1 ? 'Leading Clubs (tied)' : 'Leading Club', value: leaders.map((s) => s.name).join(', ') || '–', icon: Trophy, color: 'bg-yellow-500' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600 mt-1">Welcome back</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-navy-800 text-white px-4 py-2 rounded-lg hover:bg-navy-900 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        {loadError && (
          <p role="alert" className="bg-red-50 text-red-800 rounded-lg p-4 mb-8">{loadError}</p>
        )}

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          {dashboardStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 ${stat.color} rounded-full flex items-center justify-center`}>
                    <Icon className="text-white" size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6 overflow-x-auto">
              {[
                { id: 'overview', label: 'Overview', icon: BarChart3 },
                { id: 'clubs', label: 'Manage Clubs', icon: Users },
                { id: 'events', label: 'Events', icon: Calendar },
                { id: 'marks', label: 'Marks', icon: Trophy },
                { id: 'blogs', label: 'Blogs', icon: PenLine },
                { id: 'badges', label: waiting ? `E-Badges (${waiting})` : 'E-Badges', icon: Award },
                { id: 'announcements', label: 'Announcements', icon: FileText },
                { id: 'settings', label: 'Settings', icon: Settings }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                      activeTab === tab.id
                        ? 'border-brand-500 text-brand-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon size={16} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Latest Events</h3>
                {events.data?.length === 0 && <p className="text-gray-600">No events have been recorded yet.</p>}
                <div className="space-y-3">
                  {events.data?.slice(0, 5).map((event) => (
                    <div key={event.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <p className="font-medium text-gray-900">{event.title}</p>
                      <span className="text-sm text-gray-500">{event.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'clubs' && clubs.data && <ManageClubs clubs={clubs.data} onSaved={reloadAll} />}

            {activeTab === 'events' && clubs.data && events.data && (
              <ManageEvents clubs={clubs.data} events={events.data} onChanged={reloadAll} />
            )}

            {activeTab === 'marks' && standings.length > 0 && <ClubMarks standings={standings} />}

            {activeTab === 'blogs' && clubs.data && posts.data && (
              <ManagePosts clubs={clubs.data} posts={posts.data} onChanged={posts.reload} />
            )}

            {activeTab === 'badges' && clubs.data && claims.data && (
              <ManageClaims clubs={clubs.data} claims={claims.data} onChanged={claims.reload} />
            )}

            {activeTab === 'announcements' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Announcement Management</h3>
                  <div className="space-x-3">
                    <button className="bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700 transition-colors flex items-center space-x-2">
                      <Upload size={16} />
                      <span>Upload Memo</span>
                    </button>
                    <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                      New Announcement
                    </button>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-8 text-center">
                  <FileText size={48} className="text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Announcement management interface would be implemented here</p>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">System Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 mb-3">User Management</h4>
                    <p className="text-gray-600 mb-4">Manage board member accounts and permissions</p>
                    <button className="bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700 transition-colors">
                      Manage Users
                    </button>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 mb-3">System Backup</h4>
                    <p className="text-gray-600 mb-4">Download system data and create backups</p>
                    <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2">
                      <Download size={16} />
                      <span>Create Backup</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const { t } = useLanguage();
  const session = useApi<{ loggedIn: boolean }>('session');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await api('session', 'POST', { password });
      setPassword('');
      await session.reload();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  if (session.data?.loggedIn) return <BoardDashboard onLogout={session.reload} />;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-brand-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="text-white" size={32} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('Board Members Login')}</h1>
            <p className="text-gray-600">{t('Access the administrative dashboard')}</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                {t('Password')}
              </label>
              <div className="relative">
                <Key className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  placeholder={t('Enter the board password')}
                  autoComplete="current-password"
                  required
                />
              </div>
            </div>

            {(error || session.error) && (
              <p role="alert" className="text-sm text-red-700">{error || session.error}</p>
            )}

            <button
              type="submit"
              className="w-full bg-brand-600 text-white py-3 px-4 rounded-lg hover:bg-brand-700 transition-colors font-semibold"
            >
              {t('Login to Dashboard')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
