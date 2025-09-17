import React from 'react';
import { Input, Space } from 'antd';

const { Search } = Input;

type Props = {
  onSearch: (value: string) => void;
};

const FindUser: React.FC<Props> = ({ onSearch }) => (
  <div style={{ position: 'absolute', top: 20, right: 20, zIndex: 1000 }}>
    <Space direction="vertical">
      <Search placeholder="Search User" onSearch={onSearch} enterButton />
    </Space>
  </div>
);

export default FindUser;
