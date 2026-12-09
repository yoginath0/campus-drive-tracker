function ApplicationTable({
  applications,
  onDelete,
  onEdit,
}) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Company</th>
            <th>Position</th>
            <th>Location</th>
            <th>Salary</th>
            <th>Applied</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {applications.length > 0 ? (
            applications.map((application) => (
              <tr key={application.id}>

                <td>
                  <strong>
                    {application.company}
                  </strong>
                </td>

                <td>
                  {application.position}
                </td>

                <td>
                  {application.location || "—"}
                </td>

                <td>
                  {application.salary || "—"}
                </td>

                <td>
                  {application.date}
                </td>

                <td>
                  <span
                    className={`status ${application.status.toLowerCase()}`}
                  >
                    {application.status}
                  </span>
                </td>

                <td>
                  <div className="action-buttons">

                    <button
                      type="button"
                      className="edit-btn"
                      onClick={() =>
                        onEdit(application)
                      }
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() =>
                        onDelete(application.id)
                      }
                    >
                      Delete
                    </button>

                  </div>
                </td>

              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="7"
                className="empty-state"
              >
                <strong>
                  No applications found
                </strong>

                <span>
                  Try changing your search or filter.
                </span>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ApplicationTable;