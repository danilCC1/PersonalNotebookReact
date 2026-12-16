import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header>
      <div className="header-content">
        <Link to="/" className="header-title-link">
          <h1>Мій нотатник</h1>
        </Link>
        <p>Особисті записи та плани</p>
        <nav className="header-nav">
          <Link to="/">Усі нотатки</Link>
        </nav>
      </div>
    </header>
  );
}