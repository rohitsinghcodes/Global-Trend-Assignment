# Task Management Web Application

A simple **Task Management Web Application** built with **Django (DRF)** for the backend and **HTML, CSS, and JavaScript** for the frontend.  
Users can **create, view, update, and delete tasks**. This project demonstrates CRUD operations, REST API integration, and basic frontend-backend interaction.

---

## **Features**

- Create new tasks with title, description, and status (Pending / In Progress / Completed)
- View all tasks in a responsive table
- Edit or update existing tasks
- Delete tasks
- Backend powered by **Django REST Framework**
- Frontend interacts with API using **JavaScript fetch**

---

## **Tech Stack**

| Layer | Technology |
|-------|------------|
| Frontend | HTML, CSS, JavaScript |
| Backend | Django, Django REST Framework |
| Database | SQLite |
| Others       | django-cors-headers (For frontend outside Django) |

---

## **Project Structure**
```text
task-manager/         
├── backend/              
│   ├── manage.py
│   ├── db.sqlite3
│   ├── taskmanager/
│   │   ├── settings.py
│   │   └── ...
│   └── tasks/          
│       ├── models.py
│       ├── views.py
│       ├── serializers.py
├── frontend/            
│   ├── index.html
│   ├── style.css
│   └── app.js
├── README.md
├── .gitignore
```

## Installation & Setup

### Step 1: Clone the Repository**

```bash
git clone https://github.com/rohitsinghcodes/Global-Trend-Assignment.git
cd Global-Trend-Assignment
```
### Step 2: Setup Backend

Go to the backend folder:
```bash
cd backend
```

Create a Python virtual environment:
```bash
python -m venv venv
```

Activate the virtual environment:

Windows:
```bash
venv\Scripts\activate
```

Linux / Mac:
```bash
source venv/bin/activate
```

Install Depencency
```bash
pip install django djangorestframework django-cors-headers
```

### Step 3: Run Backend Migrations
```bash
python manage.py makemigrations
python manage.py migrate
```

### Step 4: Run the Backend Server
```bash
python manage.py runserver
```

### Step 5: Setup Frontend

1. **Open the Frontend:** Open the `frontend/index.html` file in your preferred web browser.
2. **Backend Status:** Ensure your Django development server is currently running (usually at `http://127.0.0.1:8000`).

> [!IMPORTANT]  
> The frontend JavaScript is configured to communicate with your API via:  
> `const apiUrl = 'http://127.0.0.1:8000/api/tasks/';`

---

### Step 6: Application Workflow (CRUD)

The application handles data through the following flow between the Frontend (JavaScript) and the Backend (Django REST Framework):

| Action | Frontend Interaction | HTTP Method | Backend Result |
| :--- | :--- | :--- | :--- |
| **Create** | Fill form + Click Submit | `POST` | Task is saved to the database. |
| **Read** | Page load / Refresh | `GET` | Fetches all tasks to display in the table. |
| **Update** | Click Edit + Click Update | `PUT` | Updates existing task details. |
| **Delete** | Click Delete button | `DELETE` | Task is removed from the database. |

#### Detailed Logic Flow:

* **Add Task:** User fills the form → JS sends a `POST` request → Django saves the task → Frontend table refreshes to show the new entry.
* **View Tasks:** On page load → JS sends a `GET` request → Backend returns a JSON list of tasks → JS dynamically builds the table rows.
* **Edit Task:** User clicks **Edit** → Form fields are populated with task data → User clicks **Update** → JS sends a `PUT` request → Backend updates the record → Table refreshes.
* **Delete Task:** User clicks **Delete** → JS sends a `DELETE` request → Backend removes the record → Frontend removes the row from the table.