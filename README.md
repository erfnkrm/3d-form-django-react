# 3D Form Django React Project

A full-stack web application built with Django REST Framework backend and React frontend, featuring 3D form capabilities and secure token-based authentication.

## Features

- Django REST Framework API backend
- React frontend integration
- Token-based authentication
- Secure environment variable configuration
- SQLite database (development)
- Static file serving with Vite integration

## Technologies Used

- **Backend**: Django 5.2.6, Django REST Framework
- **Frontend**: React (with Vite build system)
- **Database**: SQLite (development)
- **Authentication**: Token-based authentication
- **Environment**: Python-dotenv for configuration management

## Setup Instructions

### Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd 3d-form-django-react
   ```

2. **Create and activate virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Environment Configuration**
   ```bash
   cp .env.example .env
   # Edit .env file with your actual values
   ```

5. **Run database migrations**
   ```bash
   python manage.py migrate
   ```

6. **Create superuser (optional)**
   ```bash
   python manage.py createsuperuser
   ```

7. **Install frontend dependencies**
   ```bash
   cd 3d_react_form
   npm install
   ```

8. **Build frontend assets**
   ```bash
   npm run build
   ```

### Running the Application

1. **Start Django development server**
   ```bash
   python manage.py runserver
   ```

2. **For frontend development (in separate terminal)**
   ```bash
   cd 3d_react_form
   npm run dev
   ```

The application will be available at `http://localhost:8000`

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# API Tokens
PUBLIC_API_TOKEN=your-public-api-token
FORM_AUTH_TOKEN=your-form-auth-token

# Add other environment-specific variables as needed
```

## API Endpoints

The application provides REST API endpoints with token authentication. Access the API documentation at `/api/` when the server is running.

## Project Structure

```
3d-form-django-react/
├── api/                    # Django API app
├── frontend/              # Frontend app
├── 3d_react_form/         # Vite/React build directory
├── 3d_django_backend/     # Django project settings
├── static/               # Static files
├── .env                  # Environment variables (not in git)
├── .env.example          # Environment variables template
├── requirements.txt      # Python dependencies
└── manage.py            # Django management script
```

## Security Features

- Environment variables for sensitive data
- Token-based API authentication
- CSRF protection
- Secure static file serving

## Development

This project demonstrates:
- Full-stack development with Django and React
- RESTful API design
- Token authentication implementation
- Environment configuration management
- Modern frontend build tools integration

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is for portfolio demonstration purposes.