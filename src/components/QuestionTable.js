import { Space, Table } from 'antd';
import { useState } from 'react';
const columns = [
    {
        title: '序号',
        dataIndex: 'id',
        key: 'id',
    },
    {
        title: '题目',
        dataIndex: 'question',
        key: 'question',
        render: (text) => <a>{text}</a>,
    },
    {
        title: '选项',
        dataIndex: 'options',
        key: 'options',
        render: (options) => options.join(', ')
    },
    {
        title: '答案',
        dataIndex: 'answer',
        key: 'answer',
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
    {
        key: '1',
        id: '1',
        question: 'React 中用于描述 UI 的语法是？',
        options: ['A. JSX', 'B. HTML', 'C. Template'],
        answer: 'A'
    },
    {
        key: '2',
        id: '2',
        question: '在 React 中，props 的主要作用是？',
        options: ['A. 组件之间传递数据', 'B. 修改组件状态', 'C. 操作 DOM'],
        answer: 'A'
    },
    {
        key: '3',
        id: '3',
        question: 'React Hooks 主要解决了什么问题？',
        options: ['A. 类组件状态复用困难', 'B. 样式管理问题', 'C. 路由配置复杂'],
        answer: 'A'
    },
    {
        key: '4',
        id: '4',
        question: 'useEffect Hook 默认在什么时候执行？',
        options: ['A. 组件渲染后', 'B. 组件渲染前', 'C. 仅在卸载时'],
        answer: 'A'
    },
    {
        key: '5',
        id: '5',
        question: 'React 中 key 属性的主要作用是？',
        options: ['A. 提高列表渲染效率', 'B. 控制组件样式', 'C. 绑定事件'],
        answer: 'A'
    },
    {
        key: '6',
        id: '6',
        question: '下列关于虚拟 DOM 的描述，正确的是',
        options: [
            'A. 虚拟 DOM 是真实 DOM 的轻量级副本',
            'B. 虚拟 DOM 会直接操作浏览器页面',
            'C. 虚拟 DOM 比真实 DOM 更消耗性能',
            'D. 虚拟 DOM 只能用于 React'
        ],
        answer: 'A'
    },
    {
        key: '7',
        id: '7',
        question: '在操作系统中，CPU 调度的主要目标是',
        options: [
            'A. 提高 CPU 利用率',
            'B. 增加内存容量',
            'C. 减少磁盘访问',
            'D. 扩大进程数量'
        ],
        answer: 'A'
    },
    {
        key: '8',
        id: '8',
        question: '当进程因等待 I/O 操作而暂停时，其状态应为',
        options: [
            'A. 等待态',
            'B. 就绪态',
            'C. 运行态',
            'D. 终止态'
        ],
        answer: 'A'
    }
];


const onChange = (pagination, filters, sorter, extra) => {
    console.log('params', pagination, filters, sorter, extra);
};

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
            rowKey="key"
        />
    );
}
export default App;