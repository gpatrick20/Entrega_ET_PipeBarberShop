import { Navigate } from 'react-router-dom';
import { isAuthenticated } from '../services/AuthService';


export const ProtectedRoute = ({ children }) => {
  const authenticated = isAuthenticated();

  if (!authenticated) {
    return <Navigate to="/iniciosesion" replace />;
  }

  return children;
};

export default ProtectedRoute;
