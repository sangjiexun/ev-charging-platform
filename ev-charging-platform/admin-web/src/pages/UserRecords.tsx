import React, { useEffect, useState } from 'react';
import { Table, Tag, Card, Avatar, Space, Button, Modal, Typography, Divider, Row, Col } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { UserOutlined, CarOutlined, DollarOutlined, ThunderboltOutlined, EyeOutlined } from '@ant-design/icons';
import { getUserRecords } from '../services/recordService';
import type { UserRecord } from '../services/recordService';
import CarBatteryView from '../components/CarBatteryView';

const { Title, Text } = Typography;

const UserRecords: React.FC = () => {
  const [data, setData] = useState<UserRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRecord, setSelectedRecord] = useState<UserRecord | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    getUserRecords()
      .then((res) => setData(res))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const showDetail = (record: UserRecord) => {
    setSelectedRecord(record);
    setModalVisible(true);
  };

  const columns: ColumnsType<UserRecord> = [
    {
      title: 'User',
      key: 'user',
      render: (_, record) => (
        <Space>
          <Avatar icon={<UserOutlined />} src={record.userAvatar} style={{ backgroundColor: '#05f2c7' }} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <Text strong style={{ color: '#fff' }}>{record.userName}</Text>
            <Text type="secondary" style={{ fontSize: '12px' }}>{record.userId}</Text>
          </div>
        </Space>
      ),
    },
    {
      title: 'Vehicle Info',
      key: 'car',
      render: (_, record) => (
        <Space orientation="vertical" size={0}>
          <Text style={{ color: '#fff' }}>
            <CarOutlined style={{ marginRight: 8, color: '#05f2c7' }} />
            {record.car.brand} {record.car.model}
          </Text>
          <Tag color="blue">{record.car.plateNumber}</Tag>
        </Space>
      ),
    },
    {
      title: 'Charging Session',
      key: 'session',
      render: (_, record) => (
        <Space orientation="vertical" size={0}>
          <Text style={{ color: '#05f2c7' }}>
            <ThunderboltOutlined style={{ marginRight: 8 }} />
            {record.energyConsumed} kWh
          </Text>
          <Text type="secondary" style={{ fontSize: '12px' }}>{record.duration} mins</Text>
        </Space>
      ),
    },
    {
      title: 'Station',
      dataIndex: 'stationName',
      key: 'station',
      render: (text) => <Text style={{ color: '#aaa' }}>{text}</Text>,
    },
    {
      title: 'Payment',
      key: 'payment',
      render: (_, record) => (
        <Space orientation="vertical" size={0}>
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>
            <DollarOutlined style={{ marginRight: 8, color: '#faad14' }} />
            ¥{record.payment.amount}
          </Text>
          <Space size={4}>
            <Tag color={record.payment.method === 'Balance' ? 'purple' : 'green'}>{record.payment.method}</Tag>
            {record.payment.topUpAmount && record.payment.topUpAmount > 0 && (
              <Tag color="gold">Top-up: ¥{record.payment.topUpAmount}</Tag>
            )}
          </Space>
        </Space>
      ),
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Button 
          type="primary" 
          ghost 
          icon={<EyeOutlined />} 
          onClick={() => showDetail(record)}
          style={{ borderColor: '#05f2c7', color: '#05f2c7' }}
        >
          Details
        </Button>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ marginBottom: 24 }}>
         <Title level={2} style={{ color: '#fff', margin: 0 }}>用户充电记录</Title>
         <div style={{ color: 'rgba(255,255,255,0.45)' }}>User Charging Sessions & Payment History</div>
      </div>

      <Card variant="borderless" style={{ background: '#141414' }}>
        <Table 
          columns={columns} 
          dataSource={data} 
          rowKey="id" 
          loading={loading}
          pagination={{ pageSize: 8 }}
        />
      </Card>

      <Modal
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <CarOutlined style={{ fontSize: '24px', color: '#05f2c7' }} />
            <span style={{ fontSize: '18px' }}>Vehicle Battery Health Inspection</span>
          </div>
        }
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width="90%"
        style={{ top: 20, maxWidth: '1200px' }}
        styles={{ body: { padding: '0', background: '#0a0a0a', overflow: 'hidden', borderRadius: '0 0 8px 8px' } }}
      >
        {selectedRecord && (
          <div style={{ display: 'flex', flexDirection: 'column', height: '80vh' }}>
            <div style={{ flex: 1, minHeight: 0 }}>
              <CarBatteryView car={selectedRecord.car} battery={selectedRecord.battery} />
            </div>
            
            <div style={{ padding: '24px', background: '#141414', borderTop: '1px solid #333' }}>
              <Divider orientation="left" style={{ borderColor: '#333', color: '#fff', marginTop: 0 }}>Transaction Details</Divider>
              
              <Row gutter={24}>
                <Col xs={24} md={8}>
                  <Card size="small" title="Payment Info" variant="borderless" style={{ background: '#1f1f1f' }}>
                    <p><Text type="secondary">Method:</Text> <Text style={{ float: 'right', color: '#fff' }}>{selectedRecord.payment.method}</Text></p>
                    <p><Text type="secondary">Transaction ID:</Text> <Text style={{ float: 'right', color: '#fff' }}>{selectedRecord.payment.transactionId}</Text></p>
                    <p><Text type="secondary">Status:</Text> <Text style={{ float: 'right', color: '#52c41a' }}>{selectedRecord.payment.status}</Text></p>
                  </Card>
                </Col>
                <Col xs={24} md={8}>
                  <Card size="small" title="Balance Info" variant="borderless" style={{ background: '#1f1f1f' }}>
                    <p><Text type="secondary">Total Amount:</Text> <Text style={{ float: 'right', color: '#faad14', fontSize: '16px' }}>¥{selectedRecord.payment.amount}</Text></p>
                    {selectedRecord.payment.balanceAfter && (
                      <p><Text type="secondary">Remaining Balance:</Text> <Text style={{ float: 'right', color: '#fff' }}>¥{selectedRecord.payment.balanceAfter.toFixed(2)}</Text></p>
                    )}
                  </Card>
                </Col>
                <Col xs={24} md={8}>
                  <Card size="small" title="Session Info" variant="borderless" style={{ background: '#1f1f1f' }}>
                    <p><Text type="secondary">Start:</Text> <Text style={{ float: 'right', color: '#aaa', fontSize: '12px' }}>{new Date(selectedRecord.startTime).toLocaleString()}</Text></p>
                    <p><Text type="secondary">End:</Text> <Text style={{ float: 'right', color: '#aaa', fontSize: '12px' }}>{new Date(selectedRecord.endTime).toLocaleString()}</Text></p>
                  </Card>
                </Col>
              </Row>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default UserRecords;
