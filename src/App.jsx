import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import './App.css'
import Sidebar from './components/Sidebar.jsx'
import Navbar from './components/Navbar.jsx'
import TaskTable from './components/TaskTable.jsx'
import TaskDetailsModal from './components/TaskDetailsModal.jsx'
import StatCard from './components/StatCard.jsx'
import Login from './pages/Login.jsx'
import Profile from './pages/Profile.jsx'
import { initialTasks } from './data/dummyTasks.js'
import { employee } from './data/dummyEmployee.js'
import { ClipboardList, Clock3, CircleCheck, CircleX } from 'lucide-react'

const TASKS_KEY = 'inspetto_tasks'
const SESSION_KEY = 'inspetto_session'

function readTasks() {
  const savedTasks = localStorage.getItem(TASKS_KEY)
  if (!savedTasks) return initialTasks

  try {
    const parsedTasks = JSON.parse(savedTasks)
    if (Array.isArray(parsedTasks)) return parsedTasks
  } catch (error) {
    console.error('Unable to read saved Inspetto tasks.', error)
  }

  return initialTasks
}

function ProtectedRoute({ authenticated, children }) {
  return authenticated ? children : <Navigate to="/login" replace />
}

function DashboardHome({ tasks, onTaskAction, onViewTask }) {
  const pending = tasks.filter((task) => task.status === 'Assigned').length
  const completed = tasks.filter((task) => task.status === 'Completed').length
  const rejected = tasks.filter((task) => task.status === 'Rejected').length

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">EMPLOYEE WORKSPACE</p>
          <h1>Dashboard</h1>
          <p className="page-description">Here’s an overview of your inspection activity.</p>
        </div>
      </div>
      <section className="stats-grid" aria-label="Task statistics">
        <StatCard label="Total Assigned Tasks" value={tasks.length} icon={ClipboardList} tone="blue" />
        <StatCard label="Pending Tasks" value={pending} icon={Clock3} tone="orange" />
        <StatCard label="Completed Tasks" value={completed} icon={CircleCheck} tone="green" />
        <StatCard label="Rejected Tasks" value={rejected} icon={CircleX} tone="red" />
      </section>
      <section className="content-card">
        <div className="section-heading">
          <div>
            <h2>My Tasks</h2>
            <p>Review and manage your assigned inspections.</p>
          </div>
          <span className="results-count">{tasks.length} tasks</span>
        </div>
        <TaskTable tasks={tasks} onTaskAction={onTaskAction} onViewTask={onViewTask} />
      </section>
    </>
  )
}

function TaskListPage({ title, description, tasks, onTaskAction, onViewTask }) {
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">INSPECTION WORKSPACE</p>
          <h1>{title}</h1>
          <p className="page-description">{description}</p>
        </div>
      </div>
      <section className="content-card">
        <div className="section-heading">
          <div>
            <h2>{title}</h2>
            <p>Search, filter, and review inspection assignments.</p>
          </div>
          <span className="results-count">{tasks.length} tasks</span>
        </div>
        <TaskTable tasks={tasks} onTaskAction={onTaskAction} onViewTask={onViewTask} />
      </section>
    </>
  )
}

function Workspace({
  onLogout,
  tasks,
  onTaskAction,
  onToast,
  onViewTask,
  activeTask,
  onCloseTask,
}) {
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const acceptedTasks = tasks.filter((task) => ['Accepted', 'In Progress'].includes(task.status))
  const completedTasks = tasks.filter((task) => task.status === 'Completed')

  const handleLogout = () => {
    onLogout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="app-shell">
      <Sidebar
        onLogout={handleLogout}
        open={sidebarOpen}
        onNavigate={() => setSidebarOpen(false)}
      />
      {sidebarOpen && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}
      <div className="workspace">
        <Navbar
          employee={employee}
          onMenuClick={() => setSidebarOpen(true)}
          onToast={onToast}
        />
        <main className="main-content">
          <Routes>
            <Route
              path="/dashboard"
              element={<DashboardHome tasks={tasks} onTaskAction={onTaskAction} onViewTask={onViewTask} />}
            />
            <Route
              path="/tasks"
              element={
                <TaskListPage
                  title="My Tasks"
                  description="All inspections currently assigned to you."
                  tasks={tasks}
                  onTaskAction={onTaskAction}
                  onViewTask={onViewTask}
                />
              }
            />
            <Route
              path="/accepted"
              element={
                <TaskListPage
                  title="Accepted Tasks"
                  description="Inspections you have accepted or started."
                  tasks={acceptedTasks}
                  onTaskAction={onTaskAction}
                  onViewTask={onViewTask}
                />
              }
            />
            <Route
              path="/completed"
              element={
                <TaskListPage
                  title="Completed Inspections"
                  description="Your submitted and completed inspection work."
                  tasks={completedTasks}
                  onTaskAction={onTaskAction}
                  onViewTask={onViewTask}
                />
              }
            />
            <Route path="/profile" element={<Profile employee={employee} />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
          <footer className="app-footer">INSPETTO <span>•</span> Field Inspection Management System</footer>
        </main>
      </div>
      {activeTask && <TaskDetailsModal task={activeTask} onClose={onCloseTask} />}
    </div>
  )
}

function AppContent() {
  const [authenticated, setAuthenticated] = useState(() => localStorage.getItem(SESSION_KEY) === 'true')
  const [tasks, setTasks] = useState(readTasks)
  const [activeTask, setActiveTask] = useState(null)
  const [toast, setToast] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(''), 3500)
    return () => window.clearTimeout(timer)
  }, [toast])

  const showToast = (message) => setToast(message)

  const handleLogin = () => {
    localStorage.setItem(SESSION_KEY, 'true')
    setAuthenticated(true)
    navigate('/dashboard', { replace: true })
  }

  const handleLogout = () => {
    localStorage.removeItem(SESSION_KEY)
    setAuthenticated(false)
    showToast('You have been securely logged out.')
  }

  const handleTaskAction = (taskId, action) => {
    const updates = {
      accept: { status: 'Accepted', message: 'Task accepted and added to your worklist.' },
      start: { status: 'In Progress', message: 'Inspection started. Good luck in the field!' },
      complete: { status: 'Completed', message: 'Inspection marked as completed.' },
    }
    const update = updates[action]
    if (!update) return

    setTasks((currentTasks) => currentTasks.map((task) => (
      task.id === taskId ? { ...task, status: update.status } : task
    )))
    showToast(update.message)
  }

  return (
    <>
      <Routes>
        <Route
          path="/login"
          element={authenticated ? <Navigate to="/dashboard" replace /> : <Login onLogin={handleLogin} onToast={showToast} />}
        />
        <Route
          path="/*"
          element={
            <ProtectedRoute authenticated={authenticated}>
              <Workspace
                onLogout={handleLogout}
                tasks={tasks}
                onTaskAction={handleTaskAction}
                onToast={showToast}
                onViewTask={setActiveTask}
                activeTask={activeTask}
                onCloseTask={() => setActiveTask(null)}
              />
            </ProtectedRoute>
          }
        />
      </Routes>
      {toast && <div className="toast-message" role="status">{toast}</div>}
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App
