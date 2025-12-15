import { Users } from 'lucide-react';
import { UserList } from './components/UserList';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">
              <Users size={24} />
            </div>
            <span className="logo-text">User Manager</span>
          </div>
          <p className="tagline">Manage your users with ease</p>
        </div>
      </header>

      <main className="app-main">
        <UserList />
      </main>

      <footer className="app-footer">
        <p>Built with React, React Query & Zustand</p>
      </footer>
    </div>
  );
}

export default App;
