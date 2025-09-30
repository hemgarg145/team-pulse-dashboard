# Team Pulse Dashboard

## 🚀 Project Overview

The Team Pulse Dashboard is a productivity monitoring and task management tool built for an internal team. [cite_start]It features distinct views tailored to two user roles: **Team Leads** and **Team Members**[cite: 5, 6]. [cite_start]All application state is managed globally and in real-time using Redux Toolkit[cite: 7].

[cite_start]This project demonstrates proficiency in building a robust, modern front-end application with conditional rendering and complex state logic, fully adhering to the assignment requirements[cite: 9].

### Key Functionalities Implemented

| Feature | Description | Status |
| :--- | :--- | :--- |
| **Role Switching** | [cite_start]Toggles the entire UI between the **Team Lead** and **Team Member** dashboards[cite: 13]. | Complete |
| **Status Monitoring** | [cite_start]Members update their live working status (Working, Break, Meeting, Offline)[cite: 17, 26]. [cite_start]Leads monitor all member statuses and see a summary[cite: 17, 18]. | Complete |
| **Task Management** | [cite_start]Leads assign new tasks to members, and members update task progress with a progress bar and increment/decrement buttons[cite: 19, 30]. | Complete |
| **Filtering & Sorting** | [cite_start]Leads can filter members by status and sort by the number of active tasks[cite: 22, 23]. | Complete |
| **Redux Toolkit** | [cite_start]All state is managed globally using `createSlice`, `configureStore`, `useSelector`, and `useDispatch`[cite: 7, 10, 31, 32]. | Complete |
| **Chart Visualization (Bonus)** | [cite_start]Uses **Recharts** or **Chart.js** to display a real-time Pie Chart showing the distribution of team member statuses[cite: 84]. | Complete |
| **Dark Mode (Bonus)** | [cite_start]A toggle allows users to switch between Light and Dark themes for improved viewing comfort[cite: 85]. | Complete |

---

## 💻 Tech Stack

[cite_start]The project was implemented using the following core technologies[cite: 3]:

* **Framework:** React (Functional Components and Hooks)
* **State Management:** Redux Toolkit
* [cite_start]**Styling:** Plain CSS for a custom, card-based dashboard design[cite: 10, 91].
* [cite_start]**Data Visualization:** [Recharts](http://recharts.org/en-US/) or [Chart.js](https://www.chartjs.org/)[cite: 3].
* **Environment:** Create React App (CRA)

---

## 🛠️ Setup and Installation

Follow these steps to get the project running on your local development machine.

### Prerequisites

Ensure you have a recent version of **Node.js** (which includes npm) installed.

### Installation Steps

1.  **Clone the Repository:**
    ```bash
    git clone [YOUR_REPOSITORY_URL]
    cd team-pulse-dashboard
    ```
2.  **Install Dependencies:**
    Install all required packages, including Redux Toolkit and Recharts.
    ```bash
    npm install
    ```
3.  **Run the Application:**
    Start the development server. The dashboard will automatically open in your browser at `http://localhost:3000`.
    ```bash
    npm start
    ```

### Usage Guide

1.  **Select User:** Use the **dropdown menu** in the header to select which team member is currently "logged in."
2.  [cite_start]**Switch View:** Use the **"Switch to [Role] View"** button to toggle between the **Team Lead** and **Team Member** interfaces[cite: 12, 13].
3.  **Test Real-Time Updates:** Assign a task as a Lead, then switch to the assigned Member's view to verify the task appears instantly.
