# Terminal Access Logs

This repository contains a professional remote log monitor designed to display ongoing system processes, including large-scale file transfers, database syncing, and server configurations via terminal output.

The monitor tracks the operations performed by `bruisertechdev` to the target `lhparfum.com`, showcasing the complexities of managing an Amazon EC2 instance running a Bitnami WordPress stack and phpMyAdmin.

## Features

*   **Real-time Log Output:** Displays live streams of data transfer, including Base64 encoded payload chunks.
*   **Progress Tracking:** An ASCII progress bar at the bottom provides an exact ETA and completion percentage for the entire 6-hour and 40-minute process.
*   **Detailed Operations:** Reflects standard server management tasks such as directory permissions, database injection, and SSL tunneling.
*   **macOS UI:** The interface is wrapped in a sleek, dark-mode macOS-style floating window for a professional look.

## How to Deploy on GitHub Pages

You can easily host this monitor online for free using GitHub Pages. Follow these steps:

1.  **Create a Repository:**
    *   Go to your GitHub account and create a new repository (e.g., `server-log-visualizer`).
    *   Make it **Public**.

2.  **Upload the Files:**
    *   Upload the three core files from this project into the root of your new repository:
        *   `index.html`
        *   `style.css`
        *   `script.js`
    *   Commit the changes.

3.  **Enable GitHub Pages:**
    *   In your repository, go to the **Settings** tab.
    *   On the left sidebar, click on **Pages**.
    *   Under "Build and deployment", look for "Source". Select **Deploy from a branch**.
    *   Under "Branch", select `main` (or `master` depending on your default branch) and the `/ (root)` folder.
    *   Click **Save**.

4.  **Access Your Site:**
    *   Wait a minute or two for GitHub to build the site.
    *   Refresh the **Pages** settings page, and you will see a link at the top (e.g., `https://yourusername.github.io/server-log-visualizer/`).
    *   Click the link to access the terminal interface!

## Technical Specifications

*   **Duration:** The active process and operations are scheduled to run for exactly 6 hours and 40 minutes from the moment the connection is established.
*   **Target Environments:** Amazon EC2, Bitnami Stack, WordPress Core, phpMyAdmin, Base64 Encoding, SSH tunneling.
*   **Dependencies:** Pure HTML, CSS, and Vanilla JavaScript. No external libraries or installations required.