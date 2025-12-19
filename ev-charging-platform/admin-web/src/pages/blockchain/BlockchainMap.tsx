import React from 'react';
import { Typography } from 'antd';
import ReactECharts from 'echarts-for-react';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;

const BlockchainMap: React.FC = () => {
  const { t } = useTranslation();
  const option = {
    backgroundColor: 'transparent',
    geo: {
      map: 'world',
      roam: true,
      itemStyle: {
        areaColor: '#323c48',
        borderColor: '#111'
      }
    },
    series: [
      {
        name: 'Nodes',
        type: 'scatter',
        coordinateSystem: 'geo',
        data: [
          { name: 'Node A', value: [-73.935242, 40.730610] }, // NYC
          { name: 'Node B', value: [116.407396, 39.904200] }, // Beijing
          { name: 'Node C', value: [139.691706, 35.689487] }, // Tokyo
          { name: 'Node D', value: [-0.127758, 51.507351] },  // London
        ],
        symbolSize: 12,
        itemStyle: {
          color: '#05f2c7'
        }
      }
    ]
  };

  return (
    <div>
      <Title level={2} style={{ color: '#fff' }}>{t('blockchain.mapTitle')}</Title>
      <div style={{ height: '600px', background: '#141414', borderRadius: '8px', padding: '20px' }}>
         <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
      </div>
    </div>
  );
};

export default BlockchainMap;
