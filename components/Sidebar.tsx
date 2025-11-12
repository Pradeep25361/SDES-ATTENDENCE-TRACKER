import { NAV_ITEMS } from '../constants';
import { LogOut } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tabId: string) => void;
  onLogout: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, onLogout }: SidebarProps) {
  return (
    <aside className="fixed top-0 left-0 h-full bg-black border-r border-gray-800 w-16 sm:w-20 lg:w-64 flex flex-col justify-between transition-all duration-300 z-30">
      <div>
        <div className="flex items-center justify-center h-20 border-b border-gray-800">
            <span className="text-3xl lg:hidden">🎓</span>
            <h1 className="text-2xl font-bold text-white hidden lg:block">🎓 SDES</h1>
        </div>
        <nav className="mt-4">
          <ul>
            {NAV_ITEMS.map(item => (
              <li key={item.id} className="px-2 lg:px-4">
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center w-full p-3 my-1 rounded-lg transition-colors duration-200 ${
                    activeTab === item.id
                      ? 'bg-white text-black'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <item.icon size={20} className="lg:mr-4 flex-shrink-0" />
                  <span className="hidden lg:inline font-medium">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="p-2 lg:p-4 border-t border-gray-800">
        <button
          onClick={onLogout}
          className="flex items-center w-full p-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors duration-200"
        >
          <LogOut size={20} className="lg:mr-4 flex-shrink-0" />
          <span className="hidden lg:inline font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}
