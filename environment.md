# Environment Variables for Development

For local development, you can set these environment variables:

## Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Backend (server/config.js already handles these)
```env
NODE_ENV=development
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
DB_PATH=./database/taskflow.db
FRONTEND_URL=http://localhost:3000
```

The backend config.js file already provides defaults for development, so no additional env file is needed for local testing.

## Testing Locally

1. **Start Backend** (in server directory):
   ```bash
   cd server
   npm run dev
   ```

2. **Start Frontend** (in project root):
   ```bash
   npm run dev
   ```

3. **Test Authentication**:
   - Visit http://localhost:3000
   - Should redirect to /auth
   - Create account or login
   - Should redirect to main app
