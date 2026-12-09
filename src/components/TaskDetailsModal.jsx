import { useEffect } from 'react'
import { CalendarDays, MapPin, X } from 'lucide-react'

function TaskDetailsModal({ task, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className="task-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-heading">
          <div><p className="eyebrow">INSPECTION DETAILS</p><h2 id="modal-title">{task.title}</h2></div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close task details"><X size={20} /></button>
        </div>
        <p className="modal-task-id">{task.id}</p>
        <div className="modal-meta">
          <div><MapPin size={17} /><span><small>Assigned location</small><strong>{task.location}</strong></span></div>
          <div><CalendarDays size={17} /><span><small>Due date</small><strong>{new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${task.dueDate}T00:00:00`))}</strong></span></div>
        </div>
        <div className="modal-detail-row"><span>Department</span><strong>{task.department}</strong></div>
        <div className="modal-detail-row"><span>Priority</span><strong className={`priority-${task.priority.toLowerCase()}`}>{task.priority}</strong></div>
        <div className="modal-description"><strong>Inspection brief</strong><p>{task.description}</p></div>
        <div className="modal-footer"><span className="status-badge">{task.status}</span><button type="button" className="button button-secondary" onClick={onClose}>Close details</button></div>
      </section>
    </div>
  )
}

export default TaskDetailsModal
