import { useState, useEffect } from 'react';
import Chat from './components/Chat';
import { Home, Moon, Sun } from 'lucide-react';

function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDark));
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gradient-to-br from-slate-900 to-slate-800' : 'bg-gradient-to-br from-blue-50 to-indigo-100'}`}>
      <header className={`shadow-sm border-b border-border ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Home className="w-8 h-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-foreground">Mighty Tree Properties</h1>
                <p className="text-sm text-muted-foreground">Your AI Guest Concierge</p>
              </div>
            </div>
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-colors ${
                isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-gray-100 hover:bg-gray-200'
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-foreground" />
              ) : (
                <Moon className="w-5 h-5 text-foreground" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className={`${isDark ? 'bg-slate-900' : 'bg-white'} rounded-xl shadow-lg p-6 mb-6`}>
          <Chat />
        </div>

        <div className={`${isDark ? 'bg-slate-900' : 'bg-white'} rounded-xl shadow-lg p-6`}>
          <h3 className="font-semibold mb-3 text-foreground">Quick Tips</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Click on any common question button above to get instant answers</li>
            <li>• Type your own question in the chat input field</li>
            <li>• Ask about our destinations, homes, and amenities</li>
            <li>• Get help with booking, check-in, and local recommendations</li>
          </ul>
        </div>
      </main>

      <footer className={`${isDark ? 'bg-slate-900' : 'bg-white'} border-t border-border mt-12`}>
        <div className="max-w-6xl mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>© 2026 Mighty Tree Properties. Powered by DeepSeek AI.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
