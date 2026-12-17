
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Sessions() {
  const [subject, setSubject] = useState('')
  const [topic, setTopic] = useState('')
  const [studyDate, setStudyDate] = useState('')
  const [duration, setDuration] = useState('')
  const [reminderTime, setReminderTime] = useState('')
  const [sessions, setSessions] = useState([])
  const [message, setMessage] = useState('')
  const [editingId, setEditingId] = useState(null)

  const navigate = useNavigate()
  const token = localStorage.getItem('token')
  const API_URL = 'https://smart-study-planner-nawu.onrender.com/api/sessions'

  useEffect(() => {
    if (!token) {
      navigate('/login')
      return
    }
    fetchSessions()
  }, [])

  const fetchSessions = async () => {
    try {
      const response = await fetch(API_URL, {
        headers: { Authorization: `Bearer ${token}` }
      })

      const data = await response.json()

      if (response.ok) {
        setSessions(data)
      } else {
        setMessage(data.message || 'Unable to load sessions.')
      }
    } catch (error) {
      setMessage('Unable to load sessions.')
    }
  }

  const resetForm = () => {
    setSubject('')
    setTopic('')
    setStudyDate('')
    setDuration('')
    setReminderTime('')
    setEditingId(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const sessionData = {
      subject,
      topic,
      studyDate,
      duration: Number(duration),
      reminderTime
    }

    try {
      const response = await fetch(
        editingId ? `${API_URL}/${editingId}` : API_URL,
        {
          method: editingId ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(sessionData)
        }
      )

      const data = await response.json()

      if (response.ok) {
        alert(editingId ? 'Session updated successfully!' : 'Session added successfully!')
        resetForm()
        fetchSessions()
      } else {
        setMessage(data.message || 'Unable to save session.')
      }
    } catch (error) {
      setMessage('Unable to connect to server.')
    }
  }

  const handleEdit = (session) => {
    setEditingId(session._id)
    setSubject(session.subject)
    setTopic(session.topic)
    setStudyDate(session.studyDate.slice(0, 10))
    setDuration(session.duration)
    setReminderTime(session.reminderTime)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleComplete = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: 'Completed' })
      })

      if (response.ok) {
        fetchSessions()
      } else {
        alert('Unable to update session.')
      }
    } catch (error) {
      alert('Server connection failed.')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this session?')) return

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      })

      if (response.ok) {
        alert('Session deleted successfully!')
        fetchSessions()
      } else {
        alert('Unable to delete session.')
      }
    } catch (error) {
      alert('Server connection failed.')
    }
  }

  const getReminderStatus = (session) => {
    if (session.status === 'Completed') return 'Completed'

    const reminderDate = new Date(
      `${session.studyDate.slice(0, 10)}T${session.reminderTime}`
    )

    const now = new Date()

    if (reminderDate > now) return 'Upcoming'

    const sameMinute =
      reminderDate.getFullYear() === now.getFullYear() &&
      reminderDate.getMonth() === now.getMonth() &&
      reminderDate.getDate() === now.getDate() &&
      reminderDate.getHours() === now.getHours() &&
      reminderDate.getMinutes() === now.getMinutes()

    return sameMinute ? 'Due Now' : 'Overdue'
  }

  return (
    <div className="dashboard sessions-page">

      <div className="sessions-heading">
        <div>
          <h1>My Study Sessions</h1>
          <p>Plan, track and manage your learning activities.</p>
        </div>

        <div className="session-count">
          {sessions.length} Sessions
        </div>
      </div>

      <div className="dashboard-card session-form-card">
        <h2>{editingId ? 'Edit Study Session' : 'Add New Session'}</h2>

        <form onSubmit={handleSubmit}>
          <label>Subject</label>
          <input
            type="text"
            placeholder="Enter subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />

          <label>Topic</label>
          <input
            type="text"
            placeholder="Enter topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
          />

          <label>Study Date</label>
          <input
            type="date"
            value={studyDate}
            onChange={(e) => setStudyDate(e.target.value)}
            required
          />

          <label>Duration (Minutes)</label>
          <input
            type="number"
            min="1"
            placeholder="Enter duration"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            required
          />

          <label>Reminder Time</label>
          <input
            type="time"
            value={reminderTime}
            onChange={(e) => setReminderTime(e.target.value)}
            required
          />

          <button type="submit" className="save-session-btn">
            {editingId ? 'Update Session' : '+ Save Session'}
          </button>

          {editingId && (
            <button
              type="button"
              className="cancel-session-btn"
              onClick={resetForm}
            >
              Cancel Edit
            </button>
          )}
        </form>
      </div>

      {message && <p className="session-message">{message}</p>}

      <div className="session-list-heading">
        <h2>Your Study Sessions</h2>
        <span>{sessions.length} total</span>
      </div>

      {sessions.length === 0 ? (
        <div className="empty-sessions">
          <h3>No study sessions yet</h3>
          <p>Add your first study session to get started!</p>
        </div>
      ) : (
        <div className="session-list">
          {sessions.map((session) => {
            const reminderStatus = getReminderStatus(session)

            return (
              <div className="study-session-card" key={session._id}>

                <div className="study-session-top">
                  <div>
                    <h2>{session.subject}</h2>
                    <p className="session-topic">{session.topic}</p>
                  </div>

                  <span className={`status-badge ${
                    session.status === 'Completed' ? 'completed' : 'pending'
                  }`}>
                    {session.status}
                  </span>
                </div>

                <div className="session-details">
                  <div className="session-detail">
                    <span>📅 Date</span>
                    <strong>{session.studyDate.slice(0, 10)}</strong>
                  </div>

                  <div className="session-detail">
                    <span>⏱ Duration</span>
                    <strong>{session.duration} minutes</strong>
                  </div>

                  <div className="session-detail">
                    <span>🔔 Reminder</span>
                    <strong>{session.reminderTime}</strong>
                  </div>
                </div>

                <div className="reminder-row">
                  <span>Reminder Status</span>
                  <span className={`reminder-badge ${
                    reminderStatus.toLowerCase().replace(' ', '-')
                  }`}>
                    {reminderStatus}
                  </span>
                </div>

                <div className="session-actions">
                  <button
                    className="edit-session-btn"
                    onClick={() => handleEdit(session)}
                  >
                    ✎ Edit
                  </button>

                  {session.status === 'Pending' && (
                    <button
                      className="complete-session-btn"
                      onClick={() => handleComplete(session._id)}
                    >
                      ✓ Mark as Completed
                    </button>
                  )}

                  <button
                    className="delete-session-btn"
                    onClick={() => handleDelete(session._id)}
                  >
                    🗑 Delete
                  </button>
                </div>

              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Sessions
