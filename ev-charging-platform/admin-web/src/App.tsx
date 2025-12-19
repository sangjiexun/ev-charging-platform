import React from 'react';
import { ConfigProvider } from 'antd';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { appTheme } from './styles/theme';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import PileList from './pages/PileList';
import UserRecords from './pages/UserRecords';
import CarbonFootprint from './pages/esg/CarbonFootprint';
import PointsRedemption from './pages/esg/PointsRedemption';
import BlockchainBrowser from './pages/blockchain/BlockchainBrowser';
import BlockchainExchange from './pages/blockchain/BlockchainExchange';
import BlockchainServer from './pages/blockchain/BlockchainServer';
import BlockchainMap from './pages/blockchain/BlockchainMap';
import VehicleRental from './pages/rental/VehicleRental';

const App: React.FC = () => {
  return (
    <ConfigProvider theme={appTheme}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="piles" element={<PileList />} />
            <Route path="rental" element={<VehicleRental />} />
            <Route path="users/records" element={<UserRecords />} />
            <Route path="esg/carbon-footprint" element={<CarbonFootprint />} />
            <Route path="esg/points-redemption" element={<PointsRedemption />} />
            <Route path="blockchain/browser" element={<BlockchainBrowser />} />
            <Route path="blockchain/exchange" element={<BlockchainExchange />} />
            <Route path="blockchain/server" element={<BlockchainServer />} />
            <Route path="blockchain/map" element={<BlockchainMap />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
};

export default App;
