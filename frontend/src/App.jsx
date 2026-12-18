
import { useState, useEffect } from 'react'
import './App.css'

function App() {

  // Store dashboard statistics
  const [stats, setStats] = useState({
    total: 0,
    applied: 0,
    interview: 0,
    selected: 0,
    rejected: 0
  })

  // Store all job applications
  const [applications, setApplications] = useState([])

  // Track the currently selected page
  const [currentPage, setCurrentPage] = useState('Dashboard')

  // Store search input
  const [search, setSearch] = useState('')

  // Store selected application status filter
  const [statusFilter, setStatusFilter] = useState('')

  // Store form input values
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    location: '',
    applicationDate: '',
    type: 'Internship',
    status: 'Applied',
    notes: ''
  })

  // Store the ID of the application being edited
  const [editingId, setEditingId] = useState(null)

  // Store form and loading states
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isDeletingId, setIsDeletingId] = useState(null)

  // Store success and error notifications
  const [notice, setNotice] = useState({
    type: '',
    message: ''
  })

  // Fetch dashboard statistics
  const fetchStats = async () => {
    try {
      const response = await fetch(
        'http://localhost:5000/api/applications/stats'
      )

      if (!response.ok) {
        throw new Error('Failed to fetch dashboard statistics')
      }

      const data = await response.json()
      setStats(data)

    } catch (error) {
      console.error('Error fetching statistics:', error)
    }
  }

  // Fetch all applications
  const fetchAllApplications = async () => {
    setIsLoading(true)

    try {
      const response = await fetch(
        'http://localhost:5000/api/applications'
      )

      if (!response.ok) {
        throw new Error('Failed to fetch applications')
      }

      const data = await response.json()
      setApplications(data)

    } catch (error) {
      console.error('Error fetching applications:', error)

      setNotice({
        type: 'error',
        message: 'Unable to load applications. Please try again.'
      })

    } finally {
      setIsLoading(false)
    }
  }

  // Fetch applications based on search and status filter
  const fetchApplications = async () => {
    setIsLoading(true)

    try {
      const queryParams = new URLSearchParams()

      if (search.trim()) {
        queryParams.append('search', search.trim())
      }

      if (statusFilter) {
        queryParams.append('status', statusFilter)
      }

      const response = await fetch(
        `http://localhost:5000/api/applications?${queryParams.toString()}`
      )

      if (!response.ok) {
        throw new Error('Failed to fetch applications')
      }

      const data = await response.json()
      setApplications(data)

      setNotice({
        type: '',
        message: ''
      })

    } catch (error) {
      console.error('Error fetching applications:', error)

      setNotice({
        type: 'error',
        message: 'Unable to search applications. Please try again.'
      })

    } finally {
      setIsLoading(false)
    }
  }

  // Fetch initial dashboard data
  useEffect(() => {
    fetchStats()
    fetchAllApplications()
  }, [])

  // Reset search and filter values
  const resetFilters = () => {
    setSearch('')
    setStatusFilter('')
    setNotice({ type: '', message: '' })
    fetchAllApplications()
  }

  // Open all applications from dashboard
  const openAllApplications = () => {
    setSearch('')
    setStatusFilter('')
    setNotice({ type: '', message: '' })
    setCurrentPage('Applications')
    fetchAllApplications()
  }

  // Handle changes in form input fields
  const handleInputChange = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  // Reset form values
  const resetForm = () => {
    setFormData({
      company: '',
      role: '',
      location: '',
      applicationDate: '',
      type: 'Internship',
      status: 'Applied',
      notes: ''
    })

    setEditingId(null)
    setFormError('')
  }

  // Open a new application form
  const openAddForm = () => {
    resetForm()
    setNotice({ type: '', message: '' })
    setCurrentPage('Add Application')
  }

  // Open the form with existing application details
  const openEditForm = (application) => {
    setFormData({
      company: application.company,
      role: application.role,
      location: application.location,
      applicationDate: application.applicationDate
        ? application.applicationDate.substring(0, 10)
        : '',
      type: application.type,
      status: application.status,
      notes: application.notes || ''
    })

    setEditingId(application._id)
    setFormError('')
    setNotice({ type: '', message: '' })
    setCurrentPage('Add Application')
  }

  // Submit a new or updated job application
  const handleSubmit = async (e) => {
    e.preventDefault()

    setFormError('')
    setIsSubmitting(true)

    try {
      const isEditing = editingId !== null

      const url = isEditing
        ? `http://localhost:5000/api/applications/${editingId}`
        : 'http://localhost:5000/api/applications'

      const response = await fetch(url, {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to save application')
      }

      // Reset form after successful save
      resetForm()

      // Clear search and filter
      setSearch('')
      setStatusFilter('')

      // Refresh applications and dashboard statistics
      await fetchStats()
      await fetchAllApplications()

      // Return to applications page
      setCurrentPage('Applications')

      // Display success notification
      setNotice({
        type: 'success',
        message: isEditing
          ? 'Application updated successfully!'
          : 'Application added successfully!'
      })

    } catch (error) {
      setFormError(error.message)

    } finally {
      setIsSubmitting(false)
    }
  }

  // Delete an application
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this application?'
    )

    if (!confirmDelete) {
      return
    }

    setIsDeletingId(id)
    setNotice({ type: '', message: '' })

    try {
      const response = await fetch(
        `http://localhost:5000/api/applications/${id}`,
        {
          method: 'DELETE'
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete application')
      }

      // Refresh applications and dashboard statistics
      await fetchStats()
      await fetchApplications()

      setNotice({
        type: 'success',
        message: 'Application deleted successfully!'
      })

    } catch (error) {
      setNotice({
        type: 'error',
        message: error.message
      })

    } finally {
      setIsDeletingId(null)
    }
  }

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="logo">JobTrack</div>

        <nav className="nav-menu">

          <button
            className={`nav-link ${currentPage === 'Dashboard' ? 'active' : ''}`}
            onClick={() => {
              setCurrentPage('Dashboard')
              setNotice({ type: '', message: '' })
            }}
          >
            Dashboard
          </button>

          <button
            className={`nav-link ${currentPage === 'Applications' ? 'active' : ''}`}
            onClick={() => {
              setCurrentPage('Applications')
              setNotice({ type: '', message: '' })
              fetchAllApplications()
            }}
          >
            Applications
          </button>

        </nav>

      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Success and Error Notifications */}
        {notice.message && (
          <div className={`notice ${notice.type}`}>
            {notice.message}
          </div>
        )}

        {/* Dashboard Page */}
        {currentPage === 'Dashboard' && (

          <>
            <header className="header">

              <div>
                <h1>Dashboard</h1>
                <p>Track and manage your job applications</p>
              </div>

              <button
                className="primary-button"
                onClick={openAddForm}
              >
                + Add Application
              </button>

            </header>

            {/* Statistics Cards */}
            <section className="stats-container">

              <div className="stat-card">
                <p>Total Applications</p>
                <h2>{stats.total}</h2>
              </div>

              <div className="stat-card">
                <p>Applied</p>
                <h2>{stats.applied}</h2>
              </div>

              <div className="stat-card">
                <p>Interview</p>
                <h2>{stats.interview}</h2>
              </div>

              <div className="stat-card">
                <p>Selected</p>
                <h2>{stats.selected}</h2>
              </div>

              <div className="stat-card">
                <p>Rejected</p>
                <h2>{stats.rejected}</h2>
              </div>

            </section>

            {/* Recent Applications */}
            <section className="applications-section">

              <div className="section-header">

                <h2>Recent Applications</h2>

                <button
                  className="view-all-button"
                  onClick={openAllApplications}
                >
                  View All
                </button>

              </div>

              {isLoading ? (

                <p className="loading-message">Loading applications...</p>

              ) : applications.length === 0 ? (

                <div className="empty-state">
                  <h3>No applications yet</h3>
                  <p>Start tracking your job search by adding your first application.</p>

                  <button
                    className="primary-button"
                    onClick={openAddForm}
                  >
                    + Add Application
                  </button>
                </div>

              ) : (

                <div className="table-container">

                  <table className="applications-table">

                    <thead>
                      <tr>
                        <th>Company</th>
                        <th>Role</th>
                        <th>Location</th>
                        <th>Application Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>

                    <tbody>

                      {applications.slice(0, 5).map((application) => (

                        <tr key={application._id}>

                          <td>{application.company}</td>
                          <td>{application.role}</td>
                          <td>{application.location}</td>

                          <td>
                            {new Date(application.applicationDate).toLocaleDateString(
                              'en-IN',
                              {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric'
                              }
                            )}
                          </td>

                          <td>
                            <span className={`status ${application.status.toLowerCase()}`}>
                              {application.status}
                            </span>
                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

              )}

            </section>
          </>

        )}

        {/* Applications Page */}
        {currentPage === 'Applications' && (

          <section className="applications-section">

            <div className="section-header">

              <div>
                <h2>All Applications</h2>
                <p>View and manage your job applications</p>
              </div>

              <button
                className="primary-button"
                onClick={openAddForm}
              >
                + Add Application
              </button>

            </div>

            {/* Search and Filter */}
            <div className="filters-container">

              <input
                type="text"
                placeholder="Search company or job role..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-input"
              />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="filter-select"
              >
                <option value="">All Statuses</option>
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>

              <button
                className="primary-button"
                onClick={fetchApplications}
                disabled={isLoading}
              >
                Search
              </button>

              <button
                className="reset-button"
                onClick={resetFilters}
                disabled={isLoading}
              >
                Reset
              </button>

            </div>

            {/* Applications Table */}
            {isLoading ? (

              <p className="loading-message">Loading applications...</p>

            ) : applications.length === 0 ? (

              <div className="empty-state">
                <h3>No applications found</h3>
                <p>
                  {search || statusFilter
                    ? 'Try changing your search or status filter.'
                    : 'Add your first job application to get started.'}
                </p>

                {!search && !statusFilter && (
                  <button
                    className="primary-button"
                    onClick={openAddForm}
                  >
                    + Add Application
                  </button>
                )}
              </div>

            ) : (

              <div className="table-container">

                <table className="applications-table">

                  <thead>
                    <tr>
                      <th>Company</th>
                      <th>Role</th>
                      <th>Location</th>
                      <th>Application Date</th>
                      <th>Type</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>

                    {applications.map((application) => (

                      <tr key={application._id}>

                        <td>{application.company}</td>
                        <td>{application.role}</td>
                        <td>{application.location}</td>

                        <td>
                          {new Date(application.applicationDate).toLocaleDateString(
                            'en-IN',
                            {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric'
                            }
                          )}
                        </td>

                        <td>{application.type}</td>

                        <td>
                          <span className={`status ${application.status.toLowerCase()}`}>
                            {application.status}
                          </span>
                        </td>

                        <td>

                          <button
                            className="edit-button"
                            onClick={() => openEditForm(application)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-button"
                            onClick={() => handleDelete(application._id)}
                            disabled={isDeletingId === application._id}
                          >
                            {isDeletingId === application._id
                              ? 'Deleting...'
                              : 'Delete'}
                          </button>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            )}

          </section>

        )}

        {/* Add / Edit Application Page */}
        {currentPage === 'Add Application' && (

          <section className="form-section">

            <div className="section-header">
              <div>
                <h2>{editingId ? 'Edit Application' : 'Add New Application'}</h2>
                <p>
                  {editingId
                    ? 'Update your job application details'
                    : 'Enter the details of your job application'}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="form-grid">

                <div className="form-group">
                  <label htmlFor="company">Company Name *</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    placeholder="e.g. TCS"
                    value={formData.company}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="role">Job Role *</label>
                  <input
                    type="text"
                    id="role"
                    name="role"
                    placeholder="e.g. Java Developer"
                    value={formData.role}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="location">Location *</label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    placeholder="e.g. Pune"
                    value={formData.location}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="applicationDate">Application Date *</label>
                  <input
                    type="date"
                    id="applicationDate"
                    name="applicationDate"
                    value={formData.applicationDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="type">Job Type *</label>
                  <select
                    id="type"
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="Internship">Internship</option>
                    <option value="Full-Time">Full-Time</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="status">Application Status *</label>
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Selected">Selected</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="notes">Notes (Optional)</label>
                  <textarea
                    id="notes"
                    name="notes"
                    placeholder="Add any additional information..."
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows="4"
                  />
                </div>

              </div>

              {formError && (
                <p className="form-error">{formError}</p>
              )}

              <div className="form-buttons">

                <button
                  type="button"
                  className="reset-button"
                  onClick={() => {
                    resetForm()
                    setCurrentPage('Applications')
                  }}
                  disabled={isSubmitting}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? 'Saving...'
                    : editingId
                      ? 'Update Application'
                      : 'Save Application'}
                </button>

              </div>

            </form>

          </section>

        )}

      </main>

    </div>
  )
}

export default App
