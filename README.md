# Simple Tick

A sleek, customizable, and minimalist clock web application.

[Live Demo](https://simple-tick.vercel.app/)

## Features

- **Real-time Clock**: Displays the current time and date accurately.
- **Customizable Formats**:
  - Choose between 12-hour and 24-hour time formats.
  - Option to show or hide seconds.
  - Multiple date format options.
- **Dark & Light Mode**: Seamlessly switch between dark and light themes.
- **Adjustable Text Size**: Fine-tune the size of the time and date display to suit your preference.
- **Persistent Settings**: Your preferences are saved locally in your browser.
- **Responsive Design**: Works perfectly on desktops, tablets, and mobile devices.

## Technologies Used

- **HTML5**: For structure.
- **Tailwind CSS**: For modern, responsive styling (via CDN).
- **Vanilla JavaScript**: For clock logic and interactivity.
- **Google Fonts (Inter)**: For clean typography.
- **Material Symbols**: For intuitive icons.

## Getting Started

### Prerequisites

You only need a modern web browser to run this project.

### Local Development

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/simple-clock.git
    ```
2.  **Navigate to the project directory**:
    ```bash
    cd simple-clock
    ```
3.  **Open `index.html`**:
    Simply open the `index.html` file in your preferred web browser.

    Alternatively, if you have Python installed, you can run a local server:
    ```bash
    python3 -m http.server 8000
    ```
    Then visit `http://localhost:8000` in your browser.

## Deployment

### Vercel (Recommended)

1.  Push your code to a GitHub, GitLab, or Bitbucket repository.
2.  Import the project into [Vercel](https://vercel.com).
3.  Vercel will automatically detect the static files and deploy them.

### GitHub Pages

1.  Go to your repository settings on GitHub.
2.  Navigate to the **Pages** section.
3.  Under **Build and deployment**, set the source to **Deploy from a branch**.
4.  Select the `main` branch and the `/ (root)` folder.
5.  Click **Save**. Your site will be live at `https://<your-username>.github.io/<repository-name>/`.

### Netlify

1.  Drag and drop the project folder into the [Netlify](https://www.netlify.com/) dropzone.
2.  Or connect your GitHub repository for continuous deployment.
