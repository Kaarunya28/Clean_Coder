# 📝 ToDo App

A full-stack ToDo application that allows users to create, edit, delete, and manage daily tasks. Built with a modern tech stack including React, Tailwind CSS, Express.js, and PostgreSQL.

---

## 🚀 Technologies Used

### Frontend:
- **React** (with Vite)
- **Tailwind CSS** for styling
- **Axios** for API requests

### Backend:
- **Node.js** + **Express**
- **PostgreSQL** as the database

---

## 🛠️ Getting Started

Follow the steps below to set up the project locally:

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/todo-app.git
cd todo-app
2. Backend Setup (server)
bash
Copy code
cd server
npm install
cp .env.example .env     # Create your environment file
npm run dev              # Starts the server on PORT 4000
3. Frontend Setup (client)
bash
Copy code
cd ../client
npm install
cp .env.example .env     # Create your frontend env file
npm run dev              # Starts the frontend on PORT 5173 (default Vite)
🌐 Environment Variables
Backend (server/.env.example)
env
Copy code
PORT=4000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_db_password
DB_NAME=todo_db
JWT_SECRET=your_jwt_secret
Frontend (client/.env.example)
env
Copy code
VITE_BASE_URL=http://localhost:4000/api/tasks
📁 Project Structure
bash
Copy code
todo-app/
├── client/     # React frontend (Vite)
│   ├── .env.example
│   └── src/
├── server/     # Express backend
│   ├── .env.example
│   └── routes/
└── README.md
✅ Features
Add new tasks

Edit existing tasks

Delete tasks

Mark tasks as completed

Responsive UI with Tailwind

📄 License
This project is licensed under the MIT License.

🙋‍♀️ Contributions
Feel free to fork the repo, raise issues, or submit pull requests!

python
Copy code

---

✅ You're good to go — paste this into `todo-app/README.md`, commit, and push to GitHub.

Let me know if you'd like a `.env.example` file automatically created and filled for both `client/` and `server/`, or badges added to the top.
