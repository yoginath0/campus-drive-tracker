import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import { applications as initialApplications } from "./data/applications";
import "./App.css";

const emptyForm = {
  company: "",
  position: "",
  location: "",
  salary: "",
  date: "",
  status: "Applied",
};

function App() {
  const [applications, setApplications] = useState(() => {
    const savedApplications =
      localStorage.getItem("jobApplications");

    return savedApplications
      ? JSON.parse(savedApplications)
      : initialApplications;
  });

  const [searchTerm, setSearchTerm] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [showForm, setShowForm] =
    useState(false);

  const [isEditing, setIsEditing] =
    useState(false);

  const [editingId, setEditingId] =
    useState(null);

  const [formData, setFormData] =
    useState(emptyForm);

  useEffect(() => {
    localStorage.setItem(
      "jobApplications",
      JSON.stringify(applications)
    );
  }, [applications]);

  const handleInputChange = (event) => {
    const { name, value } =
      event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const openAddForm = () => {
    setFormData(emptyForm);

    setIsEditing(false);

    setEditingId(null);

    setShowForm(true);
  };

  const handleAddApplication = (event) => {
    event.preventDefault();

    if (!formData.company.trim()) {
      return;
    }

    if (!formData.position.trim()) {
      return;
    }

    if (!formData.date) {
      return;
    }

    const newApplication = {
      id: Date.now(),
      company: formData.company.trim(),
      position: formData.position.trim(),
      location: formData.location.trim(),
      salary: formData.salary.trim(),
      date: formData.date,
      status: formData.status,
    };

    setApplications(
      (previousApplications) => [
        newApplication,
        ...previousApplications,
      ]
    );

    setFormData(emptyForm);

    setShowForm(false);

    setIsEditing(false);

    setEditingId(null);
  };

  const handleEdit = (application) => {
    setFormData({
      company: application.company,
      position: application.position,
      location: application.location || "",
      salary: application.salary || "",
      date: application.date,
      status: application.status,
    });

    setEditingId(application.id);

    setIsEditing(true);

    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleUpdateApplication = (
    event
  ) => {
    event.preventDefault();

    if (!formData.company.trim()) {
      return;
    }

    if (!formData.position.trim()) {
      return;
    }

    if (!formData.date) {
      return;
    }

    setApplications(
      (previousApplications) =>
        previousApplications.map(
          (application) =>
            application.id === editingId
              ? {
                  ...application,
                  company:
                    formData.company.trim(),
                  position:
                    formData.position.trim(),
                  location:
                    formData.location.trim(),
                  salary:
                    formData.salary.trim(),
                  date: formData.date,
                  status: formData.status,
                }
              : application
        )
    );

    setFormData(emptyForm);

    setShowForm(false);

    setIsEditing(false);

    setEditingId(null);
  };

  const handleSubmitForm = (event) => {
    if (isEditing) {
      handleUpdateApplication(event);
    } else {
      handleAddApplication(event);
    }
  };

  const handleDelete = (id) => {
    const confirmed =
      window.confirm(
        "Are you sure you want to delete this application?"
      );

    if (!confirmed) {
      return;
    }

    setApplications(
      (previousApplications) =>
        previousApplications.filter(
          (application) =>
            application.id !== id
        )
    );
  };

  const handleCloseForm = () => {
    setShowForm(false);

    setIsEditing(false);

    setEditingId(null);

    setFormData(emptyForm);
  };

  const filteredApplications =
    applications.filter(
      (application) => {
        const searchValue =
          searchTerm
            .toLowerCase()
            .trim();

        const matchesSearch =
          application.company
            .toLowerCase()
            .includes(searchValue) ||
          application.position
            .toLowerCase()
            .includes(searchValue) ||
          application.location
            .toLowerCase()
            .includes(searchValue);

        const matchesStatus =
          statusFilter === "All" ||
          application.status ===
            statusFilter;

        return (
          matchesSearch &&
          matchesStatus
        );
      }
    );

  return (
    <div className="app">

      <Navbar
        onAddApplication={
          showForm && !isEditing
            ? handleCloseForm
            : openAddForm
        }
      />

      <Dashboard
        applications={applications}
        filteredApplications={
          filteredApplications
        }
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        showForm={showForm}
        formData={formData}
        onInputChange={handleInputChange}
        onSubmitForm={handleSubmitForm}
        onCloseForm={handleCloseForm}
        onDelete={handleDelete}
        onEdit={handleEdit}
        isEditing={isEditing}
      />

    </div>
  );
}

export default App;