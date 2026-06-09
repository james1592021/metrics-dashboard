import { useState } from 'react';
import Sidebar from './components/Sidebar';
import DashboardPage from './pages/DashboardPage';
import AnalyticsPage from './pages/AnalyticsPage';
import OrdersPage from './pages/OrdersPage';
import CustomersPage from './pages/CustomersPage';
import ProductsPage from './pages/ProductsPage';

const pages: Record<string, React.ReactNode> = {
  dashboard: <DashboardPage />,
  analytics: <AnalyticsPage />,
  orders: <OrdersPage />,
  customers: <CustomersPage />,
  products: <ProductsPage />,
};

export default function App() {
  const [active, setActive] = useState('dashboard');

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar active={active} onNavigate={setActive} />
      {pages[active]}
    </div>
  );
}
