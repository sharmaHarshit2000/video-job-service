# Video Generation Job Service

GitHub Repository: [https://github.com/sharmaHarshit2000/video-job-service](https://github.com/sharmaHarshit2000/video-job-service)

A simple backend service to manage "video generation jobs." Users can upload a product image, choose a template, and create a job entry.

---

## Features

### 1. Create a job  
**POST /jobs**  

Request body example:

```json
{
  "productImageUrl": "https://example.com/shoe.png",
  "template": "zoom_in"
}
```

Stores:
- `productImageUrl`
- `template`
- `status = "pending"`
- `createdAt` and `updatedAt`

Response example:

```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "productImageUrl": "https://example.com/shoe.png",
    "template": "zoom_in",
    "status": "pending",
    "createdAt": "2025-12-05T00:00:00.000Z",
    "updatedAt": "2025-12-05T00:00:00.000Z"
  }
}
```

### 2. Fetch a job by ID  
**GET /jobs/:id**  
Returns the job object or 404 if not found.

### 3. List all jobs  
**GET /jobs**  
Returns all jobs sorted by latest first.

### 4. Update job status (Optional Bonus)  
**PATCH /jobs/:id**  

Request body example:

```json
{
  "status": "completed"
}
```

Allowed values:
- `pending`
- `processing`
- `completed`
- `failed`

### 5. Delete a job  
**DELETE /jobs/:id**  
Deletes a job by ID and returns a success message.

---

## Tech Stack
- Node.js
- Express
- In-memory storage (no database)

---

## Folder Structure

```
video-job-service/
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── controllers/
│   │   └── jobs.controller.ts
│   ├── store/
│   │   └── jobs.store.ts
│   ├── routes/
│   │   └── jobs.routes.ts
│   ├── middleware/
│   │   ├── error.middleware.ts
│   │   └── logger.ts
│   └── utils/
│       └── asyncHandler.ts
├── tests/
│   └── jobs.test.ts
├── package.json
├── tsconfig.json
├── README.md
└── postman_collection.json
```

---

## Install & Run

Clone the repository:

```bash
git clone https://github.com/sharmaHarshit2000/video-job-service.git
cd video-job-service
```

Install dependencies:

```bash
npm install
```

Run the server in development mode (hot reload using nodemon):

```bash
npm run dev
```

Or build and start the production server:

```bash
npm run build
npm start
```

Server will run on: `http://localhost:3000`

---

## Testing

Run the test suite:

```bash
npm run test
```

---

## Postman

Import the `postman_collection.json` in Postman to test all endpoints.  
Set the `jobId` variable when required for GET, PATCH, and DELETE requests.

