import { Table } from "antd";
import { useEffect, useState } from "react";
import { EyeOutlined } from "@ant-design/icons";
import axios from "axios";
import { useNavigate } from "react-router-dom";

type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: {
    city: string;
  };
};

const UserTable = ({ searchTerm }: { searchTerm: string }) => {
  const [data, setData] = useState<User[]>([]);
  const [filtered, setFiltered] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users/")
      .then((res) => {
        setData(res.data);
        setFiltered(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);


  useEffect(() => {
    const filteredData = data.filter((user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFiltered(filteredData);
  }, [searchTerm, data]);

  const columns = [
  { title: "Name", dataIndex: "name", key: "name" },
  { title: "Email", dataIndex: "email", key: "email" },
  { title: "Address", dataIndex: ["address", "city"], key: "city" },
  { title: "Telephone", dataIndex: "phone", key: "phone" },
  {
    title: "Action",
    key: "action",
    render: (_: any, record: User) => (
      <div style={{ display: 'flex', gap: '1rem' }}>
        <EyeOutlined
          style={{ color: '#1890ff', cursor: 'pointer' }}
          onClick={() => navigate(`/users/${record.id}`)}
        />
      </div>
    ),
  },
];

  return (
    <Table
      dataSource={filtered}
      columns={columns}
      rowKey="id"
      loading={loading}
      pagination={{ pageSize: 5 }}
    />
  );
};

export default UserTable;
