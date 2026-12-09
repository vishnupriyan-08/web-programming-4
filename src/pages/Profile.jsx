import { Mail, MapPin, Phone, UserRound } from 'lucide-react'

function Profile({ employee }) {
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">ACCOUNT</p>
          <h1>My Profile</h1>
          <p className="page-description">Your employee information and field assignment details.</p>
        </div>
      </div>
      <section className="profile-card content-card">
        <div className="profile-banner">
          <div className="profile-avatar-large"><UserRound size={31} /></div>
          <div><h2>{employee.name}</h2><p>{employee.designation}</p></div>
          <span className="employee-status"><i /> Active employee</span>
        </div>
        <div className="profile-details-grid">
          <ProfileDetail label="Employee ID" value={employee.id} />
          <ProfileDetail label="Department" value={employee.department} />
          <ProfileDetail label="Designation" value={employee.designation} />
          <ProfileDetail label="Phone Number" value={employee.phone} icon={Phone} />
          <ProfileDetail label="Email Address" value={employee.email} icon={Mail} />
          <ProfileDetail label="District" value={employee.district} icon={MapPin} />
        </div>
      </section>
    </>
  )
}

function ProfileDetail({ label, value, icon: Icon }) {
  return (
    <div className="profile-detail">
      <span>{Icon && <Icon size={15} />}{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

export default Profile
