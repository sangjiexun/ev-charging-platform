import React from 'react';
import { Card, Typography, Statistic, Row, Col } from 'antd';
import { EnvironmentOutlined, ArrowUpOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;

const CarbonFootprint: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div>
      <Title level={2} style={{ color: '#fff' }}>{t('esg.carbonTitle')}</Title>
      <Row gutter={16}>
        <Col span={8}>
          <Card bordered={false} style={{ background: '#141414' }}>
            <Statistic
              title={t('esg.co2Saved')}
              value={112893}
              precision={2}
              valueStyle={{ color: '#3f8600' }}
              prefix={<ArrowUpOutlined />}
              suffix="kg"
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card bordered={false} style={{ background: '#141414' }}>
            <Statistic
              title={t('esg.treesPlanted')}
              value={93}
              valueStyle={{ color: '#cf1322' }}
              prefix={<EnvironmentOutlined />}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default CarbonFootprint;
