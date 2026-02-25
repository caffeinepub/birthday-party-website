import { useIsCurrentUserAdmin } from './hooks/useQueries';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import AdminDashboard from './components/AdminDashboard';

export default function App() {
  const { identity } = useInternetIdentity();
  const { data: isAdmin } = useIsCurrentUserAdmin();

  const isAuthenticated = !!identity;

  return (
    <Layout>
      {isAuthenticated && isAdmin ? (
        <AdminDashboard />
      ) : (
        <LandingPage />
      )}
    </Layout>
  );
}
