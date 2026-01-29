# CISO ROSI Calculator

<div align="center">
<img width="1200" alt="CISO ROSI Calculator Screenshot" src="./assets/screenshot.png" />
</div>

## What is ROSI?
**Return on Security Investment (ROSI)** is a quantitative metric used to measure the return on investment for cybersecurity measures. It helps Chief Information Security Officers (CISOs) and security leaders communicate the financial value of security initiatives to stakeholders by estimating the cost aversion achieved through risk mitigation.

The formula typically involves:
- **ALE (Annualized Loss Expectancy)**: Expected monetary loss from a risk.
- **Mitigation Rate**: The percentage of risk reduced by the solution.
- **Cost of Solution**: The investment required for the security measure.

## Output
This calculator provides:
- A visual estimation of potential ROI based on various inputs.
- A PDF report that can be downloaded for presentations.
- Metrics including Net Benefit and ROSI percentage.

> [!WARNING]
> **Disclaimer**: This is a vibe coded app. Enjoy it but expect mistakes. This tool is for educational and illustrative purposes only and should not be used as the sole basis for financial decisions.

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

1.  **Clone or Download the Project**:
    If you have the files locally, open the folder in your code editor.

2.  **Open a Terminal**:
    In VS Code, you can open a terminal by going to `Terminal > New Terminal`.

3.  **Install Dependencies**:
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

Enjoy using the CISO ROSI Calculator!
