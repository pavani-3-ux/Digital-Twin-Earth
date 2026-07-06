http://localhost:5173/
# Digital Twin Earth

Digital Twin Earth is an enterprise React application for planetary monitoring across climate, orbital, aviation, weather, seismic, wildfire, and analytics workflows.

## Tech Stack

- React 19 with JavaScript
- Vite
- React Router DOM
- React Three Fiber, Three.js, and Drei
- Framer Motion
- Axios
- React Icons
- Recharts
- Custom CSS with variables, layout, component, animation, and responsive layers

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Project Structure

- `src/components` contains reusable UI, layout, dashboard, earth, weather, tracker, chart, and widget components.
- `src/pages` contains route-level screens.
- `src/layouts` contains the authenticated enterprise shell.
- `src/context` contains application state for theme, sidebar, and global search.
- `src/hooks` contains reusable React hooks.
- `src/data` contains operational data used by the first increment.
- `src/services` contains API clients and service boundaries.
- `src/styles` contains global CSS architecture.
- `src/utils` contains shared formatters and status utilities.

## Features In This Increment

- Fixed collapsible sidebar with enterprise navigation.
- Top header with breadcrumb, global search, live date and time, notifications, profile, and theme toggle.
- Notification panel with live operational signals.
- Dashboard metrics, animated cards, recent activity, and Recharts telemetry.
- Interactive 3D Earth with texture, clouds, stars, atmosphere, lighting, markers, drag, zoom, and auto rotation.
- Weather, flight, satellite, earthquake, wildfire, analytics, settings, and support routes.

## Deployment

Build the app with `npm run build` and deploy the generated `dist` directory to any static host such as Netlify, Vercel, Azure Static Web Apps, AWS S3 plus CloudFront, or an internal enterprise web server.
