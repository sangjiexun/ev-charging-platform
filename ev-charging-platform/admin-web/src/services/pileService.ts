import request from '../utils/request';

export interface PileStats {
  totalPiles: number;
  todayEnergy: number;
  totalStations: number;
}

export interface Pile {
  id: string;
  name: string;
  type: string;
  status: string;
  longitude: number;
  latitude: number;
}

export const getPileStats = () => {
  return request.get<any, PileStats>('/piles/stats');
};

export const getPiles = () => {
  return request.get<any, Pile[]>('/piles').catch(() => {
    console.warn('Using mock data for piles');
    return [
      { id: 'P001', name: 'Zhongshan Fast Charger 01', type: 'DC Fast', status: 'Available', longitude: 121.64, latitude: 38.92 },
      { id: 'P002', name: 'Zhongshan Fast Charger 02', type: 'DC Fast', status: 'Charging', longitude: 121.64, latitude: 38.92 },
      { id: 'P003', name: 'Xigang Standard 01', type: 'AC Standard', status: 'Offline', longitude: 121.61, latitude: 38.91 },
      { id: 'P004', name: 'Shahekou Supercharger', type: 'Tesla Super', status: 'Available', longitude: 121.59, latitude: 38.90 },
      { id: 'P005', name: 'Ganjingzi Hub 01', type: 'DC Fast', status: 'Charging', longitude: 121.56, latitude: 38.95 },
    ];
  });
};
