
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

  useEffect(() => {
    if (!token) {
      navigate('/login')
      return
    }
    fetchSessions()
  }, [])

  const fetchSessions = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/sessions', {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = await response.json()

      if (response.ok) {
        setSessions(data)
      } else {
        setMessage(data.message)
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
        editingId
          ? `https://smart-study-planner-nawu.onrender.com/api/sessions/${editingId}`
          : 'https://smart-study-planner-nawu.onrender.com/api/sessions',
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
        setMessage(data.message)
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
      const response = await fetch(`https://smart-study-planner-nawu.onrender.com/api/sessions/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: 'Completed' })
      })

      if (response.ok) fetchSessions()
      else alert('Unable to update session.')
    } catch (error) {
      alert('Server connection failed.')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this session?')) return

    try {
      const response = await fetch(`https://smart-study-planner-nawu.onrender.com/api/sessions/${id}`, {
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

  return (
    <div className="dashboard">
      <h1>My Study Sessions</h1>
      <p>Plan and manage your daily study activities.</p>

      <div className="dashboard-card">
        <h2>{editingId ? 'Edit Study Session' : 'Add New Session'}</h2>

        <form onSubmit={handleSubmit}>
          <label>Subject</label>
          <input type="text" value={subject}
            onChange={(e) => setSubject(e.target.value)} required />

          <label>Topic</label>
          <input type="text" value={topic}
            onChange={(e) => setTopic(e.target.value)} required />

          <label>Study Date</label>
          <input type="date" value={studyDate}
            onChange={(e) => setStudyDate(e.target.value)} required />

          <label>Duration (Minutes)</label>
          <input type="number" min="1" value={duration}
            onChange={(e) => setDuration(e.target.value)} required />

          <label>Reminder Time</label>
          <input type="time" value={reminderTime}
            onChange={(e) => setReminderTime(e.target.value)} required />

          <button type="submit">
            {editingId ? 'Update Session' : 'Save Session'}
          </button>

          {editingId && (
            <button type="button" onClick={resetForm}>
              Cancel Edit
            </button>
          )}
        </form>
      </div>

      {message && <p>{message}</p>}

      <h2 style={{ marginTop: '35px', marginBottom: '20px' }}>
        Your Study Sessions ({sessions.length})
      </h2>

      {sessions.length === 0 ? (
        <div className="dashboard-card">No sessions added yet.</div>
      ) : (
        sessions.map((session) => (
          <div className="dashboard-card" key={session._id}
            style={{ marginBottom: '15px' }}>
            <h2>{session.subject}</h2>
            <p>Topic: {session.topic}</p>
            <p>Date: {session.studyDate.slice(0, 10)}</p>
            <p>Duration: {session.duration} minutes</p>
            <p>Reminder: {session.reminderTime}</p>
            <p>
  Status: {session.status}
</p>

<p>
  Reminder Status: {
    session.status === 'Completed'
      ? 'Completed'
      : new Date(
          `${session.studyDate.slice(0, 10)}T${session.reminderTime}`
        ) < new Date()
        ? 'Overdue'
        : new Date(
            `${session.studyDate.slice(0, 10)}T${session.reminderTime}`
          ) <= new Date()
          ? 'Due Now'
          : 'Upcoming'
  }
</p>

            <button onClick={() => handleEdit(session)}>
              Edit
            </button>

            {session.status === 'Pending' && (
              <button onClick={() => handleComplete(session._id)}>
                Mark as Completed
              </button>
            )}

            <button
              onClick={() => handleDelete(session._id)}
              style={{ marginTop: '10px', background: '#dc3545' }}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  )
}

export default Sessions
