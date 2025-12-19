import axios from 'axios';

// Types
export interface CarInfo {
  brand: string;
  model: string;
  plateNumber: string;
  vin: string;
  batteryType: string;
  batteryCapacity: number; // kWh
}

export interface BatteryHealth {
  soh: number; // State of Health %
  temperature: number; // Celsius
  voltage: number; // V
  cycles: number;
  cellStatus: 'Normal' | 'Warning' | 'Critical';
  lastCheck: string;
}

export interface PaymentInfo {
  amount: number;
  currency: string;
  method: 'WeChat' | 'Alipay' | 'CreditCard' | 'Balance';
  transactionId: string;
  status: 'Success' | 'Pending' | 'Failed';
  topUpAmount?: number; // If this was a top-up
  balanceAfter?: number;
}

export interface UserRecord {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  startTime: string;
  endTime: string;
  duration: number; // minutes
  energyConsumed: number; // kWh
  stationName: string;
  stationId: string;
  car: CarInfo;
  battery: BatteryHealth;
  payment: PaymentInfo;
}

// Mock Data Generator
const BRANDS = ['Tesla', 'BYD', 'NIO', 'Xpeng', 'Zeekr'];
const MODELS: Record<string, string[]> = {
  'Tesla': ['Model 3', 'Model Y', 'Model S'],
  'BYD': ['Han', 'Tang', 'Seal'],
  'NIO': ['ET7', 'ES6', 'ET5'],
  'Xpeng': ['P7', 'G9'],
  'Zeekr': ['001', '009']
};

const generateMockRecords = (count: number): UserRecord[] => {
  return Array.from({ length: count }).map((_, index) => {
    const brand = BRANDS[Math.floor(Math.random() * BRANDS.length)];
    const model = MODELS[brand][Math.floor(Math.random() * MODELS[brand].length)];
    const isTopUp = Math.random() > 0.7;
    
    return {
      id: `REC-${Date.now()}-${index}`,
      userId: `U-${1000 + index}`,
      userName: ['Zhang San', 'Li Si', 'Wang Wu', 'Zhao Liu', 'Mike Chen'][Math.floor(Math.random() * 5)],
      startTime: new Date(Date.now() - Math.random() * 10000000).toISOString(),
      endTime: new Date().toISOString(),
      duration: Math.floor(Math.random() * 120 + 20),
      energyConsumed: parseFloat((Math.random() * 60 + 10).toFixed(2)),
      stationName: ['Dalian Zhongshan St.', 'Software Park A', 'Xinghai Square', 'Airport T3'][Math.floor(Math.random() * 4)],
      stationId: `ST-${Math.floor(Math.random() * 100)}`,
      car: {
        brand,
        model,
        plateNumber: `辽B ${Math.floor(Math.random() * 10)}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${Math.floor(Math.random() * 1000)}`,
        vin: `L${Math.random().toString(36).substring(2, 18).toUpperCase()}`,
        batteryType: 'Lithium Iron Phosphate',
        batteryCapacity: 75
      },
      battery: {
        soh: parseFloat((90 + Math.random() * 10).toFixed(1)),
        temperature: Math.floor(Math.random() * 15 + 25),
        voltage: Math.floor(Math.random() * 50 + 350),
        cycles: Math.floor(Math.random() * 500 + 50),
        cellStatus: 'Normal',
        lastCheck: new Date().toISOString()
      },
      payment: {
        amount: parseFloat((Math.random() * 100 + 20).toFixed(2)),
        currency: 'CNY',
        method: ['WeChat', 'Alipay', 'Balance'][Math.floor(Math.random() * 3)] as any,
        transactionId: `TX-${Math.random().toString(36).substring(2, 12).toUpperCase()}`,
        status: 'Success',
        topUpAmount: isTopUp ? 500 : 0,
        balanceAfter: isTopUp ? 500 + Math.random() * 200 : undefined
      }
    };
  });
};

// Simulated Service
export const getUserRecords = async (): Promise<UserRecord[]> => {
  // In a real app, this would be an axios call
  // return axios.get('/api/records');
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(generateMockRecords(20));
    }, 800);
  });
};
