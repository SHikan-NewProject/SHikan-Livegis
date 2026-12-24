import { useState } from 'react'
import { Button, Card, Space } from 'antd'

function App() {
  const [msg, setMsg] = useState('还没请求后端')
  const [loading, setLoading] = useState(false)

  const fetchHello = async () => {
    setLoading(true)
    try {
      const res = await fetch('http://127.0.0.1:8000/')
      const data = await res.json()
      setMsg(data.message)
    } catch (err) {
      setMsg('请求失败：检查后端有没有启动')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: 48 }}>
      <Card title="LiveGIS 前端测试" style={{ maxWidth: 560 }}>
        <Space direction="vertical" size="middle">
          <div>后端返回：{msg}</div>
          <Button
            type="primary"
            loading={loading}
            onClick={fetchHello}
          >
            请求 FastAPI
          </Button>
        </Space>
      </Card>
    </div>
  )
}

export default App