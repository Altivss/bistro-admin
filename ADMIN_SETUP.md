# Customer Feedback Admin Panel

A comprehensive admin dashboard for managing customer feedback, ratings, responses, users, and analytics.

## Features

### 1. Admin Authentication
- Login/Logout
- Forgot Password
- Change Password
- Role-based Access Control
- Roles: Super Admin, Admin, Staff Moderator

### 2. Dashboard
- Overview widgets (Total feedback, average rating, pending feedback, resolved feedback)
- Interactive charts using Chart.js
- Monthly feedback trends
- Ratings distribution
- Category distribution
- Recent submissions

### 3. Feedback Management
- View all feedback with search and filters
- Filter by date, rating, category, status
- View detailed feedback information
- Delete inappropriate feedback
- Archive old feedback
- Status management: Pending, Reviewed, In Progress, Resolved, Rejected

### 4. Rating Management
- View all ratings
- Calculate average ratings
- Identify low ratings
- Filter ratings by service/product
- Rating analysis by category

### 5. Response Management
- Send responses to customers
- Update responses
- Mark as resolved
- Internal admin notes
- Track response history

### 6. User Management
- View all admin users
- Add new users
- Edit user information
- Disable/Enable accounts
- Delete accounts
- Reset passwords
- Manage user roles

### 7. Category Management
- Add feedback categories
- Edit categories
- Delete categories
- Track feedback count per category

### 8. Reports and Analytics
- Generate comprehensive reports
- Export to PDF and Excel
- Monthly analytics
- Yearly analytics
- Most common complaints
- Highest rated service
- Lowest rated department
- Customer satisfaction score

### 9. Notification System
- Real-time notifications
- Email notifications
- New feedback alerts
- Admin notification preferences

### 10. Content Moderation
- Detect spam feedback
- Hide offensive feedback
- Approve/reject submissions

### 11. Audit Logs
- Track admin activities
- Monitor status changes
- Log admin deletions
- Security monitoring
- Accountability tracking

### 12. File/Image Management
- Preview images
- Download attachments
- Delete uploads

### 13. Settings Module
- Change system name
- Manage logo
- Configure email settings
- Set rating scale
- Maintenance mode

### 14. QR Code Management
- Generate QR codes
- QR per branch/service
- Scan-to-feedback system
- Download QR codes

## Installation

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Setup

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Configure `.env` with your backend API URL:
```
VITE_API_URL=http://localhost:8000/api
```

4. Start development server:
```bash
npm run dev
```

5. Build for production:
```bash
npm run build
```

## Technology Stack

- **React 19** - UI framework
- **React Router** - Client-side routing
- **Zustand** - State management
- **Tailwind CSS** - Styling
- **Chart.js & Recharts** - Data visualization
- **Lucide React** - Icons
- **Axios** - HTTP client
- **QR Code** - QR code generation
- **Vite** - Build tool

## Project Structure

```
admin/
├── src/
│   ├── components/       # Reusable UI components
│   ├── layouts/          # Layout components
│   ├── pages/            # Page components
│   ├── store/            # Zustand stores (auth, data)
│   ├── services/         # API service
│   ├── utils/            # Utility functions
│   ├── hooks/            # Custom hooks
│   ├── App.jsx           # Main app with routing
│   ├── main.jsx          # Entry point
│   ├── index.css         # Global styles
│   └── App.css           # App styles
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── index.html
```

## Default Credentials (Demo)

- Email: `admin@example.com`
- Password: `password`

## API Integration

The admin panel communicates with the backend API. Update the API service in `src/services/api.js` with your backend endpoints.

### Key API Endpoints

- `/auth/login` - Admin login
- `/feedback` - Feedback management
- `/ratings` - Rating analytics
- `/users` - User management
- `/categories` - Category management
- `/reports` - Analytics and reports
- `/settings` - System settings

## Routing

- `/login` - Admin login page
- `/admin/dashboard` - Main dashboard
- `/admin/feedback` - Feedback management
- `/admin/ratings` - Rating analytics
- `/admin/responses` - Response management
- `/admin/users` - User management
- `/admin/categories` - Category management
- `/admin/reports` - Reports and analytics
- `/admin/notifications` - Notifications
- `/admin/audit-logs` - Audit logs
- `/admin/qr-codes` - QR code management
- `/admin/settings` - System settings

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
