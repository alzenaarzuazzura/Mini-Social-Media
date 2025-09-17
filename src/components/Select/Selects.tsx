import React from 'react';
import { DeleteOutlined, DownOutlined, EditOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Button, Dropdown, Space } from 'antd';

interface SelectsProps {
  type: 'post' | 'comment';
  id: number;
  onDelete: (id: number) => void;
  onEditClick: (id: number) => void;
}

const Selects: React.FC<SelectsProps> = ({ type, id, onDelete, onEditClick }) => {
  const handleMenuClick: MenuProps['onClick'] = async (e) => {
    if (e.key === '1') {
      const endpoint = type === 'post'
        ? `https://jsonplaceholder.typicode.com/posts/${id}`
        : `https://jsonplaceholder.typicode.com/comments/${id}`;

      await fetch(endpoint, {
        method: 'DELETE',
      });

      onDelete(id);
    } else if (e.key === '2') {
      onEditClick(id);
    }
  };

  const items: MenuProps['items'] = [
    {
      label: 'Delete',
      key: '1',
      icon: <DeleteOutlined />,
    },
    {
      label: 'Edit',
      key: '2',
      icon: <EditOutlined />,
    },
  ];

  return (
    <Dropdown menu={{ items, onClick: handleMenuClick }}>
      <Button size="small" type="text">
        <Space>
          <DownOutlined />
        </Space>
      </Button>
    </Dropdown>
  );
};

export default Selects;

