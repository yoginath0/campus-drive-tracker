import StatsCard from "../components/StatsCard";
import FilterBar from "../components/FilterBar";
import ApplicationTable from "../components/ApplicationTable";
import ApplicationForm from "../components/ApplicationForm";
import Analytics from "../components/Analytics";

function Dashboard({
  applications,
  filteredApplications,
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  showForm,
  formData,
  onInputChange,
  onSubmitForm,
  onCloseForm,
  onDelete,
  onEdit,
  isEditing,
}) {
  const totalApplications =
    applications.length;

  const interviews =
    applications.filter(
      (application) =>
        application.status === "Interview"
    ).length;

  const offers =
    applications.filter(
      (application) =>
        application.status === "Offer"
    ).length;

  const rejected =
    applications.filter(
      (application) =>
        application.status === "Rejected"
    ).length;

  return (
    <main className="dashboard">

      <section className="welcome-section">
        <div>

          <p className="page-label">
            APPLICATION TRACKER
          </p>

          <h2>
            Job Applications
          </h2>

          <p>
            Track your applications and stay on top
            of your job search.
          </p>

        </div>
      </section>

      <section className="stats-grid">

        <StatsCard
          label="Total Applications"
          value={totalApplications}
          description="Applications tracked"
        />

        <StatsCard
          label="Interviews"
          value={interviews}
          description="Interview opportunities"
        />

        <StatsCard
          label="Offers"
          value={offers}
          description="Job offers received"
        />

        <StatsCard
          label="Rejected"
          value={rejected}
          description="Applications rejected"
        />

      </section>

      {showForm && (
        <ApplicationForm
          formData={formData}
          onInputChange={onInputChange}
          onSubmit={onSubmitForm}
          onClose={onCloseForm}
          isEditing={isEditing}
        />
      )}

      <section className="applications-section">

        <div className="section-header">

          <div>
            <h3>
              Applications
            </h3>

            <p>
              {filteredApplications.length}{" "}
              {filteredApplications.length === 1
                ? "application"
                : "applications"}{" "}
              found
            </p>
          </div>

          <FilterBar
            searchTerm={searchTerm}
            onSearchChange={onSearchChange}
            statusFilter={statusFilter}
            onStatusChange={onStatusChange}
          />

        </div>

        <ApplicationTable
          applications={filteredApplications}
          onDelete={onDelete}
          onEdit={onEdit}
        />

      </section>
      
      <Analytics applications={applications} />

    </main>
  );
}

export default Dashboard;