import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bell, ChevronDown, Menu, UserRound } from 'lucide-react'

const currentDate = new Intl.DateTimeFormat('en-IN', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
}).format(new Date())

function Navbar({ employee, onMenuClick, onToast }) {
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  const handleNotifications = () => {
    const nextOpen = !notificationsOpen
    setNotificationsOpen(nextOpen)
    if (nextOpen) onToast('You are all caught up on your notifications.')
  }

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button type="button" className="icon-button mobile-menu-button" onClick={onMenuClick} aria-label="Open navigation">
          <Menu size={21} />
        </button>
        <div className="welcome-copy">
          <p>Welcome, Employee</p>
          <span>Good to see you, {employee.name.split(' ')[0]}.</span>
        </div>
      </div>
      <div className="topbar-right">
        <span className="current-date">{currentDate}</span>
        <div className="notification-wrap">
          <button
            type="button"
            className={`icon-button notification-button${notificationsOpen ? ' selected' : ''}`}
            onClick={handleNotifications}
            aria-label="Notifications"
            aria-expanded={notificationsOpen}
          >
            <Bell size={19} />
            <span className="notification-dot" />
          </button>
          {notificationsOpen && (
            <div className="notification-popover">
              <strong>Notifications</strong>
              <p>You are up to date. New task assignments will appear here.</p>
              <button type="button" onClick={() => setNotificationsOpen(false)}>Dismiss</button>
            </div>
          )}
        </div>
        <Link to="/profile" className="profile-chip">
          <span className="avatar"><UserRound size={17} /></span>
          <span className="profile-chip-copy"><strong>{employee.name}</strong><small>{employee.designation}</small></span>
          <ChevronDown size={15} className="profile-chevron" />
        </Link>
      </div>
    </header>
  )
}

export default Navbar
