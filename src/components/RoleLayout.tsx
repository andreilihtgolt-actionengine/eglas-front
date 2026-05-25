import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface RoleLayoutProps {
  title: string;
}

export function RoleLayout({ title }: RoleLayoutProps) {
  const { user, logout } = useAuth();

  return (
    <div className="role-page">
      <header className="role-header">
        <div>
          <h1>{title}</h1>
          <p className="muted">
            {user?.name} · {user?.email} · {user?.role}
          </p>
        </div>
        <button type="button" onClick={logout}>
          Выйти
        </button>
      </header>
      <main className="role-main">
        <p>Здесь будет контент для роли.</p>
        <Link to="/login">На страницу входа</Link>
      </main>
    </div>
  );
}
