import { useMemo, useState } from 'react'
import { Eye, Search } from 'lucide-react'

const statusClass = {
  Assigned: 'status-assigned',
  Accepted: 'status-accepted',
  'In Progress': 'status-progress',
  Completed: 'status-completed',
  Rejected: 'status-rejected',
}

function formatDate(value) {
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(`${value}T00:00:00`))
}

function TaskActions({ task, onTaskAction }) {
  if (task.status === 'Assigned') {
    return <button type="button" className="button button-primary button-small" onClick={() => onTaskAction(task.id, 'accept')}>Accept Task</button>
  }
  if (task.status === 'Accepted') {
    return <button type="button" className="button button-primary button-small" onClick={() => onTaskAction(task.id, 'start')}>Start Inspection</button>
  }
  if (task.status === 'In Progress') {
    return <button type="button" className="button button-success button-small" onClick={() => onTaskAction(task.id, 'complete')}>Mark as Completed</button>
  }
  return <span className="action-complete">{task.status === 'Rejected' ? 'No action' : 'Inspection complete'}</span>
}

function TaskTable({ tasks, onTaskAction, onViewTask }) {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All statuses')
  const filteredTasks = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()
    return tasks.filter((task) => {
      const matchesStatus = status === 'All statuses' || task.status === status
      const matchesSearch = !normalizedSearch || [
        task.id,
        task.title,
        task.department,
        task.location,
      ].some((value) => value.toLowerCase().includes(normalizedSearch))
      return matchesStatus && matchesSearch
    })
  }, [tasks, search, status])

  return (
    <>
      <div className="table-toolbar">
        <label className="search-field">
          <Search size={17} />
          <input
            type="search"
            placeholder="Search tasks, departments, locations..."
            aria-label="Search tasks"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <label className="filter-field">
          <span className="sr-only">Filter by status</span>
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option>All statuses</option>
            <option>Assigned</option>
            <option>Accepted</option>
            <option>In Progress</option>
            <option>Completed</option>
            <option>Rejected</option>
          </select>
        </label>
      </div>
      <div className="table-scroll">
        <table className="task-table">
          <thead>
            <tr>
              <th>Task</th>
              <th>Department</th>
              <th>Assigned Location</th>
              <th>Assigned Date</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredTasks.map((task) => (
              <tr key={task.id}>
                <td className="task-cell">
                  <strong>{task.title}</strong>
                  <span>{task.id}</span>
                </td>
                <td>{task.department}</td>
                <td>{task.location}</td>
                <td className="date-cell">{formatDate(task.assignedDate)}</td>
                <td className="date-cell">{formatDate(task.dueDate)}</td>
                <td><span className={`status-badge ${statusClass[task.status]}`}>{task.status}</span></td>
                <td>
                  <div className="table-actions">
                    <button type="button" className="view-button" onClick={() => onViewTask(task)} aria-label={`View details for ${task.title}`}>
                      <Eye size={16} /> <span>View</span>
                    </button>
                    <TaskActions task={task} onTaskAction={onTaskAction} />
                  </div>
                </td>
              </tr>
            ))}
            {filteredTasks.length === 0 && (
              <tr><td className="empty-table" colSpan="7">No inspections match your search. Try another keyword or status.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="table-footer">Showing <strong>{filteredTasks.length}</strong> of <strong>{tasks.length}</strong> inspections</div>
    </>
  )
}

export default TaskTable
