import React from 'react';
import { Card, Typography, Form, Input, Button, Select, Space } from 'antd';
import { SwapOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;
const { Option } = Select;

const BlockchainExchange: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div>
      <Title level={2} style={{ color: '#fff' }}>{t('blockchain.exchangeTitle')}</Title>
      <Card style={{ maxWidth: 600, margin: '0 auto', background: '#141414', borderColor: '#333' }}>
        <Form layout="vertical">
          <Form.Item label={<span style={{ color: '#fff' }}>{t('blockchain.from')}</span>}>
            <Space.Compact style={{ width: '100%' }}>
              <Select defaultValue="USDT" style={{ width: '30%' }}>
                <Option value="USDT">USDT</Option>
                <Option value="ETH">ETH</Option>
              </Select>
              <Input style={{ width: '70%' }} placeholder="Amount" />
            </Space.Compact>
          </Form.Item>
          <div style={{ textAlign: 'center', margin: '20px 0' }}>
            <SwapOutlined style={{ fontSize: '24px', color: '#1890ff' }} rotate={90} />
          </div>
          <Form.Item label={<span style={{ color: '#fff' }}>{t('blockchain.to')}</span>}>
             <Space.Compact style={{ width: '100%' }}>
              <Select defaultValue="EnergyCoin" style={{ width: '30%' }}>
                <Option value="EnergyCoin">EnergyCoin</Option>
              </Select>
              <Input style={{ width: '70%' }} placeholder="Estimated Amount" disabled />
            </Space.Compact>
          </Form.Item>
          <Button type="primary" block size="large">{t('blockchain.exchangeBtn')}</Button>
        </Form>
      </Card>
    </div>
  );
};

export default BlockchainExchange;
