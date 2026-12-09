function FilterBar({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
}) {
  return (
    <div className="controls">

      <div className="search-wrapper">
        <input
          type="text"
          placeholder="Search company, position or location..."
          value={searchTerm}
          onChange={(event) =>
            onSearchChange(event.target.value)
          }
          aria-label="Search applications"
        />
      </div>

      <select
        value={statusFilter}
        onChange={(event) =>
          onStatusChange(event.target.value)
        }
        aria-label="Filter applications by status"
      >
        <option value="All">
          All Statuses
        </option>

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
  );
}

export default FilterBar;