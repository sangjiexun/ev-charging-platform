import React, { useEffect, useState, useRef } from 'react';
import { Card, Col, Row, Statistic, Typography } from 'antd';
import { ThunderboltOutlined, CarOutlined, EnvironmentOutlined } from '@ant-design/icons';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import ParticleBackground from '../components/ParticleBackground';
import { getPileStats } from '../services/pileService';
import type { PileStats } from '../services/pileService';
import axios from 'axios';
import { useTranslation } from 'react-i18next';

const { Title, Text } = Typography;

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<PileStats>({
    totalPiles: 0,
    todayEnergy: 0,
    totalStations: 0,
  });
  const { t } = useTranslation();
  const [trendData, setTrendData] = useState<number[]>([]);
  const [geoJsonLoaded, setGeoJsonLoaded] = useState(false);
  const [activeGrid, setActiveGrid] = useState<'all' | 'hongyanhe' | 'zhuanghe'>('all');

  // Nuclear Power Plant Coordinates
  const powerPlants = {
    hongyanhe: { name: t('dashboard.hongyanhe'), pos: [121.48, 39.79] },
    zhuanghe: { name: t('dashboard.zhuanghe'), pos: [122.90, 39.60] }
  };

  // Mock Intermediate Stations
  const substations = [
    { name: 'North Substation', pos: [121.9, 39.4], type: 'sub' },
    { name: 'East Substation', pos: [122.5, 39.3], type: 'sub' }
  ];

  const boosters = [
    { name: 'Ganjingzi Booster', pos: [121.56, 39.05], type: 'booster' },
    { name: 'Zhongshan Booster', pos: [121.65, 38.95], type: 'booster' },
    { name: 'Jinzhou Booster', pos: [121.8, 39.15], type: 'booster' },
    { name: 'Lvshun Booster', pos: [121.35, 38.9], type: 'booster' }
  ];

  // Charging Station Data (Mock)
  const stations = [
    { name: 'Zhongshan District', value: [121.64, 38.92, 150] },
    { name: 'Xigang District', value: [121.61, 38.91, 120] },
    { name: 'Shahekou District', value: [121.59, 38.90, 90] },
    { name: 'Ganjingzi District', value: [121.56, 38.95, 200] },
    { name: 'Lvshunkou District', value: [121.26, 38.81, 50] },
    { name: 'Jinzhou District', value: [121.71, 39.10, 80] }
  ];

  useEffect(() => {
    getPileStats().then(data => {
      setStats(data);
    }).catch(err => {
      console.error("Failed to fetch stats", err);
    });

    // Initial random data for trend
    setTrendData(new Array(7).fill(0).map(() => Math.floor(Math.random() * 500 + 1000)));

    // Fetch Dalian GeoJSON
    axios.get('https://geo.datav.aliyun.com/areas_v3/bound/210200_full.json')
      .then(response => {
        echarts.registerMap('dalian', response.data);
        setGeoJsonLoaded(true);
      })
      .catch(err => console.error("Failed to load map data", err));

    // Dynamic data simulation
    const timer = setInterval(() => {
       setTrendData(prev => {
          const newData = [...prev.slice(1), Math.floor(Math.random() * 500 + 1000)];
          return newData;
       });
       // Simulate realtime energy growth
       setStats(prev => ({ ...prev, todayEnergy: prev.todayEnergy + Math.random() * 0.5 }));
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  // ECharts Option for Charging Trend
  const trendOption = {
    backgroundColor: 'transparent',
    animationDuration: 1000,
    animationEasing: 'cubicOut',
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(11, 17, 32, 0.9)',
      borderColor: '#333',
      textStyle: { color: '#fff' },
      axisPointer: {
         lineStyle: { color: '#05f2c7', type: 'dashed' }
      }
    },
    grid: { top: 30, right: 20, bottom: 20, left: 50, containLabel: true },
    xAxis: {
      type: 'category',
      data: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
      axisLabel: { color: '#9ca3af' },
      axisTick: { show: false }
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
      axisLabel: { color: '#9ca3af' }
    },
    series: [{
      name: 'Charging Power (kW)',
      data: trendData,
      type: 'line',
      smooth: true,
      showSymbol: false,
      lineStyle: {
        width: 3,
        color: '#05f2c7',
        shadowColor: 'rgba(5, 242, 199, 0.5)',
        shadowBlur: 10
      },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
             { offset: 0, color: 'rgba(5, 242, 199, 0.3)' }, 
             { offset: 1, color: 'rgba(5, 242, 199, 0)' }
          ]
        }
      }
    }]
  };

  // Generate Grid Lines Data with Hierarchical Pipeline Style
  const getGridLines = () => {
    const lines: any[] = [];
    
    // Helper to find closest booster
    const findClosest = (pos: number[], targets: any[]) => {
      let min = Infinity;
      let closest = targets[0];
      targets.forEach(t => {
        const d = Math.pow(t.pos[0] - pos[0], 2) + Math.pow(t.pos[1] - pos[1], 2);
        if (d < min) { min = d; closest = t; }
      });
      return closest;
    };

    // 1. Hongyanhe -> North Substation
    if (activeGrid === 'all' || activeGrid === 'hongyanhe') {
      const sub = substations[0]; // North Substation
      lines.push({
        coords: [powerPlants.hongyanhe.pos, sub.pos],
        lineStyle: { color: '#ffeb3b', width: 4, opacity: 0.8 } 
      });

      // Substation -> Boosters (Logic: connect to nearby boosters)
      boosters.forEach(booster => {
        // Simple logic: connect North Sub to Ganjingzi and Lvshun
        if (booster.name.includes('Ganjingzi') || booster.name.includes('Lvshun')) {
           lines.push({
              coords: [sub.pos, booster.pos],
              lineStyle: { color: '#ffca28', width: 3, opacity: 0.6 }
           });
        }
      });
    }

    // 2. Zhuanghe -> East Substation
    if (activeGrid === 'all' || activeGrid === 'zhuanghe') {
      const sub = substations[1]; // East Substation
      lines.push({
        coords: [powerPlants.zhuanghe.pos, sub.pos],
        lineStyle: { color: '#05f2c7', width: 4, opacity: 0.8 }
      });

      // Substation -> Boosters
      boosters.forEach(booster => {
         // Connect East Sub to Jinzhou and Zhongshan
         if (booster.name.includes('Jinzhou') || booster.name.includes('Zhongshan')) {
            lines.push({
               coords: [sub.pos, booster.pos],
               lineStyle: { color: '#00bfa5', width: 3, opacity: 0.6 }
            });
         }
      });
    }

    // 3. Boosters -> Charging Stations
    stations.forEach(station => {
      // Find closest booster
      const closestBooster = findClosest([station.value[0], station.value[1]], boosters);
      
      // Filter by active grid logic (simplified)
      let show = false;
      if (activeGrid === 'all') show = true;
      else if (activeGrid === 'hongyanhe' && (closestBooster.name.includes('Ganjingzi') || closestBooster.name.includes('Lvshun'))) show = true;
      else if (activeGrid === 'zhuanghe' && (closestBooster.name.includes('Jinzhou') || closestBooster.name.includes('Zhongshan'))) show = true;

      if (show) {
        lines.push({
          coords: [closestBooster.pos, [station.value[0], station.value[1]]],
          lineStyle: { 
            color: activeGrid === 'hongyanhe' ? '#ffeb3b' : '#05f2c7', 
            width: 1, 
            type: 'solid', 
            opacity: 0.4 
          }
        });
      }
    });

    return lines;
  };

  // ECharts Option for Map
  const mapOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(11, 17, 32, 0.9)',
      borderColor: '#333',
      textStyle: { color: '#fff' }
    },
    geo: {
      map: 'dalian',
      roam: true,
      zoom: 1.2,
      layoutCenter: ['50%', '50%'],
      layoutSize: '150%',
      label: { show: false },
      itemStyle: {
        areaColor: '#0b1120', // Deep dark blue for road-style contrast
        borderColor: '#233044', // Dark border
        borderWidth: 1.5,
        shadowColor: 'rgba(0, 0, 0, 0.5)',
        shadowBlur: 20
      },
      emphasis: {
        itemStyle: {
          areaColor: '#161e2e',
          borderColor: '#fff'
        },
        label: { show: false }
      }
    },
    series: [
      // Charging Stations (End Nodes)
      {
        name: 'Charging Stations',
        type: 'scatter', // Static dots for road style
        coordinateSystem: 'geo',
        data: stations,
        symbolSize: 6,
        itemStyle: {
          color: '#fff',
          shadowBlur: 5,
          shadowColor: '#fff'
        }
      },
      // Substations (Middle Nodes)
      {
        name: 'Substations',
        type: 'effectScatter',
        coordinateSystem: 'geo',
        data: substations.map(s => ({ name: s.name, value: [...s.pos, 50] })),
        symbol: 'diamond', // Technical symbol
        symbolSize: 12,
        itemStyle: { color: '#e91e63' }, // Pink for substations
        label: { show: true, position: 'top', color: '#e91e63', fontSize: 10, formatter: '{b}' },
        rippleEffect: { scale: 3, brushType: 'stroke' }
      },
      // Booster Stations (Distribution Nodes)
      {
        name: 'Booster Stations',
        type: 'effectScatter',
        coordinateSystem: 'geo',
        data: boosters.map(b => ({ name: b.name, value: [...b.pos, 30] })),
        symbol: 'rect', // Technical symbol
        symbolSize: 8,
        itemStyle: { color: '#2196f3' }, // Blue for boosters
        label: { show: true, position: 'bottom', color: '#2196f3', fontSize: 9, formatter: '{b}' },
        rippleEffect: { scale: 2, brushType: 'stroke' }
      },
      // Power Plants (Source)
      {
        type: 'effectScatter',
        coordinateSystem: 'geo',
        data: [
          { name: powerPlants.hongyanhe.name, value: [...powerPlants.hongyanhe.pos, 200], itemStyle: { color: '#ffeb3b' } },
          { name: powerPlants.zhuanghe.name, value: [...powerPlants.zhuanghe.pos, 200], itemStyle: { color: '#05f2c7' } }
        ],
        symbolSize: 20,
        rippleEffect: { brushType: 'fill', scale: 4 },
        label: { show: true, position: 'right', formatter: '{b}', color: '#fff', fontWeight: 'bold' }
      },
      // Pipelines (Lines)
      {
        type: 'lines',
        zlevel: 1,
        effect: {
          show: true,
          period: 4, // Faster flow
          trailLength: 0.3, // Shorter trails for digital look
          color: '#fff',
          symbol: 'arrow',
          symbolSize: 5
        },
        lineStyle: {
          curveness: 0, // Straight lines for "pipeline" feel
        },
        data: getGridLines()
      }
    ]
  };

  // Status Distribution Chart (Ring)
  const statusOption = {
    backgroundColor: 'transparent',
    tooltip: { trigger: 'item' },
    legend: { bottom: '0%', textStyle: { color: '#9ca3af' }, icon: 'circle' },
    series: [
      {
        name: 'Status',
        type: 'pie',
        radius: ['60%', '75%'], // Thinner ring
        center: ['50%', '45%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 0,
          borderColor: '#0b1120',
          borderWidth: 4
        },
        label: { show: false },
        emphasis: {
          label: {
            show: true,
            fontSize: 20,
            fontWeight: '300', // Light font weight for elegance
            color: '#fff'
          }
        },
        data: [
          { value: 1048, name: 'Available', itemStyle: { color: '#fff' } }, // Minimalist White
          { value: 300, name: 'Charging', itemStyle: { color: '#05f2c7' } }, // Brand Cyan
          { value: 50, name: 'Offline', itemStyle: { color: '#333' } } // Dark Grey
        ]
      }
    ]
  };

  return (
    <div style={{ position: 'relative', minHeight: '100%', overflow: 'hidden' }}>
      {/* Full Screen Particle Background */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}>
         <ParticleBackground />
      </div>

      {/* Grid Control Buttons */}
      <div style={{ position: 'fixed', left: 40, top: '50%', transform: 'translateY(-50%)', zIndex: 10, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div 
          onClick={() => setActiveGrid('all')}
          style={{ 
            cursor: 'pointer',
            padding: '12px 24px', 
            background: activeGrid === 'all' ? 'rgba(5, 242, 199, 0.2)' : 'rgba(11, 17, 32, 0.8)', 
            border: `1px solid ${activeGrid === 'all' ? '#05f2c7' : 'rgba(255,255,255,0.1)'}`,
            borderRadius: '4px',
            color: '#fff',
            backdropFilter: 'blur(10px)',
            transition: 'all 0.3s'
          }}
        >
          {t('dashboard.all')}
        </div>
        <div 
          onClick={() => setActiveGrid('hongyanhe')}
          style={{ 
            cursor: 'pointer',
            padding: '12px 24px', 
            background: activeGrid === 'hongyanhe' ? 'rgba(255, 235, 59, 0.2)' : 'rgba(11, 17, 32, 0.8)', 
            border: `1px solid ${activeGrid === 'hongyanhe' ? '#ffeb3b' : 'rgba(255,255,255,0.1)'}`,
            borderRadius: '4px',
            color: activeGrid === 'hongyanhe' ? '#ffeb3b' : '#fff',
            backdropFilter: 'blur(10px)',
            transition: 'all 0.3s'
          }}
        >
          {t('dashboard.hongyanhe')}
        </div>
        <div 
          onClick={() => setActiveGrid('zhuanghe')}
          style={{ 
            cursor: 'pointer',
            padding: '12px 24px', 
            background: activeGrid === 'zhuanghe' ? 'rgba(5, 242, 199, 0.2)' : 'rgba(11, 17, 32, 0.8)', 
            border: `1px solid ${activeGrid === 'zhuanghe' ? '#05f2c7' : 'rgba(255,255,255,0.1)'}`,
            borderRadius: '4px',
            color: activeGrid === 'zhuanghe' ? '#05f2c7' : '#fff',
            backdropFilter: 'blur(10px)',
            transition: 'all 0.3s'
          }}
        >
          {t('dashboard.zhuanghe')}
        </div>
      </div>

      {/* Content Container */}
      <div style={{ position: 'relative', zIndex: 1, paddingBottom: 24 }}>
        
        {/* Hero Section */}
        <div style={{ 
          height: '40vh', 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center', 
          alignItems: 'center',
          textAlign: 'center',
          marginBottom: 40
        }}>
           <Title level={1} style={{ 
             color: '#fff', 
             fontSize: '4rem', 
             fontWeight: 300, 
             margin: 0, 
             letterSpacing: '4px',
             textShadow: '0 0 30px rgba(255,255,255,0.2)'
           }}>
             Energy Network
           </Title>
           <Text style={{ 
             color: 'rgba(255,255,255,0.7)', 
             fontSize: '1.2rem', 
             letterSpacing: '2px', 
             marginTop: 16,
             fontWeight: 300
           }}>
             GO ANYWHERE, CHARGE EVERYWHERE
           </Text>
        </div>

        {/* Floating Stats Cards */}
        <Row gutter={[24, 24]} justify="center" style={{ marginBottom: 48 }}>
          <Col xs={24} sm={6}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3.5rem', fontWeight: 600, color: '#fff' }}>{stats.totalPiles}</div>
              <div style={{ color: '#05f2c7', fontSize: '1rem', letterSpacing: '1px', textTransform: 'uppercase' }}>{t('dashboard.activePiles')}</div>
            </div>
          </Col>
          <Col xs={24} sm={1} style={{ display: 'flex', justifyContent: 'center' }}>
             <div style={{ width: 1, height: '100%', background: 'rgba(255,255,255,0.2)' }} />
          </Col>
          <Col xs={24} sm={6}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3.5rem', fontWeight: 600, color: '#fff' }}>
                {stats.todayEnergy.toFixed(0)}<span style={{ fontSize: '1.5rem', fontWeight: 300 }}>k</span>
              </div>
              <div style={{ color: '#05f2c7', fontSize: '1rem', letterSpacing: '1px', textTransform: 'uppercase' }}>{t('dashboard.totalEnergy')}</div>
            </div>
          </Col>
          <Col xs={24} sm={1} style={{ display: 'flex', justifyContent: 'center' }}>
             <div style={{ width: 1, height: '100%', background: 'rgba(255,255,255,0.2)' }} />
          </Col>
          <Col xs={24} sm={6}>
             <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3.5rem', fontWeight: 600, color: '#fff' }}>{stats.totalStations}</div>
              <div style={{ color: '#05f2c7', fontSize: '1rem', letterSpacing: '1px', textTransform: 'uppercase' }}>{t('dashboard.totalStations')}</div>
            </div>
          </Col>
        </Row>

        {/* Data Visualization Section - Glassmorphism */}
        <div style={{ padding: '0 48px' }}>
          <Row gutter={[32, 32]} style={{ alignItems: 'stretch' }}>
            <Col xs={24} lg={14} style={{ display: 'flex' }}>
               <Card 
                 title={<span style={{ color: '#fff', letterSpacing: '1px' }}>{t('dashboard.stationMap')}</span>} 
                 variant="borderless" 
                 style={{ 
                   width: '100%', 
                   flex: 1, 
                   background: 'rgba(11, 17, 32, 0.6)', 
                   backdropFilter: 'blur(20px)',
                   border: '1px solid rgba(255,255,255,0.05)',
                   borderRadius: 0
                 }}
                 styles={{
                    header: { borderBottom: '1px solid rgba(255,255,255,0.05)' },
                    body: { flex: 1, padding: 0 }
                 }}
               >
                  {geoJsonLoaded ? (
                     <ReactECharts option={mapOption} style={{ height: '500px', width: '100%' }} />
                  ) : (
                     <div style={{ height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#666' }}>
                       Loading Map Data...
                     </div>
                  )}
               </Card>
            </Col>
            <Col xs={24} lg={10} style={{ display: 'flex', flexDirection: 'column' }}>
               <Row gutter={[0, 32]} style={{ height: '100%' }}>
                 <Col span={24} style={{ flex: 1, display: 'flex' }}>
                    <Card 
                      title={<span style={{ color: '#fff', letterSpacing: '1px' }}>{t('dashboard.chargingTrend')}</span>} 
                      variant="borderless" 
                      style={{ 
                         width: '100%', 
                         background: 'rgba(11, 17, 32, 0.6)', 
                         backdropFilter: 'blur(20px)',
                         border: '1px solid rgba(255,255,255,0.05)',
                         borderRadius: 0
                      }} 
                      styles={{
                         header: { borderBottom: '1px solid rgba(255,255,255,0.05)' },
                         body: { flex: 1, padding: '20px' }
                      }}
                    >
                        <ReactECharts option={trendOption} style={{ height: '100%', minHeight: '200px' }} />
                    </Card>
                 </Col>
                 <Col span={24} style={{ flex: 1, display: 'flex' }}>
                    <Card 
                       title={<span style={{ color: '#fff', letterSpacing: '1px' }}>STATUS OVERVIEW</span>} 
                       variant="borderless" 
                       style={{ 
                          width: '100%', 
                          background: 'rgba(11, 17, 32, 0.6)', 
                          backdropFilter: 'blur(20px)',
                          border: '1px solid rgba(255,255,255,0.05)',
                          borderRadius: 0
                       }} 
                       styles={{
                          header: { borderBottom: '1px solid rgba(255,255,255,0.05)' },
                          body: { flex: 1, padding: '20px' }
                       }}
                    >
                        <ReactECharts option={statusOption} style={{ height: '100%', minHeight: '200px' }} />
                    </Card>
                 </Col>
               </Row>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
