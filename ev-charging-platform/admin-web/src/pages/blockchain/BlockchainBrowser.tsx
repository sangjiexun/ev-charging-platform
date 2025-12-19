import React from 'react';
import { Card, Typography, Table, Tag } from 'antd';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;

const BlockchainBrowser: React.FC = () => {
  const { t } = useTranslation();
  const columns = [
    { title: t('blockchain.blockHeight'), dataIndex: 'height', key: 'height', render: (text: string) => <a style={{ color: '#1890ff' }}>{text}</a> },
    { title: t('blockchain.hash'), dataIndex: 'hash', key: 'hash', ellipsis: true },
    { title: t('blockchain.time'), dataIndex: 'time', key: 'time' },
    { title: t('blockchain.txs'), dataIndex: 'txs', key: 'txs' },
    { title: t('blockchain.status'), dataIndex: 'status', key: 'status', render: () => <Tag color="success">{t('blockchain.confirmed')}</Tag> },
  ];

  const data = [
    { key: '1', height: '12,345,678', hash: '0x3a...4b2c', time: '5 secs ago', txs: 15 },
    { key: '2', height: '12,345,677', hash: '0x8f...1d9e', time: '12 secs ago', txs: 8 },
    { key: '3', height: '12,345,676', hash: '0x2c...9a1b', time: '20 secs ago', txs: 22 },
  ];

  return (
    <div>
      <Title level={2} style={{ color: '#fff' }}>{t('blockchain.browserTitle')}</Title>
      <Card style={{ background: '#141414', borderColor: '#333' }}>
        <Table columns={columns} dataSource={data} pagination={false} />
      </Card>
    </div>
  );
};

export default BlockchainBrowser;
