import { NavLink } from 'react-router-dom'
import {
  Activity,
  ClipboardCheck,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  UserRound,
} from 'lucide-react'

const navigation = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'My Tasks', to: '/tasks', icon: ClipboardList },
  { label: 'Accepted Tasks', to: '/accepted', icon: ClipboardCheck },
  { label: 'Completed Inspections', to: '/completed', icon: Activity },
  { label: 'My Profile', to: '/profile', icon: UserRound },
]

function Sidebar({ onLogout, open, onNavigate }) {
  return (
    <aside className={`sidebar${open ? ' sidebar-open' : ''}`}>
      <NavLink to="/dashboard" className="brand-lockup" onClick={onNavigate}>
        <span className="brand-mark"><ClipboardCheck size={23} strokeWidth={2.2} /></span>
        <span className="brand-copy">
          <strong>INSPETTO</strong>
          <small>FIELD OPERATIONS</small>
        </span>
      </NavLink>
      <div className="sidebar-divider" />
      <p className="sidebar-label">WORKSPACE</p>
      <nav className="side-nav" aria-label="Main navigation">
        {navigation.map(({ label, to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            onClick={onNavigate}
          >
            <Icon size={18} strokeWidth={1.9} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-spacer" />
      <div className="sidebar-note">
        <span className="note-icon"><ClipboardList size={16} /></span>
        <div><strong>On the ground</strong><small>Making every visit count.</small></div>
      </div>
      <button type="button" className="nav-link logout-link" onClick={onLogout}>
        <LogOut size={18} />
        <span>Logout</span>
      </button>
      <div className="sidebar-version">INSPETTO <span>v1.0</span></div>
    </aside>
  )
}

export default Sidebar
