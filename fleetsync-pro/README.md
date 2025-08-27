# 🚛 FleetSync Pro - Real-time Fleet Management Dashboard

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-B7349A?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

A modern, feature-rich, and responsive web application for real-time fleet management, built with the latest web technologies. Designed to help fleet managers, administrators, and drivers monitor, track, and optimize vehicle operations.

📦 Project Structure

fleetsync-pro/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable UI components (dashboard, maps, charts, layout, ui)
│   ├── pages/           # Page components (Login, AdminDashboard, etc.)
│   ├── contexts/        # React Context providers (Auth, Vehicle, Theme)
│   ├── services/        # Business logic / API interaction (WebSocket simulation)
│   ├── hooks/           # Custom React hooks
│   ├── utils/           # Helper functions (permissions)
│   ├── App.jsx          # Main App component with routes
│   └── main.jsx         # Application entry point
├── index.html           # Main HTML file
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── package.json         # Project dependencies and scripts
└── README.md            # This file

## 🌟 Key Features

### 🎛️ **Role-Based Dashboards**
*   **Administrator Dashboard:** Full system overview, vehicle tracking, analytics, maintenance scheduling, and user management.
*   **Manager Dashboard:** Fleet performance monitoring, reports, alerts, and driver oversight.
*   **Driver Dashboard:** Personal vehicle status control, trip information, and schedule access.

### 🗺️ **Real-time Vehicle Tracking**
*   Interactive map visualization using Leaflet.js.
*   Live vehicle locations with status indicators (Moving, Idle, Offline).
*   Vehicle details displayed in map popups.

### 🔍 **Advanced Vehicle Management**
*   **Search & Filter:** Quickly find vehicles by name or driver, and filter by status.
*   **Vehicle Status Table:** Detailed list view with real-time updates, fuel levels, speed, and location.
*   **Loading States:** Smooth user experience with loading indicators.

### 📊 **Data Visualization & Analytics**
*   Performance charts (e.g., Fleet Utilization) using Chart.js.
*   Cost analysis and summary metrics.
*   Export data to CSV for further analysis.
*   Print-friendly reports.

### 🛠️ **Core Functionalities**
*   **Authentication:** Role-based login system (simulated).
*   **Dark Mode:** Toggle between light and dark themes for comfortable viewing.
*   **Notifications:** Real-time alert system dropdown in the header.
*   **Maintenance Scheduler:** Track service intervals and upcoming maintenance.
*   **Reporting Dashboard:** Dedicated page for comprehensive fleet performance reports.
*   **Responsive Design:** Fully optimized for desktops, tablets, and mobile devices with a dedicated mobile navigation menu.

### 🔐 **Security & Architecture**
*   **Role-Based Permissions:** Fine-grained access control ensuring users only see relevant features (e.g., 'Manage Drivers' only for Admins).
*   **State Management:** Efficient state handling using React Context API.
*   **Performance Optimization:** `React.memo` for optimized component rendering.

## 🛠️ Tech Stack

*   **Frontend Framework:** [React 18](https://reactjs.org/)
*   **Build Tool:** [Vite](https://vitejs.dev/)
*   **Language:** JavaScript (ES6+)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/) (Utility-First CSS Framework)
*   **Routing:** [React Router DOM v6](https://reactrouter.com/)
*   **State Management:** React Context API
*   **Maps:** [React Leaflet](https://react-leaflet.js.org/) & [Leaflet](https://leafletjs.com/)
*   **Charts:** [React Chartjs 2](https://react-chartjs-2.js.org/) & [Chart.js](https://www.chartjs.org/)
*   **Icons:** [React Icons](https://react-icons.github.io/react-icons/)

🎯 Target Use Cases

Logistics and delivery companies
Transportation and trucking firms
Ride-sharing and taxi services
Field service organizations
Construction equipment tracking

🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

📄 License
This project is licensed under the MIT License - see the LICENSE file for details

## 🚀 Getting Started

### Prerequisites

*   Node.js (version 14 or later recommended)
*   npm or yarn

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/fleetsy nc-pro.git
    cd fleetsy nc-pro
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```
3.  **Start the development server:**
    ```bash
    npm run dev
    # or
    yarn dev
    ```
4.  **Open your browser:** Navigate to `http://localhost:5173` (or the port Vite specifies).

### Building for Production

```bash
npm run build
# or
yarn build

