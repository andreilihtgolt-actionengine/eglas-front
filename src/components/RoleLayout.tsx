import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuth } from '../context/useAuth';

interface RoleLayoutProps {
  title: string;
  children?: ReactNode;
}

export function RoleLayout({ title, children }: RoleLayoutProps) {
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
        {children ?? <p>Здесь будет контент для роли.</p>}
        <Link to="/login">На страницу входа</Link>
      </main>
    </div>
  );
}
