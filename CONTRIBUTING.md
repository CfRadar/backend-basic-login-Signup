# Contributing to WebOS Starter

Thank you for your interest in contributing to WebOS Starter! We welcome beginners and students who want to learn open-source development.

This guide explains how to set up the project and submit your first pull request.

## 1. Prerequisites

Before contributing, make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (comes with Node.js)
- [Git](https://git-scm.com/)
- [GitHub account](https://github.com/)
- [Visual Studio Code](https://code.visualstudio.com/) (recommended)

## 2. Fork the Repository

1. Visit the original repository on GitHub.
2. Click the **Fork** button.
3. Create a fork under your GitHub account.

## 3. Clone Your Fork

Open your terminal and run:

```bash
git clone https://github.com/YOUR-USERNAME/backend-basic-login-Signup.git
```

Move into the project directory:

```bash
cd backend-basic-login-Signup
```

Replace `YOUR-USERNAME` with your GitHub username.

## 4. Add the Original Repository

Add the original repository as the upstream remote:

```bash
git remote add upstream https://github.com/CfRadar/backend-basic-login-Signup.git
```

Check your remotes:

```bash
git remote -v
```

## 5. Create a New Branch

Create a separate branch for your contribution:

```bash
git checkout -b docs/add-contributing-guide
```

Use a meaningful branch name related to your changes.

## 6. Install Dependencies

Install backend dependencies from the project root:

```bash
npm install
```

Install frontend dependencies:

```bash
cd frontend
npm install
cd ..
```

## 7. Make and Check Your Changes

1. Open the project in Visual Studio Code.
2. Make your changes.
3. Save your files.
4. Review your changes before committing.

To check the frontend build, run:

```bash
cd frontend
npm run build
cd ..
```

The backend currently does not have an automated test script configured in `package.json`.

## 8. Commit Your Changes

Check which files have changed:

```bash
git status
```

Stage your changes:

```bash
git add .
```

Commit your changes with a meaningful message:

```bash
git commit -m "docs: describe your changes"
```

## 9. Push Your Branch

Push your branch to your fork:

```bash
git push origin your-branch-name
```

Replace `your-branch-name` with the branch you created.

## 10. Open a Pull Request

1. Visit your fork on GitHub.
2. Click **Compare & pull request**.
3. Make sure the base repository is the original repository.
4. Select the appropriate base and compare branches.
5. Add a clear title and description.
6. Submit your pull request.

If your contribution fixes an issue, reference it in the PR description:

```text
Closes #issue-number
```

## 11. After Submitting