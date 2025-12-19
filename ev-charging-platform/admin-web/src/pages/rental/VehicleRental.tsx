import React from 'react';
import { Typography, Card, Empty, Button } from 'antd';
import { CarOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;

const VehicleRental: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div>
      <Title level={2} style={{ color: '#fff' }}>{t('menu.rental')}</Title>
      <Card style={{ background: '#141414', borderColor: '#333', minHeight: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Empty
          image={<CarOutlined style={{ fontSize: 60, color: '#05f2c7' }} />}
          description={<span style={{ color: '#fff' }}>{t('rental.comingSoon')}</span>}
        >
          <Button type="primary">{t('rental.notifyMe')}</Button>
        </Empty>
      </Card>
    </div>
  );
};

export default VehicleRental;
