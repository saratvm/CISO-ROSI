> [!WARNING]
> **Disclaimer**: This app was built on blood, sweat and **_VIBES_**. Expect mistakes. This tool is for illustrative purposes only and should not be used as the sole basis for financial decisions.
>
> _**Feel free to Fork & Vibe**_
> 
# CISO ROSI Calculator

## Project Overview
**Return on Security Investment (ROSI)** is a quantitative metric used to measure the financial efficiency of cybersecurity measures. This application helps Chief Information Security Officers (CISOs) and security leaders communicate the value of security initiatives to specialized stakeholders by estimating cost aversion achieved through risk mitigation.

The platform relies on industry-standard formulas (ALE, SLE, ARO) to bridge the gap between technical risk and financial reality.

---

## Application Walkthrough

### Landing Page
The entry point to the application, providing a high-level overview of the ROSI methodology and its value proposition for enterprise risk management.
<div align="center">
<img width="800" alt="Landing Page" src="./assets/landing.png" />
</div>

### Calculator
This is the core workspace where financial risk modeling is performed. You can input asset values, exposure factors, and mitigation rates to calculate the Annualized Loss Expectancy (ALE) and ROSI.
*   **Note**: The "Draft Scenario" text at the top left is editable, allowing you to name each calculation specific to the security control you are modeling.
<div align="center">
<img width="800" alt="Calculator Interface" src="./assets/calculator.png" />
</div>

### Scenario Management
Compare potential investments side-by-side. This view visualizes the variance across your proposed security strategies, helping identify the most cost-effective path.
*   **Capacity**: You can save and compare up to 5 distinct scenarios.
<div align="center">
<img width="800" alt="Scenario Comparison" src="./assets/scenarios.png" />
</div>

### Reports
Generate high-fidelity documentation to support your strategic roadmap.
*   **Note**: The reporting function is currently rudimentary and primarily outputs a stylized screenshot/PDF of the current state.
<div align="center">
<img width="800" alt="Reporting Interface" src="./assets/reports.png" />
</div>

### Methodology (Help)
A transparent reference for the financial logic used in the application. It breaks down the formulas for ALE, SLE, and ROSI so you can explain the math to stakeholders with confidence.
<div align="center">
<img width="800" alt="Methodology and Help" src="./assets/help.png" />
</div>

## Data Persistence

This application runs entirely in your browser (client-side), meaning **no data is ever sent to a cloud server**.

1.  **Auto-Save (Browser Storage)**:
    *   Your work is automatically saved to your browser's local storage.
    *   **Risk**: This data can be wiped if you clear your browser history/cache or open the app in Incognito mode.
2.  **Manual Backup (JSON Export & Import)**:
    *   For long-term storage or to move data between computers, use the **Export Workspace** button in the *Scenarios* tab.
    *   To restore your work, click **Import Workspace** and select your saved `.json` file.
    *   **Recommendation**: Always export your workspace after a critical session to ensure you have a physical backup file.

<div align="center">
<img width="800" alt="Persistence UI - Import/Export" src="./assets/persistence.png" />
</div>

---

## How to Run This Locally

This guide will help you set up and run the CISO ROSI Calculator on your own machine.

### Prerequisites

Before you begin, ensure you have the following installed:

1.  **Node.js & npm**:
    *   Download and install from [nodejs.org](https://nodejs.org/).
    *   Verify installation by running `node -v` and `npm -v` in your terminal.
2.  **A Code Editor**:
    *   We recommend [VS Code](https://code.visualstudio.com/) or **Google Antigravity**.

### Installation

1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/saratvm/CISO-ROSI.git
    cd CISO-ROSI
    ```

2.  **Install Dependencies**:
    Run the following command to install all necessary libraries:
    ```bash
    npm install
    ```

### Running the Application

1.  **Start the Development Server**:
    To see the app in action, run:
    ```bash
    npm run dev
    ```

2.  **Open in Browser**:
    The terminal will show a local URL (usually `http://localhost:5173` or `http://localhost:3000`). Command-click (Mac) or Ctrl-click (Windows) the link to open it in your browser.

---

## QA & Security Documentation

You'll find two comprehensive audit files in this repository:

- **[QA.md](./QA.md)** - Quality Assurance testing log with 28 test cases
- **[Security.md](./Security.md)** - Security audit with vulnerability findings and remediation steps

> **Note**: This is a **local-only, client-side application** with no backend, no authentication, and no sensitive data transmission. The QA and Security documentation is included purely for **vibes and giggles** 😎 — because even vibe-coded apps deserve professional documentation. Feel free to peruse if you're curious about the testing methodology or just want to see what a proper audit looks like!

