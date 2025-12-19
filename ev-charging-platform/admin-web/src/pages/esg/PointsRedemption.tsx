import React from 'react';
import { Card, Typography, List, Button, Row, Col } from 'antd';
import { GiftOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;

const PointsRedemption: React.FC = () => {
  const { t } = useTranslation();
  const data = [
    { title: t('esg.items.voucher'), points: 500 },
    { title: t('esg.items.coffee'), points: 100 },
    { title: t('esg.items.carwash'), points: 800 },
  ];

  return (
    <div>
      <Title level={2} style={{ color: '#fff' }}>{t('esg.pointsTitle')}</Title>
      <Row gutter={[16, 16]}>
        {data.map((item, index) => (
          <Col span={6} key={index}>
            <Card title={item.title} style={{ background: '#141414', borderColor: '#333' }}>
              <p style={{ color: '#fff' }}>{t('esg.required')}: <span style={{ color: '#faad14' }}>{item.points} {t('esg.points')}</span></p>
              <Button type="primary" icon={<GiftOutlined />}>{t('esg.redeem')}</Button>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default PointsRedemption;
