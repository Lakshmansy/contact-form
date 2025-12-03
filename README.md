# Contact API - Express with Firestore

A RESTful API built with Express.js and TypeScript for managing contact form submissions, storing data in Firebase Firestore.

## Features

- ✅ **POST /api/contacts** - Create new contact entries
- ✅ **GET /api/contacts** - Retrieve all contacts
- ✅ TypeScript support with strict type checking
- ✅ Firebase Firestore integration
- ✅ Input validation
- ✅ Error handling
- ✅ CORS enabled
- ✅ Security headers with Helmet
- ✅ Request logging with Morgan

## Contact Interface

```typescript
interface Contact {
  host: string;       // Required: Host/domain
  name: string;       // Required: Contact name
  phone?: string;     // Optional: Phone number
  email?: string;     // Optional: Email address
  message?: string;   // Optional: Message content
}
```

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_COLLECTION_NAME=contacts
```

### 3. Firebase Authentication

For **local development**, you need to set up Firebase credentials:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to Project Settings → Service Accounts
4. Click "Generate New Private Key"
5. Save the JSON file securely
6. Set the environment variable:

```bash
# Windows
set GOOGLE_APPLICATION_CREDENTIALS=path\to\serviceAccountKey.json

# Linux/Mac
export GOOGLE_APPLICATION_CREDENTIALS=path/to/serviceAccountKey.json
```

For **production** (Cloud Functions, App Hosting, GCE), credentials are automatically provided.

## Running the Server

### Development Mode

```bash
npm run dev
```

This uses `nodemon` and `ts-node` for hot-reloading during development.

### Production Mode

```bash
# Build TypeScript to JavaScript
npm run build

# Run the built server
npm start
```

## API Endpoints

### Health Check
```
GET /health
```

**Response:**
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2025-12-03T08:26:05.000Z"
}
```

### Create Contact
```
POST /api/contacts
Content-Type: application/json
```

**Request Body:**
```json
{
  "host": "example.com",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "message": "Hello, I'd like to get in touch!"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Contact saved successfully",
  "data": {
    "id": "auto-generated-firestore-id",
    "host": "example.com",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "message": "Hello, I'd like to get in touch!",
    "createdAt": "2025-12-03T08:26:05.000Z"
  }
}
```

**Validation Rules:**
- `host` and `name` are required
- At least one contact method (`email` or `phone`) must be provided

**Error Response (400):**
```json
{
  "success": false,
  "error": "Missing required fields: host and name are required"
}
```

### Get All Contacts
```
GET /api/contacts
```

**Success Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": "doc-id-1",
      "host": "example.com",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2025-12-03T08:26:05.000Z"
    },
    {
      "id": "doc-id-2",
      "host": "another.com",
      "name": "Jane Smith",
      "phone": "+9876543210",
      "createdAt": "2025-12-03T08:30:00.000Z"
    }
  ]
}
```

## Testing with cURL

### Create a contact:
```bash
curl -X POST http://localhost:3000/api/contacts \
  -H "Content-Type: application/json" \
  -d '{
    "host": "example.com",
    "name": "John Doe",
    "email": "john@example.com",
    "message": "Test message"
  }'
```

### Get all contacts:
```bash
curl http://localhost:3000/api/contacts
```

## Project Structure

```
contact-api-express/
├── src/
│   ├── config/
│   │   └── firebase.ts       # Firebase initialization
│   ├── routes/
│   │   └── contact.routes.ts # Contact API routes
│   ├── types/
│   │   └── contact.ts        # Contact interface
│   └── index.ts              # Main server file
├── .env                      # Environment variables (create this)
├── .env.example              # Example environment file
├── package.json
├── tsconfig.json
└── README.md
```

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js 5.x
- **Language:** TypeScript
- **Database:** Firebase Firestore
- **Security:** Helmet
- **CORS:** cors
- **Logging:** morgan
- **Dev Tools:** nodemon, ts-node

## License

ISC
