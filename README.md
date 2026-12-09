# JobTrack 💼

JobTrack is a responsive React job application tracker designed to help users organize their job search, monitor application progress, and keep track of hiring outcomes.

The project was built to practice React components, props, state management, form handling, array methods, localStorage, filtering, responsive design, and dashboard UI development.

## ✨ Features

* 📋 Track job applications
* ➕ Add new applications
* ✏️ Edit existing applications
* 🗑️ Delete applications
* 🔍 Search applications by company, position, or location
* 🏷️ Filter applications by status
* 📊 Application statistics
* 📈 Application analytics
* 💾 Save application data using browser localStorage
* 📱 Responsive design for desktop, tablet, and mobile
* 🎨 Custom JobTrack favicon and branding

## 📊 Dashboard

The dashboard provides an overview of the job search with statistics for:

* Total Applications
* Interviews
* Offers
* Rejected Applications

The analytics section also provides:

* Response Rate
* Interview Rate
* Offer Rate
* Application Status Breakdown

## 🛠️ Technologies Used

* React
* Vite
* JavaScript
* HTML
* CSS
* Browser localStorage
* Git & GitHub
* Vercel

## 📁 Project Structure

```text
JobTrack/
├── public/
│   └── jobtrack.svg
│
├── src/
│   ├── components/
│   │   ├── Analytics.jsx
│   │   ├── ApplicationForm.jsx
│   │   ├── ApplicationTable.jsx
│   │   ├── FilterBar.jsx
│   │   ├── Navbar.jsx
│   │   └── StatsCard.jsx
│   │
│   ├── data/
│   │   └── applications.js
│   │
│   ├── pages/
│   │   └── Dashboard.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## ⚙️ How It Works

Application information is initially stored in `applications.js`.

React state is used to manage the applications displayed on the dashboard.

Users can add new applications through the application form. Each new application is added to the application list and saved to localStorage.

Users can also edit or delete existing applications.

The search and filter controls use JavaScript array methods to display matching applications.

The dashboard statistics and analytics are calculated from the current application data.

## 💾 Local Storage

JobTrack uses the browser's `localStorage` to keep application records after the page is refreshed.

This means users can close or refresh the browser without immediately losing the applications they have added.

## 📱 Responsive Design

The interface is designed to work across:

* Desktop
* Laptop
* Tablet
* Mobile devices

CSS media queries are used to adjust the dashboard layout, statistics, application form, table controls, and analytics section for smaller screens.

## 📸 Project Preview

Add screenshots of the project here after taking the final screenshots.

Recommended screenshots:

* Dashboard
* Add Application Form
* Applications Table
* Analytics Section
* Mobile View

## 🚀 Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```bash
cd job-application-tracker
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local development URL shown in your terminal.

## 🌐 Live Demo

[View Live App](https://job-application-tracker-green-eight.vercel.app/)

## 👩🏽‍💻 Author

**Obehi Isabella Okohue**

Frontend Developer

## 📄 License

This project is for learning and portfolio purposes.
