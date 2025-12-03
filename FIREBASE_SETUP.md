# Firebase Setup for Local Development

Your Contact API is **running successfully** ✅ but needs Firebase credentials to connect to Firestore.

## Quick Setup Steps

### 1. Download Firebase Service Account Key

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **website-hosting-25**
3. Click the ⚙️ gear icon → **Project Settings**
4. Go to the **Service Accounts** tab
5. Click **Generate New Private Key**
6. Save the downloaded JSON file as `website-hosting-25-firebase.json` in your project root

### 2. Set Environment Variable

**Option A: Set in PowerShell (Current Session)**
```powershell
$env:GOOGLE_APPLICATION_CREDENTIALS="c:\Users\Laksh\web-applications\contact-api-express\website-hosting-25-firebase.json"
```

**Option B: Set Permanently (System Environment)**
```powershell
# Run PowerShell as Administrator
[System.Environment]::SetEnvironmentVariable('GOOGLE_APPLICATION_CREDENTIALS', 'c:\Users\Laksh\web-applications\contact-api-express\website-hosting-25-firebase.json', 'User')
```

After setting, **restart your terminal** and run:
```bash
npm run dev
```

### 3. Test the API

Once credentials are set, run:
```powershell
.\test-api.ps1
```

## Alternative: Update .env File

You can also add the credentials path to your `.env` file:
```env
PORT=3000
FIREBASE_PROJECT_ID=website-hosting-25
FIREBASE_COLLECTION_NAME=contacts
GOOGLE_APPLICATION_CREDENTIALS=c:\Users\Laksh\web-applications\contact-api-express\website-hosting-25-firebase.json
```

Then update [src/config/firebase.ts](file:///c:/Users/Laksh/web-applications/contact-api-express/src/config/firebase.ts) to use it:
```typescript
initializeApp({
  projectId: process.env.FIREBASE_PROJECT_ID,
  credential: cert(process.env.GOOGLE_APPLICATION_CREDENTIALS),
});
```

## Production Deployment

> [!NOTE]
> When deployed to **Firebase App Hosting** or **Cloud Functions**, credentials are automatically provided. No manual setup needed!

## Verify Setup

Once configured, you should see a successful response:
```json
{
  "success": true,
  "message": "Contact saved successfully",
  "data": {
    "id": "auto-generated-firestore-id",
    "host": "example.com",
    "name": "Test User",
    "email": "test@example.com",
    "message": "Test message from PowerShell",
    "createdAt": "2025-12-03T11:49:15.000Z"
  }
}
```
