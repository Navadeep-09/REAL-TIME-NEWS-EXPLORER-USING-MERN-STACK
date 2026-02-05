# NewsExplorer - Full Stack MERN Application

A modern News Portal application that allows users to register, login, and search for real-time news headlines using a third-party API.

## 🚀 Technologies Used

### Frontend (The "Face")
* **React.js**: A JavaScript library for building user interfaces.
* **Axios**: For making HTTP requests to the Backend and News API.
* **CSS3**: Custom styling with animations (Loading Spinner).
* **JavaScript (ES6+)**: For logic and state management.

### Backend (The "Brain")
* **Node.js**: JavaScript runtime environment.
* **Express.js**: Web framework for building the REST API.
* **Mongoose**: MongoDB object modeling for Node.js.
* **Bcrypt**: For password hashing and security.
* **Dotenv**: For managing environment variables (API Keys).

### Database (The "Memory")
* **MongoDB Atlas**: Cloud-based NoSQL database for storing user credentials.

### API Integration
* **NewsAPI.org**: Used to fetch live news headlines and images from global sources.

---

## 🛠️ Key Features
1.  **User Authentication**: Secure Register and Login system.
2.  **Real-time News**: Fetches live data using the News API.
3.  **Search Functionality**: Users can search for specific topics (e.g., Technology, Sports).
4.  **Responsive UI**: Includes a loading state and error handling for a smooth user experience.

---

## 🏗️ Project Architecture
The project follows the **MERN Stack** (MongoDB, Express, React, Node) architecture. 
* The **Frontend** runs on Port 3000.
* The **Backend** runs on Port 5000.
* They communicate via **RESTful API** endpoints.

---

## 🚦 How to Run the Project
1.  **Backend**: Navigate to `/backend` and run `node server.js`.
2.  **Frontend**: Navigate to `/frontend` and run `npm start`.