# Connect Hub (Amitié)

A small social app built with React and Redux Toolkit. People sign up, add friends, publish posts with photos and like each other's posts.

> This is a front-end demo. Accounts, friendships and posts are stored in the browser with `redux-persist`, so everyone shares one browser. Passwords are saved only as salted hashes, but this is not a substitute for server-side authentication. Only image uploads use a server.

## Features

- Sign up, sign in and sign out, with form validation and guarded routes
- Send, accept and reject friend requests
- Publish posts with up to eight images
- A feed of your own and your friends' posts, newest first, with likes
- Responsive layout

## Tech stack

| Area | Tools |
|---|---|
| UI | React 18, MUI 5, Ant Design 5, Sass |
| State | Redux Toolkit, redux-persist |
| Routing | React Router 7 |
| Upload server | Express 4, Multer 2 |
| Tests | Jest, Node.js test runner |

## Getting started

Requires Node.js 20 or later.

```bash
git clone https://github.com/rimple-chaudhary/connect-hub.git
cd connect-hub
npm install
npm run dev
```

`npm run dev` starts the app at <http://localhost:3000> and the upload server at <http://localhost:5000>. To try the friends features, sign up with two different email addresses in the same browser.

| Command | Purpose |
|---|---|
| `npm run dev` | Run the app and the upload server together |
| `npm start` | Run the app only. Posts without images still work. |
| `npm run server` | Run the upload server only |
| `npm test` | Test the state logic and password hashing in watch mode |
| `npm run test:server` | Test the upload server |
| `npm run build` | Create a production build in `build/` |

### Configuration

The defaults work for local development. To change the upload address, copy `.env.example` to `.env`.

| Variable | Used by | Default |
|---|---|---|
| `REACT_APP_API_URL` | App, from `.env` | `http://localhost:5000` |
| `PORT` | Upload server, from the shell | `5000` |
| `CLIENT_ORIGIN` | Upload server, from the shell | `http://localhost:3000` |

## Structure

```
server/
├── app.js              # Express app: upload and serve images
└── index.js            # Starts the server
src/
├── components/         # Auth form, dashboard, feed, people, navigation
├── constants/          # Messages and the password pattern
├── lib/                # Image upload and password hashing
├── redux/
│   ├── slice/          # Auth, friends and posts: reducers and selectors
│   └── store.js        # Store and persistence
└── routes/Routes.js    # Route guards
```

- **State:** each slice owns its data and exports the selectors that components use. The feed is derived from posts and accepted friendships, so it is never stored twice.
- **Uploads:** the server accepts only JPEG, PNG, GIF and WebP files of up to 5 MB. It names files itself, and accepts browser requests only from the app's origin.

## Author

Rimple Chaudhary · [GitHub](https://github.com/rimple-chaudhary) · [Portfolio](https://www.rimple-chaudhary.dev)
