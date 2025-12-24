#  ITISQS - Software Quality Measurement Simulation Tool

![React](https://img.shields.io/badge/React-18.x-blue) ![Vite](https://img.shields.io/badge/Vite-5.x-purple) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-38bdf8)

The **ITISQS Quality Measurement Simulation Tool** is a web-based educational platform designed to help students and professionals understand and apply international software quality standards. It simulates the **ISO/IEC 15939** measurement process, utilizing **ISO/IEC 25010** and **ISO/IEC 25023** as foundational quality models and metric sources.

##  Objectives

The tool guides users through the full measurement lifecycle, offering an interactive learning experience with the following objectives:
* **Increase Awareness:** To increase awareness and literacy about software quality standards (ISO 25010, 25023, 15939).
* **Real-world Simulation:** To simulate real measurement processes, allowing students to practice defining, measuring, and analyzing quality attributes.
* **Objective Analysis:** To identify the strengths and weaknesses of software systems using objective, numerical indicators.
* **Learning-by-doing:** To support learning-by-doing in software quality assurance and measurement engineering.

##  Standards Framework

This project is built upon the following international standards:

| Standard | Role in Tool | Application |
| :--- | :--- | :--- |
| **ISO 15939** | Measurement Process | Structures the tool's lifecycle (Define, Plan, Collect, Analyze). |
| **ISO 25010** | Quality Characteristics | Used to select evaluation criteria (e.g., Reliability, Security). |
| **ISO 25023** | Metrics | Provides quantitative indicators and measurement formulas. |

##  Key Features

* **Interactive Workflow:** A 4-step process: Define, Plan, Collect, and Analyze.
* **Predefined Scenarios:** Includes case studies like **IoT Systems**, **Student Portals**, **Mobile Banking**, and **E-Commerce Platforms**.
* **Custom Evaluation:** Users can define custom project contexts and select specific quality characteristics from the full ISO 25010 model.
* **Weighted Scoring:** Users assign importance weights (%) to characteristics, validated to ensure a 100% total balance.
* **Dynamic Metrics:** Supports various metric units (ms, %, count) with automatic normalization based on "Lower is Better" or "Higher is Better" logic.
* **Visualization:** Results are visualized via a Radar Chart and a detailed Gap Analysis summary.
* **Interpretation:** Automatic classification of results into **Strong** (>=80%), **Moderate** (60-79%), and **Weak** (<60%) categories.

##  Tech Stack

* **Frontend:** React.js
* **Build Tool:** Vite
* **Styling:** Tailwind CSS
* **Charts:** Recharts
* **Icons:** Lucide React

##  Installation & Setup

Follow these steps to run the project locally:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/selinsmry/iso-simulation-tool.git
    cd iso-simulation-tool
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  Open your browser and navigate to `http://localhost:5173`.

##  How to Use

1.  **Step 1: Define:** Select a predefined scenario (e.g., IoT System) or manually select ISO 25010 Quality Characteristics.
2.  **Step 2: Plan:** Assign importance weights to the selected characteristics. The system ensures the total equals 100%.
3.  **Step 3: Collect:** Enter observed or simulated metric values (e.g., Response Time: 200ms). The system normalizes these inputs based on ISO 25023 targets.
4.  **Step 4: Analyze:** Review the Overall Quality Index, the Radar Chart visualization, and the Gap Analysis to identify critical weaknesses.

## 📂 Project Structure

* `src/App.jsx`: Main application logic and state management for the 4-step lifecycle.
* `src/data.js`: Contains the full ISO 25010 Quality Model, ISO 25023 Metrics definitions, and Predefined Scenarios.
* `src/utils.js`: Logic for score calculation, normalization, and result interpretation.
