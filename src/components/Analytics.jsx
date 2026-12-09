function Analytics({ applications }) {
  const total = applications.length;

  const applied = applications.filter(
    (application) => application.status === "Applied"
  ).length;

  const interviews = applications.filter(
    (application) => application.status === "Interview"
  ).length;

  const offers = applications.filter(
    (application) => application.status === "Offer"
  ).length;

  const rejected = applications.filter(
    (application) => application.status === "Rejected"
  ).length;

  const responseRate =
    total > 0
      ? Math.round(((interviews + offers) / total) * 100)
      : 0;

  const offerRate =
    total > 0
      ? Math.round((offers / total) * 100)
      : 0;

  const interviewRate =
    total > 0
      ? Math.round((interviews / total) * 100)
      : 0;

  const rejectedRate =
    total > 0
      ? Math.round((rejected / total) * 100)
      : 0;

  const getPercentage = (value) => {
    if (total === 0) {
      return 0;
    }

    return Math.round((value / total) * 100);
  };

  return (
    <section className="analytics-section">

      <div className="analytics-header">
        <div>
          <p className="page-label">
            JOB SEARCH INSIGHTS
          </p>

          <h3>
            Application Analytics
          </h3>

          <p>
            Get a quick overview of your application
            progress and outcomes.
          </p>
        </div>
      </div>


      <div className="analytics-summary">

        <div className="analytics-summary-card">
          <span>
            Response Rate
          </span>

          <strong>
            {responseRate}%
          </strong>

          <small>
            Interviews and offers
          </small>
        </div>


        <div className="analytics-summary-card">
          <span>
            Interview Rate
          </span>

          <strong>
            {interviewRate}%
          </strong>

          <small>
            Applications reaching interview
          </small>
        </div>


        <div className="analytics-summary-card">
          <span>
            Offer Rate
          </span>

          <strong>
            {offerRate}%
          </strong>

          <small>
            Applications resulting in offers
          </small>
        </div>


        <div className="analytics-summary-card">
          <span>
            Total Tracked
          </span>

          <strong>
            {total}
          </strong>

          <small>
            Applications in JobTrack
          </small>
        </div>

      </div>


      <div className="analytics-content">

        <div className="status-breakdown">

          <div className="analytics-card-header">
            <div>
              <h4>
                Application Status
              </h4>

              <p>
                Current distribution of your applications.
              </p>
            </div>
          </div>


          <div className="status-bar-row">

            <div className="status-bar-label">
              <span>
                Applied
              </span>

              <strong>
                {applied}
              </strong>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill applied-fill"
                style={{
                  width: `${getPercentage(applied)}%`,
                }}
              />
            </div>

            <span className="percentage">
              {getPercentage(applied)}%
            </span>

          </div>


          <div className="status-bar-row">

            <div className="status-bar-label">
              <span>
                Interview
              </span>

              <strong>
                {interviews}
              </strong>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill interview-fill"
                style={{
                  width: `${getPercentage(interviews)}%`,
                }}
              />
            </div>

            <span className="percentage">
              {getPercentage(interviews)}%
            </span>

          </div>


          <div className="status-bar-row">

            <div className="status-bar-label">
              <span>
                Offer
              </span>

              <strong>
                {offers}
              </strong>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill offer-fill"
                style={{
                  width: `${getPercentage(offers)}%`,
                }}
              />
            </div>

            <span className="percentage">
              {getPercentage(offers)}%
            </span>

          </div>


          <div className="status-bar-row">

            <div className="status-bar-label">
              <span>
                Rejected
              </span>

              <strong>
                {rejected}
              </strong>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill rejected-fill"
                style={{
                  width: `${getPercentage(rejected)}%`,
                }}
              />
            </div>

            <span className="percentage">
              {getPercentage(rejected)}%
            </span>

          </div>

        </div>


        <div className="analytics-note">

          <div className="analytics-note-icon">
            ✓
          </div>

          <div>
            <h4>
              Keep tracking your progress
            </h4>

            <p>
              Update your application status as you move
              through the hiring process. Keeping your
              records current makes it easier to understand
              your job search performance.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Analytics;