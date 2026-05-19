# Lavine Store — Food Delivery App

## What This Is
A complete food delivery platform with three user roles: Customer, Restaurant, and Rider.

## Tech Stack
- **Backend**: Python + Django + Django REST Framework
- **Frontend**: React Native + Expo
- **Database**: SQLite (development) / PostgreSQL (production)

## Project Structure
avine-store/
├── backend/ # Django API server
│ ├── accounts/ # User model & authentication
│ ├── restaurants/ # Restaurant, categories, menu items
│ ├── orders/ # Order management
│ ├── delivery/ # Rider assignment & tracking
│ └── core/ # Settings & URL routing
└── frontend/ # React Native + Expo app
└── src/
├── screens/ # Customer, Restaurant, Rider interfaces
├── context/ # Authentication state management
└── services/ # API connection layer

text

## How to Run Backend
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install django djangorestframework django-cors-headers channels redis Pillow
python manage.py migrate
python manage.py runserver 0.0.0.0:8000
How to Run Frontend
bash
cd frontend
npm install
npx expo start
Scan QR code with Expo Go app, or press 'w' for web browser.

API Endpoints
POST /api/auth/register/ — Create account

POST /api/auth/login/ — Login, get token

GET /api/restaurants/ — List restaurants

GET /api/restaurants/{id}/menu/ — Get menu

POST /api/orders/ — Place order

POST /api/orders/{id}/update_status/ — Update order

POST /api/delivery/{id}/update_location/ — Rider GPS update

Default Admin
Username: vinnius
Password: vinnius123
(Change immediately in production)

Built by Vinnius Mbuthia
Contact: techglobal824@gmail.com
