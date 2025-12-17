import { Input, Space, Button, Modal } from 'antd';
import { useState } from 'react';
import AddNew from './AddUser';

const { Search } = Input;

const buttonStyle = {
    width: '120px',
    height: '40px',
};

const App = () => {
    const [open, setOpen] = useState(false);

    const showModal = () => setOpen(true);
    const handleOk = () => setOpen(false);
    const handleCancel = () => setOpen(false);

    const onSearch = (value) => console.log(value);

    return (
        <div style={{ marginBottom: 16 }}>
            <Space direction="horizontal" style={{ gap: 12 }}>
                <Search
                    placeholder="请输入用户名"
                    allowClear
                    enterButton={<Button type="primary" style={buttonStyle}>查询用户</Button>}
                    size="large"
                    onSearch={onSearch}
                />

                <Button
                    type="primary"
                    onClick={showModal}
                    style={{ ...buttonStyle, background: '#FFD700', borderColor: '#FFD700', color: '#000' }}
                >
                    添加用户
                </Button>
            </Space>

            <Modal title="添加用户" open={open} onOk={handleOk} onCancel={handleCancel}>
                <AddNew />
            </Modal>
        </div>
    );
};

export default App;
