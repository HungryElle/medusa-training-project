========================================================================
MEDUSA TRAINING PROJECT - CUSTOM COMMERCE PLATFORM
========================================================================

1. PROJECT OVERVIEW
-------------------
This project is a customized e-commerce solution built using the Medusa 2.0 
framework. It implements a three-sided marketplace logic supporting 
Customers, Restaurants/Vendors, and Drivers. 

Key customizations include:
- Custom API routes for handling specialized product uploads.
- Medusa Workflows for file management and line-item creation.
- A Next.js frontend integrated via the Medusa JS SDK.

2. TECH STACK
-------------
- Backend: Medusa v2.0 (Node.js/TypeScript)
- Database: PostgreSQL
- Cache: Redis
- File Storage: Local/S3 (via uploadFilesWorkflow)
- Frontend: Next.js (App Router)
- CSS: Tailwind CSS

3. CORE FEATURES
----------------
- Custom Product Uploads: Allows users to attach design files (via FormData) 
  directly to cart line items.
- Advanced Metadata: Stores design preview URLs and file IDs within 
  cart item metadata for fulfillment tracking.
- Medusa Workflows: Automated backend logic for handling file uploads 
  and cart updates atomically.
- Multer Integration: Specialized middleware for parsing multipart 
  form data in custom store routes.

4. GETTING STARTED (BACKEND)
----------------------------
Prerequisites: Node.js v18+, PostgreSQL, Redis.

1. Install dependencies:
   npm install

2. Configure environment variables (.env):
   - DATABASE_URL: PostgreSQL connection string.
   - REDIS_URL: Redis connection string.
   - STORE_CORS: Frontend URL (e.g., http://localhost:8000).

3. Run migrations and seed data:
   npx medusa db:migrate
   npx medusa db:seed

4. Start the server:
   npm run dev

5. GETTING STARTED (FRONTEND)
-----------------------------
1. Navigate to the storefront directory.
2. Install dependencies: 
   npm install
3. Configure .env.local:
   - NEXT_PUBLIC_MEDUSA_URL: http://localhost:9000
4. Run the development server:
   npm run dev

6. GETTING STARTED (ADMIN FRONTEND - CUSTOM PAGE)
---------------------------
1. Go to admin frontend directory
2. Install dependencies: 
   npm install
3. Configure .env.local:
   - NEXT_PUBLIC_MEDUSA_URL: http://localhost:3000
4. Run the development server:
   npm run dev

7. CUSTOM API IMPLEMENTATION
----------------------------
Endpoint: POST /store/carts/:id/line-items-custom-upload
Description: Handles custom product additions with file attachments.
Headers: Requires 'Authorization: Bearer <token>'
Payload: FormData containing 'variant_id', 'quantity', and 'files'.

Note: 'bodyParser: false' must be set in middlewares.ts to allow 
Multer to process the file stream.

8. LICENSE
----------
This project is for training and educational purposes.
========================================================================
