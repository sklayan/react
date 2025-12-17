import { AudioOutlined } from '@ant-design/icons';
import { Input, Space, Button } from 'antd';
import React from 'react';

const { Search } = Input;

const onSearch = (value) => console.log(value);

// 统一按钮尺寸
const buttonStyle = {
  width: '120px',
  height: '40px',
};

const App = () => (
  <Space direction="horizontal">
    <Search
      placeholder="请输入关键词"
      allowClear
      enterButton={
        <Button type="primary" style={buttonStyle}>
          查询题目
        </Button>
      }
      size="large"
      onSearch={onSearch}
    />

    <Button type="primary" style={buttonStyle} onClick={() => alert('自定义按钮点击')}>
      添加题目
    </Button>
  </Space>
);

export default App;
