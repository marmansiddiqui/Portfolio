# Arman's 3D Portfolio

This is a modern, responsive 3D portfolio website for Muhammad Arman, built with React, Vite, and Tailwind CSS.

## Deployment to Vercel

Follow these steps to deploy the website to Vercel, a platform for hosting modern web applications.

### Prerequisites

- A [GitHub](https://github.com/), [GitLab](https://gitlab.com/), or [Bitbucket](https://bitbucket.org/) account.
- A [Vercel](https://vercel.com/) account (the free Hobby plan is sufficient).

### Step-by-Step Guide

#### 1. Push to a Git Repository

If you haven't already, make sure the project code is pushed to a repository on your preferred Git provider (e.g., GitHub).

#### 2. Import Project on Vercel

1.  Log in to your Vercel dashboard.
2.  Click the **"Add New..."** button and select **"Project"**.
3.  The **"Import Git Repository"** screen will appear. Connect your Git account if you haven't already, and select the repository for this project.

#### 3. Configure the Project

Vercel is excellent at auto-detection and will likely recognize that this is a Vite project. The default settings should be correct, but you can verify them:

-   **Framework Preset:** `Vite`
-   **Build Command:** `vite build` (or `npm run build`)
-   **Output Directory:** `dist`
-   **Install Command:** `npm install`

No environment variables are needed for this project to run.

#### 4. Deploy

1.  Click the **"Deploy"** button.
2.  Vercel will begin the build process, installing dependencies and running the build script. You can monitor the logs in real-time.
3.  Once the deployment is complete (usually in under a minute), you'll see a congratulations screen with a screenshot of your site and a URL to view it live.

That's it! Your portfolio is now live on the web. Vercel will also set up CI/CD for you, meaning every time you push a new commit to the main branch of your Git repository, Vercel will automatically redeploy the site with the latest changes.
