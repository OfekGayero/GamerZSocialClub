import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="card stack">
    <h1>404 - Page not found</h1>
    <p className="muted">This page does not exist.</p>
    <Link to="/">Back to home</Link>
  </div>
);

export default NotFound;
