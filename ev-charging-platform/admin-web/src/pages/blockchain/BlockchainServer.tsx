import React from 'react';
import { Card, Typography, Descriptions, Badge } from 'antd';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;

const BlockchainServer: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div>
      <Title level={2} style={{ color: '#fff' }}>{t('blockchain.serverTitle')}</Title>
      <Card title={t('blockchain.nodeStatus')} style={{ background: '#141414', borderColor: '#333', marginBottom: 20 }}>
        <Descriptions bordered column={2}>
          <Descriptions.Item label={t('blockchain.nodeId')}>Node-001</Descriptions.Item>
          <Descriptions.Item label={t('blockchain.status')}><Badge status="processing" text={t('blockchain.running')} /></Descriptions.Item>
          <Descriptions.Item label={t('blockchain.consensus')}>PoS (Proof of Stake)</Descriptions.Item>
          <Descriptions.Item label={t('blockchain.peers')}>24 Connected</Descriptions.Item>
          <Descriptions.Item label={t('blockchain.sync')}>Synced (100%)</Descriptions.Item>
          <Descriptions.Item label={t('blockchain.version')}>v2.4.1-stable</Descriptions.Item>
        </Descriptions>
      </Card>
    </div>
  );
};

export default BlockchainServer;
