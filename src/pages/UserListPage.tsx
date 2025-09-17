import React, { useState } from 'react';
import LayoutComponents from '../components/Layout/LayoutComponents';
import UserTable from '../components/UserTable/UserTable';
import FindUser from '../components/Search/FindUser';

const UserListPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <LayoutComponents>
      <FindUser onSearch={(value) => setSearchTerm(value)} />
      <UserTable searchTerm={searchTerm} />
    </LayoutComponents>
  );
};

export default UserListPage;
