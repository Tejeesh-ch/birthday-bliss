

# 🎂 Birthday Bliss

### A Full-Stack Digital Birthday Invitation Platform

Birthday Bliss is an interactive digital birthday invitation website that allows guests to explore event details, view a live countdown, register their attendance, and access the event location.

It also includes administrator-protected event settings, allowing event information to be updated without changing the source code.

## 🌐 Live Demo

**Visit the Website:** https://birthday-bliss-q3k3.onrender.com

**GitHub Repository:** https://github.com/Tejeesh-ch/birthday-bliss

## ✨ Features

- **Digital Invitation:** A beautifully designed birthday invitation website.
- **Dynamic Event Settings:** Update the birthday person's name, date, time, venue, address, and message.
- **Admin Protection:** Password-protected access to event settings.
- **Live Countdown:** Displays the time remaining until the event.
- **Guest Registration:** Allows guests to register with their name and email.
- **Location Integration:** Displays event location information and map access.
- **Responsive Design:** Designed for desktop and mobile screens.
- **Online Deployment:** Hosted using Render.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Interactive functionality |
| Node.js | Backend runtime |
| Express.js | Backend API |
| SQLite | Database |
| better-sqlite3 | Database integration |
| Git & GitHub | Version control |
| Render | Deployment |

## 📂 Project Structure

```text
birthday-bliss/
│
├── backend/
│   ├── database.js
│   └── server.js
│
├── index.html
├── style.css
├── script.js
├── package.json
├── package-lock.json
├── README.md
├── LICENSE
└── .gitignore
```

The SQLite database file is created by the backend when required.

## ⚙️ Run Locally

Follow these steps to run the project on your computer.

**1. Clone the repository**

```bash
git clone https://github.com/Tejeesh-ch/birthday-bliss.git
```

**2. Open the project folder**

```bash
cd birthday-bliss
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure the administrator key**

In Windows PowerShell, set your own private key:

```powershell
$env:ADMIN_KEY="your-private-admin-key"
```

**5. Start the application**

```bash
npm run start
```

**6. Open the website**

```text
http://localhost:3000
```

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Port used by the server |
| `ADMIN_KEY` | Private key used for administrator access |

Never publish real administrator keys or other secrets in a public repository.

## 🚀 Deployment

The application is deployed using Render.

The deployment uses:

- Build Command: `npm install`
- Start Command: `npm run start`

**Note:** The current SQLite setup may require persistent storage to retain database information across certain hosting restarts or redeployments.

## 🔮 Future Improvements

- Integration with a managed cloud database.
- Improved administrator authentication.
- Automated guest confirmation emails.
- Guest list management dashboard.
- Automated backend testing.

## 👨‍💻 Author

**Tejeesh Ch**

GitHub: [Tejeesh-ch](https://github.com/Tejeesh-ch)

---

*Built as a full-stack web development project to explore frontend development, backend APIs, database integration, and deployment.*

