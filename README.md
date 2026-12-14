# MEDCONNECT

Healthcare-themed team/portfolio web application with a React frontend and an Express/MongoDB backend. The repository includes authentication, user, doctor, review and booking API routes; deployment readiness does not establish clinical or payment functionality.

## Technology
React 18, Vite, React Router, Tailwind CSS; Node.js, Express, Mongoose/MongoDB, JWT and bcrypt.

## Run locally
```sh
cd backend
npm ci
# Configure MONGO_URL and JWT_SECRET_KEY in a local, ignored environment file.
npm start
```
In a second terminal:
```sh
cd frontend
npm ci
npm run dev
```
Use `npm run build` and `npm run lint` from frontend. Database-backed routes require valid MongoDB configuration; API root is a liveness check only. Never commit secrets.

## Deployment
- [Vercel demo](https://medconnect-vert.vercel.app) (frontend)
- [API root](https://medconnect-api-six.vercel.app)

Educational demo only. Do not enter real patient, payment or credential data. No claim of production health-care compliance.

## Live API limitations (December 14, 2026)

The API root returns a liveness response. The deployed service currently mounts only authentication routes; other database-backed routes are deliberately omitted on Vercel. MongoDB configuration is not present in the production environment. Account, doctor, review and booking workflows have not been verified live. Configure a dedicated demo database securely before enabling additional routes; do not use real patient data.
