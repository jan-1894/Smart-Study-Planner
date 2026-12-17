
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const [user, setUser] = useState(null)
  const [sessions, setSessions] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    const token = localStorage.getItem('token')

    if (!token || !savedUser) {
      navigate('/login')
      return
    }

    setUser(JSON.parse(savedUser))

    const fetchSessions = async () => {
      try {
        const response = await fetch('https://smart-study-planner-nawu.onrender.com/', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        if (response.status === 401) {
          localStorage.removeItem('token')
          localStorage.removeItem('user')
          navigate('/login')
          return
        }

        const data = await response.json()

        if (response.ok) {
          setSessions(data)
        }
      } catch (error) {
        console.log('Unable to load sessions')
      }
    }

    fetchSessions()
  }, [navigate])

  const today = new Date().toLocaleDateString('en-CA')

  const todaySessions = sessions.filter(
    (session) =>
      new Date(session.studyDate).toLocaleDateString('en-CA') === today
  )

  const completed = sessions.filter(
    (session) => session.status === 'Completed'
  )

  const pending = sessions.filter(
    (session) => session.status === 'Pending'
  )

  const studyMinutes = completed.reduce(
    (total, session) => total + Number(session.duration),
    0
  )

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <div>
          <h1>Welcome, {user?.name || 'Student'}!</h1>
          <p>Plan your studies. Track your progress. Achieve your goals.</p>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          ↪ Logout
        </button>
      </div>

      <div className="dashboard-cards">

        <div className="dashboard-card">
          <h3>Today's Sessions</h3>
          <h2>{todaySessions.length}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Completed</h3>
          <h2>{completed.length}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Pending</h3>
          <h2>{pending.length}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Study Minutes</h3>
          <h2>{studyMinutes}</h2>
        </div>

      </div>

      <div className="dashboard-actions">
        <button
          className="add-session-btn"
          onClick={() => navigate('/sessions')}
        >
          + Add Study Session
        </button>
      </div>

    </div>
  )
}

export default Dashboard
