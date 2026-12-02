import Layout from './Layout';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Dashboard } from '@pages/Dashboard/Dashboard';
import { lazyWithReload } from '@helpers/lazyWithReload';
import { ThemeProvider } from '@contexts/ThemeContext';
import { GlobalStyles } from '@styles/GlobalStyles';

// Pages are loaded on demand (one chunk each), keeping the first load small.
// The Suspense boundary lives in Layout, so the navbar stays visible while a page loads.
const DashboardOverview = lazyWithReload(() => import('@pages/Dashboard/DashboardOverview').then(m => m.DashboardOverview));
const DashboardCalculator = lazyWithReload(() => import('@pages/Dashboard/DashboardCalculator').then(m => m.DashboardCalculator));
const Ingredients = lazyWithReload(() => import('@pages/Ingredients').then(m => m.Ingredients));
const Bundles = lazyWithReload(() => import('@pages/Bundles').then(m => m.Bundles));
const Cakes = lazyWithReload(() => import('@pages/Cakes').then(m => m.Cakes));
const Sizes = lazyWithReload(() => import('@pages/Sizes').then(m => m.Sizes));
const Menu = lazyWithReload(() => import('@pages/Menu').then(m => m.Menu));
const Sales = lazyWithReload(() => import('@pages/Sales').then(m => m.Sales));
const Customers = lazyWithReload(() => import('@pages/Customers').then(m => m.Customers));

function App() {
  return (
    <ThemeProvider>
      <GlobalStyles />
      <Router>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Dashboard />}>
                <Route index element={<DashboardOverview />} />
                <Route path="calculadora" element={<DashboardCalculator />} />
              </Route>

              <Route path="/ingredientes" element={<Ingredients />} />
              <Route path="/conjuntos" element={<Bundles />} />
              <Route path="/bolos" element={<Cakes />} />
              <Route path="/tamanhos" element={<Sizes />} />
              <Route path="/cardapio" element={<Menu />} />
              <Route path="/vendas" element={<Sales />} />
              <Route path="/clientes" element={<Customers />} />
            </Route>
          </Routes>
      </Router>
    </ThemeProvider>
  )
}

export default App;
