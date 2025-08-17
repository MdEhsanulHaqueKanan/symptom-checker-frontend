# Symptom Checker: An AI-Powered Disease Diagnosis System (Frontend)

![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178C6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5+-646CFF?style=for-the-badge&logo=vite)
![Vercel](https://img.shields.io/badge/Vercel-black?style=for-the-badge&logo=vercel)

This repository contains the frontend user interface for the NLP-Powered Disease Diagnosis System. It is a modern, responsive single-page application built with React and TypeScript, designed to provide a seamless and intuitive user experience for interacting with the powerful AI backend.

---

## ► Live Demo

**[► View the Live Application](https://symptom-checker-frontend-ten.vercel.app/)**

*(Note: The backend API is hosted on a free tier and may take up to 50 seconds to "wake up" on the first request.)*

---

## 📸 Application Preview

![Application Screenshot of the Symptom Checker UI](/screnshots/sypmtom_checker.png)

---

## ✨ Key Features

*   **Modern & Responsive UI:** A sleek, dark-mode interface with a stunning animated gradient header that looks great on all devices.
*   **Dynamic Results Display:** Fetches real-time predictions from the backend API and displays them in beautifully animated cards.
*   **Data Visualization:** Uses circular progress bars to visually represent the confidence score of each potential match, making results easy to interpret.
*   **Interactive Elements:** Features a modern "ghost button" with satisfying hover effects and a loading animation for a smooth user experience.
*   **Decoupled Architecture:** Built to consume a separate, containerized Flask API, following modern web development best practices.

---

## 🏛️ Decoupled Architecture & Project Links

This project is the user-facing part of a full-stack, decoupled MLOps system. The frontend and backend are developed and deployed independently for maximum scalability and maintainability.

*   **Frontend (This Repository):** A modern React + TypeScript application deployed on **Vercel**.
    *   **[📂 Frontend Source Code](https://github.com/MdEhsanulHaqueKanan/symptom-checker-frontend)** *(You are here)*
*   **Backend API:** A containerized Flask API that handles the NLP model and predictions, deployed on **Render**.
    *   **[📂 API Source Code](https://github.com/MdEhsanulHaqueKanan/disease-diagnosis-api)**
*   **Original Monolithic Project:** The initial project that included the data science, model creation, and a simpler integrated UI.
    *   **[📂 Original Project Source Code](https://github.com/MdEhsanulHaqueKanan/disease-diagnosis-system)**

---

## 🚀 Running the Project Locally

To run this frontend on your local machine, follow these steps:

**Prerequisites:**
*   Node.js and npm installed.
*   The [backend API server](https://github.com/MdEhsanulHaqueKanan/disease-diagnosis-api) must be running locally.

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/MdEhsanulHaqueKanan/symptom-checker-frontend.git
    cd symptom-checker-frontend
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Run the Development Server**
    ```bash
    npm run dev
    ```

4.  **Access the Application**
    Open your web browser and navigate to `http://localhost:5173` (or the port specified in your terminal).