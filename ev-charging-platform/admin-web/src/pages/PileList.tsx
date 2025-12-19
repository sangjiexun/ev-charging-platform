import React, { useEffect, useState } from 'react';
import { Table, Tag, Card } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { getPiles } from '../services/pileService';
import type { Pile } from '../services/pileService';
import { useTranslation } from 'react-i18next';

const PileList: React.FC = () => {
  const [data, setData] = useState<Pile[]>([]);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    getPiles()
      .then((res) => {
        setData(res);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const columns: ColumnsType<Pile> = [
    {
      title: t('pileList.id'),
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: t('pileList.name'),
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: t('pileList.type'),
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: t('pileList.status'),
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        let color = 'default';
        if (status === 'Available') color = 'success';
        if (status === 'Charging') color = 'processing';
        if (status === 'Offline') color = 'error';
        return <Tag color={color}>{t(`pileList.statusMap.${status}`, status)}</Tag>;
      },
    },
    {
      title: t('pileList.coords'),
      key: 'coords',
      render: (_, record) => `${record.latitude}, ${record.longitude}`,
    },
  ];

  return (
    <div style={{ padding: '24px' }}>
      <Card title={t('pileList.title')} bordered={false} styles={{ header: { borderBottom: '1px solid #f0f0f0' } }}>
        <Table 
            columns={columns} 
            dataSource={data} 
            rowKey="id" 
            loading={loading} 
            pagination={false}
        />
      </Card>
    </div>
  );
};

export default PileList;
