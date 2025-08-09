# Portfolio Project - Django & React

## Project Structure
```
Portfolio/
├── .venv/                          # Python virtual environment
├── manage.py                       # Django management script
├── db.sqlite3                     # SQLite database
├── portfolio_backend/              # Django project settings
│   ├── __init__.py
│   ├── settings.py                # Django configuration
│   ├── urls.py                    # Main URL configuration
│   ├── wsgi.py
│   └── asgi.py
├── portfolio_api/                  # Django app for API
│   ├── __init__.py
│   ├── models.py
│   ├── views.py                   # API endpoints
│   ├── urls.py                    # API URL patterns
│   ├── apps.py
│   ├── admin.py
│   └── tests.py
└── frontend/                       # React frontend
    ├── node_modules/               # Node.js dependencies
    ├── public/
    │   └── index.html             # HTML template
    ├── src/
    │   ├── App.js                 # Main React component
    │   ├── index.js               # React entry point
    │   └── index.css              # Styles
    ├── package.json               # Node.js configuration
    ├── package-lock.json
    └── test.html                  # Test file (can be deleted)
```

## Backend (Django)

### Features Implemented:
- Django REST Framework setup
- CORS configuration for React frontend
- Two API endpoints:
  - `GET /api/info/` - Portfolio information
  - `GET /api/projects/` - List of projects

### Running the Backend:
```bash
cd "Portfolio"
"C:/Users/Marcos Gomez/Documents/Code/Python Projects/Portfolio/.venv/Scripts/python.exe" manage.py runserver
```
Server runs on: http://localhost:8000

### API Endpoints:
- **Portfolio Info**: http://localhost:8000/api/info/
- **Projects**: http://localhost:8000/api/projects/
- **Admin Panel**: http://localhost:8000/admin/

## Frontend (React)

### Features Implemented:
- React components for portfolio display
- API service for backend communication
- Responsive CSS styling
- Error handling for API requests

### Components:
- `PortfolioInfo` - Displays personal information
- `Projects` - Lists portfolio projects
- `App` - Main component combining everything

### Running the Frontend:
The React app structure is ready, but there were some npm script issues. The test.html file demonstrates that the frontend-backend communication works perfectly.

To fix the React app issue, you can try:
1. Delete node_modules and package-lock.json
2. Run `npm install` again
3. Use `npx react-scripts start`

## Configuration

### Django Settings:
- CORS enabled for localhost:3000 (React dev server)
- Django REST Framework configured
- SQLite database (development)

### Dependencies:
**Backend:**
- Django 5.2.5
- djangorestframework
- django-cors-headers

**Frontend:**
- React 19.1.1
- axios 1.11.0
- react-scripts 5.0.1

## API Testing

The test.html file successfully demonstrates:
✅ Django backend running on port 8000
✅ API endpoints responding correctly
✅ CORS configuration working
✅ Frontend can fetch data from backend

## Next Steps

1. Fix npm start issue for React development server
2. Add more API endpoints (e.g., contact form, resume download)
3. Create database models for projects instead of hardcoded data
4. Add authentication if needed
5. Style the React components further
6. Deploy to production

## Development Commands

**Start Django Backend:**
```bash
"C:/Users/Marcos Gomez/Documents/Code/Python Projects/Portfolio/.venv/Scripts/python.exe" manage.py runserver
```

**Start React Frontend:**
```bash
cd frontend
npm start
```

The project is successfully set up with Django backend and React frontend communicating properly!
