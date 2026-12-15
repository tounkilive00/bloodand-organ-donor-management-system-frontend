import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="card">
      <h2>Page not found</h2>
      <p>The page you requested does not exist.</p>
      <Link to="/" className="btn-link">
        Back to Home
      </Link>
    </div>
  );
}

export default NotFoundPage;
