import { useState, useRef, useEffect } from 'react'
import { Layout, Menu, Input, Button, List, Card, Tag, Space, Progress, Spin, Empty, message } from 'antd'
import { SendOutlined, RobotOutlined, FolderOutlined, ToolOutlined, HistoryOutlined, SettingOutlined } from '@ant-design/icons'
import axios from 'axios'
import './App.css'

const { Header, Sider, Content } = Layout

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  tools?: any[]
  task_id?: string
}

interface Task {
  id: string
  description: string
  status: string
  progress: number
  created_at: string
}

interface Tool {
  name: string
  category: string
  display_name: string
  description: string
  keywords: string[]
}

const API_BASE = 'http://localhost:8000'

function App() {
  const [collapsed, setCollapsed] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [tasks, setTasks] = useState<Task[]>([])
  const [tools, setTools] = useState<{ [key: string]: Tool[] }>({})
  const [activeMenu, setActiveMenu] = useState('chat')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    loadTasks()
    loadTools()
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const loadTasks = async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/tasks`)
      setTasks(res.data)
    } catch (err) {
      console.error('Failed to load tasks:', err)
    }
  }

  const loadTools = async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/tools`)
      const grouped = res.data.reduce((acc: { [key: string]: Tool[] }, tool: Tool) => {
        const cat = tool.category
        if (!acc[cat]) acc[cat] = []
        acc[cat].push(tool)
        return acc
      }, {})
      setTools(grouped)
    } catch (err) {
      console.error('Failed to load tools:', err)
    }
  }

  const sendMessage = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const res = await axios.post(`${API_BASE}/api/agent/chat`, {
        message: input,
        context: {}
      })

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: res.data.reply,
        tools: res.data.recommended_tools,
        task_id: res.data.task_id
      }

      setMessages(prev => [...prev, assistantMessage])

      // 加载最新任务
      loadTasks()
    } catch (err) {
      message.error('请求失败，请检查后端服务是否运行')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const getCategoryName = (cat: string) => {
    const names: { [key: string]: string } = {
      pipeline: '分布式流水线',
      vision: '视觉预处理',
      quality: '质量审计',
      video: '视频处理',
      audio: '音频处理',
      alignment: '对齐评估',
      annotation: '标注工具'
    }
    return names[cat] || cat
  }

  const getCategoryColor = (cat: string) => {
    const colors: { [key: string]: string } = {
      pipeline: 'blue',
      vision: 'green',
      quality: 'red',
      video: 'purple',
      audio: 'orange',
      alignment: 'cyan',
      annotation: 'magenta'
    }
    return colors[cat] || 'default'
  }

  const menuItems = [
    { key: 'chat', icon: <RobotOutlined />, label: '智能对话' },
    { key: 'tasks', icon: <HistoryOutlined />, label: '任务管理' },
    { key: 'tools', icon: <ToolOutlined />, label: '工具库' },
  ]

  const renderChat = () => (
    <div className="chat-container">
      <div className="messages">
        {messages.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="开始与AutoData智能助手对话"
          />
        ) : (
          messages.map(msg => (
            <div key={msg.id} className={`message ${msg.role}`}>
              <div className="message-avatar">
                {msg.role === 'user' ? '👤' : '🤖'}
              </div>
              <div className="message-content">
                <div className="message-text">{msg.content}</div>
                {msg.tools && msg.tools.length > 0 && (
                  <div className="message-tools">
                    <div className="tools-title">推荐工具:</div>
                    <div className="tools-list">
                      {msg.tools.map((tool, idx) => (
                        <Tag key={idx} color={getCategoryColor(tool.category)}>
                          {tool.display_name}
                        </Tag>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
        {loading && (
          <div className="message assistant">
            <div className="message-avatar">🤖</div>
            <div className="message-content">
              <Spin tip="思考中..." />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="chat-input">
        <Input.Search
          placeholder="描述您需要的数据处理任务..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onSearch={sendMessage}
          enterButton={<SendOutlined />}
          loading={loading}
          size="large"
        />
      </div>
    </div>
  )

  const renderTasks = () => (
    <div className="tasks-container">
      <List
        dataSource={tasks}
        renderItem={task => (
          <Card size="small" className="task-card">
            <div className="task-header">
              <span className="task-desc">{task.description}</span>
              <Tag color={task.status === 'completed' ? 'success' : task.status === 'running' ? 'processing' : 'default'}>
                {task.status}
              </Tag>
            </div>
            {task.status === 'running' && (
              <Progress percent={Math.round(task.progress * 100)} size="small" />
            )}
            <div className="task-time">
              {new Date(task.created_at).toLocaleString()}
            </div>
          </Card>
        )}
      />
      {tasks.length === 0 && <Empty description="暂无任务" />}
    </div>
  )

  const renderTools = () => (
    <div className="tools-container">
      {Object.entries(tools).map(([category, categoryTools]) => (
        <div key={category} className="tool-category">
          <h3>
            <Tag color={getCategoryColor(category)}>{getCategoryName(category)}</Tag>
          </h3>
          <List
            grid={{ gutter: 16, xs: 1, sm: 2, md: 2, lg: 3 }}
            dataSource={categoryTools}
            renderItem={tool => (
              <List.Item>
                <Card
                  title={tool.display_name}
                  size="small"
                  hoverable
                  onClick={() => setInput(`使用 ${tool.display_name} 处理数据`)}
                >
                  <p>{tool.description.slice(0, 80)}...</p>
                  <Space wrap>
                    {tool.keywords.slice(0, 3).map(kw => (
                      <Tag key={kw}>{kw}</Tag>
                    ))}
                  </Space>
                </Card>
              </List.Item>
            )}
          />
        </div>
      ))}
    </div>
  )

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider trigger={null} collapsible collapsed={collapsed}>
        <div className="logo">AutoData</div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[activeMenu]}
          onClick={({ key }) => setActiveMenu(key)}
          items={menuItems}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: '0 16px', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ margin: 0 }}>{activeMenu === 'chat' ? '智能对话' : activeMenu === 'tasks' ? '任务管理' : '工具库'}</h2>
          <Space>
            <Button icon={<FolderOutlined />} onClick={() => message.info('文件管理功能开发中')}>文件</Button>
            <Button icon={<SettingOutlined />} onClick={() => message.info('设置功能开发中')}>设置</Button>
          </Space>
        </Header>
        <Content style={{ margin: '16px', overflow: 'auto' }}>
          {activeMenu === 'chat' && renderChat()}
          {activeMenu === 'tasks' && renderTasks()}
          {activeMenu === 'tools' && renderTools()}
        </Content>
      </Layout>
    </Layout>
  )
}

export default App
