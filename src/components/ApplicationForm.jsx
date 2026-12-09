function ApplicationForm({
  formData,
  onInputChange,
  onSubmit,
  onClose,
  isEditing,
}) {
  return (
    <section className="form-card">
      <div className="form-header">
        <div>
          <h3>
            {isEditing
              ? "Edit Job Application"
              : "Add Job Application"}
          </h3>

          <p>
            {isEditing
              ? "Update the details of your application."
              : "Enter the details of the job application you want to track."}
          </p>
        </div>

        <button
          type="button"
          className="close-btn"
          onClick={onClose}
          aria-label="Close application form"
        >
          ×
        </button>
      </div>

      <form onSubmit={onSubmit}>
        <div className="form-grid">

          <div className="form-group">
            <label htmlFor="company">
              Company Name
            </label>

            <input
              id="company"
              type="text"
              name="company"
              value={formData.company}
              onChange={onInputChange}
              placeholder="e.g. Google"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="position">
              Job Position
            </label>

            <input
              id="position"
              type="text"
              name="position"
              value={formData.position}
              onChange={onInputChange}
              placeholder="e.g. Frontend Developer"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="location">
              Location
            </label>

            <input
              id="location"
              type="text"
              name="location"
              value={formData.location}
              onChange={onInputChange}
              placeholder="e.g. Remote"
            />
          </div>

          <div className="form-group">
            <label htmlFor="salary">
              Salary
            </label>

            <input
              id="salary"
              type="text"
              name="salary"
              value={formData.salary}
              onChange={onInputChange}
              placeholder="e.g. ₦400,000 - ₦500,000"
            />
          </div>

          <div className="form-group">
            <label htmlFor="date">
              Application Date
            </label>

            <input
              id="date"
              type="date"
              name="date"
              value={formData.date}
              onChange={onInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="status">
              Status
            </label>

            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={onInputChange}
            >
              <option value="Applied">
                Applied
              </option>

              <option value="Interview">
                Interview
              </option>

              <option value="Offer">
                Offer
              </option>

              <option value="Rejected">
                Rejected
              </option>
            </select>
          </div>

        </div>

        <div className="form-actions">

          <button
            type="button"
            className="cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="save-btn"
          >
            {isEditing
              ? "Update Application"
              : "Save Application"}
          </button>

        </div>
      </form>
    </section>
  );
}

export default ApplicationForm;