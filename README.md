# GitHub Profile Explorer

A React app for searching GitHub users and exploring their public profiles and repositories.

## Features

- Search for a GitHub username and preview the matching profile.
- View profile details, including bio, followers, following, and public repository count.
- Browse public repositories with descriptions, languages, stars, and forks.
- See loading and error messages for missing users and GitHub API limits.
- Navigate between Home, Profile, and About pages.

## Run locally

Requirements: Node.js and npm.

```sh
cd profile-explorer
npm install
npm run dev
```

Open the local address printed by Vite. The app uses the public GitHub REST API and does not require an API key for basic use. GitHub may limit unauthenticated requests.

## Other commands

```sh
npm run build   # Create a production build
npm run lint    # Check the source with ESLint
npm run preview # Preview the production build
```

## Project structure

```text
profile-explorer/
└── src/
    ├── Component/       # Loading and error components
    ├── Layout/           # Shared page layout
    ├── Nav/              # Navigation bar
    ├── Pages/            # Home, About, and Profile pages
    ├── conifg/           # Route configuration
    ├── App.jsx
    └── main.jsx
```
