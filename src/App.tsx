import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import { Layout } from './components/layout/Layout';
import { Overview } from './pages/Overview';
import { Mandate } from './pages/Mandate';
import { PnL } from './pages/PnL';
import { Okrs } from './pages/Okrs';
import { Execution } from './pages/Execution';
import { Sops } from './pages/Sops';
import { SalesOps } from './pages/SalesOps';
import { Roadmap } from './pages/Roadmap';
import { OrgStructure } from './pages/OrgStructure';
import { DecisionModels } from './pages/DecisionModels';
import { KpiLibrary } from './pages/KpiLibrary';
import { AnnualStrategy } from './pages/AnnualStrategy';
import { PerformanceReview } from './pages/PerformanceReview';
import { CompetitorLandscape } from './pages/CompetitorLandscape';
import { EventPortfolio } from './pages/EventPortfolio';

function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Overview />} />
            <Route path="mandate" element={<Mandate />} />
            <Route path="pnl" element={<PnL />} />
            <Route path="ops" element={<SalesOps />} />
            <Route path="roadmap" element={<Roadmap />} />
            <Route path="org" element={<OrgStructure />} />
            <Route path="sops" element={<Sops />} />
            <Route path="okrs" element={<Okrs />} />
            <Route path="execution" element={<Execution />} />
            
            {/* Unified Decision Models Route */}
            <Route path="daci" element={<DecisionModels />} />
            <Route path="rapid" element={<DecisionModels />} />
            <Route path="raci" element={<DecisionModels />} />
            
            <Route path="kpis" element={<KpiLibrary />} />
            
            <Route path="strategy" element={<AnnualStrategy />} />
            <Route path="performance" element={<PerformanceReview />} />
            
            {/* New Routes */}
            <Route path="competitors" element={<CompetitorLandscape />} />
            <Route path="portfolio" element={<EventPortfolio />} />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DataProvider>
  );
}

export default App;
