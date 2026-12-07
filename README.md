# BriefReady

**From vague client requests to clear, actionable project briefs.**

BriefReady is a browser-based project-brief workspace that helps
freelancers, developers, and small teams understand what a client has
actually requested before work begins. It separates stated requirements
from vague wording and missing decisions, then helps turn the findings
into client questions, a deliverables checklist, and a starter website.

## Live Demo

-   **Live website:** https://briefready-5l8o.onrender.com
-   **GitHub repository:** https://github.com/ritikagupta21/BriefReady

## What BriefReady Does

### 1. Analyze a client request

Paste a client's message into the workspace. The built-in rule-based
analyzer checks the text for: - **Confirmed:** project types, features,
constraints, and other details explicitly mentioned. - **Unclear:**
vague terms such as "modern", "quickly", or "user-friendly". -
**Missing:** important project decisions that have not yet been
specified, such as scope, design references, content ownership,
timeline, acceptance criteria, and revision rounds.

### 2. Make the brief actionable

BriefReady displays an at-a-glance clarity score, highlights evidence in
the original request, and creates targeted clarification questions and a
deliverables checklist. Users can add or edit items, save briefs in
their browser, copy client questions, and preview/copy a structured
brief.

### 3. Generate a starter website

The workspace includes a form-driven website builder. Users can provide
a site name, tagline, website type, theme, pages, features, and contact
details. BriefReady generates a responsive starter website with: - A
live preview with desktop/mobile preview controls - Generated HTML, CSS,
and JavaScript files - A ZIP download of the generated website

The current builder uses predefined templates and browser-side
JavaScript logic; it does not call an external AI API or provide backend
services.

## Tech Stack

-   HTML5
-   CSS3
-   Vanilla JavaScript
-   Browser storage for locally saved briefs
-   JSZip (or the included ZIP utility) for website ZIP export
-   Render Static Site for hosting

## Project Structure

``` text
BriefReady/
├── index.html             # Landing page
├── dashboard.html         # Brief analysis and website-builder workspace
├── css/
│   └── styles.css         # Application styling
└── js/
    ├── analyzer.js        # Rule-based request analysis
    ├── storage.js         # Local browser storage for saved briefs
    ├── dashboard.js       # Workspace interactions
    ├── zip.js             # ZIP export utility
    ├── builder.js         # Website generation engine
    └── builder-ui.js      # Website builder and preview interactions
```

## Run Locally

This is a static front-end project. No backend server or build step is
required for the current version.

1.  Clone the repository:

    ``` bash
    git clone https://github.com/ritikagupta21/BriefReady.git
    ```

2.  Open the project folder:

    ``` bash
    cd BriefReady
    ```

3.  Open `index.html` in a browser, or use the VS Code Live Server
    extension.

## Deployment

The project is deployed as a **Render Static Site** from the `main`
branch.

For the current static setup: - **Build command:** leave blank -
**Publish directory:** `.` - **Environment variables:** none required by
the current front-end version

When changes are pushed to the connected GitHub branch, Render may
automatically publish a new deployment if automatic deploys are enabled.

## Important Notes

-   Briefs are saved locally in the user's browser; they are not synced
    to a cloud account.
-   The analyzer is rule-based, not an AI/LLM-powered analysis service.
-   The generated website is a starter template. Demo contact and
    booking forms show browser-side confirmation messages; they are not
    connected to an email service, database, payment gateway, or booking
    backend.
-   Review and customize generated content, contact details, and
    integrations before using a generated site in production.

## Future Improvements

-   Optional AI-powered request analysis and clarification
-   Cloud accounts and cross-device brief synchronization
-   Real contact-form, booking, and payment integrations
-   More website templates and deeper customization
-   One-click publishing of user-generated websites

## Author

**Ritika Gupta**

Built as a project to make project requirements clearer and help users
move from a brief to a website starter more easily.
