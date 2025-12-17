import { Space, Table } from 'antd';
import { useState } from 'react';
const columns = [
    {
        title: '序号',
        dataIndex: 'id',
        key: 'id',
    },
    {
        title: '用户名',
        dataIndex: 'name',
        key: 'name',
        render: (text) => <a>{text}</a>,
    },
    {
        title: '日期',
        dataIndex: 'date',
        key: 'date',
    },
    {
        title: '操作',
        key: 'action',
        render: (_, record) => (
            <Space size="middle">
                <a>编辑</a>
                <a>删除</a>
            </Space>
        ),
    },
];
const data = [
    { key: '1',  id: '1',  name: 'ryx',   date: '2024-3-18' },
    { key: '2',  id: '2',  name: 'Jim Green',    date: '2025-7-02' },
    { key: '3',  id: '3',  name: 'Joe Black',    date: '2024-11-25' },
    { key: '4',  id: '4',  name: 'Alice White',  date: '2025-1-09' },
    { key: '5',  id: '5',  name: 'Bob Smith',    date: '2024-6-14' },
    { key: '6',  id: '6',  name: 'Ha Ji',      date: '2025-9-11' },
    { key: '7',  id: '7',  name: 'Lily Evans',   date: '2024-2-27' },
    { key: '8',  id: '8',  name: 'Tom Wilson',   date: '2025-4-30' },
    { key: '9',  id: '9',  name: 'Jack Miller',  date: '2024-8-06' },
    { key: '10', id: '10', name: 'Lucy King',    date: '2025-12-03' },
    { key: '11', id: '11', name: 'David Lee',    date: '2024-5-19' },
    { key: '12', id: '12', name: 'Emma Stone',   date: '2025-6-21' },
    { key: '13', id: '13', name: 'Chris Walker', date: '2024-9-12' },
    { key: '14', id: '14', name: 'Anna Scott',   date: '2025-3-07' },
    { key: '15', id: '15', name: 'Mike Johnson', date: '2024-12-28' },
    { key: '16', id: '16', name: 'Nancy Drew',   date: '2025-8-15' },
    { key: '17', id: '17', name: 'Peter Parker', date: '2024-4-03' },
    { key: '18', id: '18', name: 'Bruce Wayne',  date: '2025-10-19' },
    { key: '19', id: '19', name: 'Clark Kent',   date: '2024-7-22' },
    { key: '20', id: '20', name: 'Diana Prince', date: '2025-2-11' }
];


const App = () => {
    const [currentPage, setCurrentPage] = useState(1);
    
    const handleTableChange = (pagination) => {
        setCurrentPage(pagination.current);
        console.log('当前页码：', pagination.current);
    };
    return (
        <Table
            columns={columns}
            dataSource={data}
            pagination={{
                current: currentPage,
                pageSize: 5,
                total: data.length,
                showSizeChanger: false,
                position: ['bottomLeft'],
                showQuickJumper: false,
                showTotal: false,
                onChange: () => {},
            }}
            onChange={handleTableChange}
        />
    );
}
export default App;