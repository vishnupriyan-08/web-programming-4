import { useState } from 'react'
import { ClipboardCheck, Eye, EyeOff, LockKeyhole, UserRound, ShieldCheck, ArrowRight } from 'lucide-react'

function Login({ onLogin, onToast }) {
  const [employeeId, setEmployeeId] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!employeeId.trim() || !password) {
      setError('Please enter both your Employee ID and password.')
      return
    }
    if (employeeId.trim().toUpperCase() !== 'EMP001' || password !== '1234') {
      setError('The Employee ID or password is incorrect. Please try again.')
      return
    }
    localStorage.setItem('inspetto_remember', String(remember))
    setError('')
    onLogin()
  }

  return (
    <main className="login-page">
      <section className="login-story">
        <div className="login-brand">
          <span className="login-brand-mark"><ClipboardCheck size={24} /></span>
          <div><strong>INSPETTO</strong><span>FIELD OPERATIONS</span></div>
        </div>
        <div className="story-content">
          <span className="story-kicker"><span /> PUBLIC SERVICE, ON THE GROUND</span>
          <h1>Better oversight.<br /><em>Stronger communities.</em></h1>
          <p>A single workspace for field teams to coordinate inspections, record progress, and deliver accountable public service.</p>
          <div className="story-metrics">
            <div><strong>One</strong><span>connected workspace</span></div>
            <div><strong>Every</strong><span>visit, accounted for</span></div>
          </div>
        </div>
        <div className="story-footer"><ShieldCheck size={16} /><span>Secure employee access</span><span className="story-footer-divider">•</span><span>Field Inspection Management System</span></div>
        <div className="login-decoration decoration-one" />
        <div className="login-decoration decoration-two" />
      </section>
      <section className="login-panel">
        <div className="login-card">
          <div className="mobile-login-brand"><span className="login-brand-mark"><ClipboardCheck size={22} /></span><strong>INSPETTO</strong></div>
          <div className="form-heading">
            <span className="form-icon"><LockKeyhole size={21} /></span>
            <p className="eyebrow">EMPLOYEE PORTAL</p>
            <h2>Welcome back</h2>
            <p>Sign in to continue to your workspace.</p>
          </div>
          <form onSubmit={handleSubmit} noValidate>
            <label className="input-label" htmlFor="employee-id">Employee ID</label>
            <div className="login-input-wrap">
              <UserRound size={18} />
              <input id="employee-id" autoComplete="username" placeholder="Enter your employee ID" value={employeeId} onChange={(event) => setEmployeeId(event.target.value)} />
            </div>
            <div className="password-label-row">
              <label className="input-label" htmlFor="employee-password">Password</label>
              <button className="text-link" type="button" onClick={() => onToast('For this demo, use Employee ID EMP001 and password 1234.')}>Forgot password?</button>
            </div>
            <div className="login-input-wrap">
              <LockKeyhole size={18} />
              <input id="employee-password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} />
              <button type="button" className="password-toggle" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <label className="remember-row"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} /><span className="custom-checkbox" />Remember me</label>
            {error && <div className="login-error" role="alert">{error}</div>}
            <button type="submit" className="button login-submit">Sign in to your account <ArrowRight size={17} /></button>
          </form>
          <div className="demo-hint"><span className="demo-dot" /><span>DEMO ACCESS</span><code>EMP001</code><span className="demo-separator">/</span><code>1234</code></div>
          <p className="login-legal">Authorized employee access only. Your activity may be monitored.</p>
        </div>
        <div className="login-panel-footer">© 2025 Inspetto <span>•</span> Government Field Operations</div>
      </section>
    </main>
  )
}

export default Login
