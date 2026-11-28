# Serenova Music School Management System 🎵

*Where every note meets its soul.*

**Live Website:** https://yatika-maheshwari.github.io/Music-School-Management/

**GitHub Repository:** https://github.com/yatika-maheshwari/Music-School-Management

---

## About the Project

Serenova is a website for managing a music school. It keeps information about courses, teachers, students, class bookings, schedules and reports in one place.

Many music schools use registers or spreadsheets for this work. That can cause repeated entries, missed updates and confusion about which class requests are approved. Serenova solves this with a simple website that is easy to use.

This is a front-end project made with HTML, CSS and JavaScript. It has no backend or database, so the data shown in the tables is sample (demo) data.

---

## Objectives

1. Make one website to manage the music school.
2. Keep student, teacher and course details organized.
3. Give registration and login with a role (Student, Teacher, Administrator).
4. Allow adding, editing and deleting records.
5. Allow class booking with status tracking.
6. Make searching and filtering easy.
7. Give dashboards and reports.
8. Make the website work on different screen sizes.

---

## User Roles

| Role | What they can do |
|---|---|
| Student | See courses, book classes, check booking status |
| Teacher | See class requests, approve or reject them, view schedule |
| Administrator | Manage students, teachers and courses, view reports |

---

## Pages in the Website

| Page | File | What it does |
|---|---|---|
| Home | index.html | Introduction, featured courses, about, roles, contact |
| Courses | courses.html | List of courses with filters, search and an add form |
| Teachers | teachers.html | List of teachers with filters, search and an add form |
| Students | students.html | List of students with filters, search, edit, delete and an add form |
| Bookings | Bookings.html | Book a class, view bookings, change status |
| Dashboard | Dashboard.html | Separate sections for Student, Teacher and Administrator |
| Schedule | schedule.html | Weekly timetable and upcoming classes |
| Reports | Reports.html | Booking numbers by status and by course, with a print button |
| Login | login.html | Log in with email, password and role |
| Register | register.html | Create a new account |

---

## Main Features

### Courses
Shows the course name, instrument, level, teacher, fee and seats. The courses are Guitar, Piano, Violin, Drums and Vocals. You can filter by level and instrument.

### Teachers
Shows the teacher name, instrument, experience, phone number and status (Active or Inactive).

### Students
Shows the student name, email, course and status. Records can be searched, edited and deleted.

### Bookings
The student chooses a name, course, date, time and optional notes. The booking then appears in the table with a status.

| Status | Meaning |
|---|---|
| Pending | Waiting for approval |
| Approved | Accepted |
| Rejected | Declined |
| Completed | Class is done |
| Cancelled | Booking was cancelled |

You can search bookings by course and filter them by status.

### Dashboard
- **Student:** booking count, next class and recent messages.
- **Teacher:** pending requests and class requests with Approve and Reject buttons.
- **Administrator:** total students, teachers, courses and bookings, plus the latest bookings.

### Schedule
A weekly table (Monday to Saturday) showing booked classes and free slots.

### Reports
Shows total bookings, most booked courses, and how many bookings are in each status. The report can be printed.

---

## Login and Registration

- The registration form takes name, email, password, confirm password and role.
- JavaScript checks the form before saving (for example, both passwords must match).
- Registered users are saved in the browser using **local storage**.
- After registering, the user goes to the login page.
- The login page checks email, password and role.
- **Remember me** decides where the login is saved:
  - Checked: local storage (stays after closing the browser)
  - Not checked: session storage (removed when the tab is closed)

Note: this is only for demonstration. Real websites need a backend to store passwords safely.

---

## Technologies Used

| Technology | Use |
|---|---|
| HTML5 | Structure of the pages |
| CSS3 | Layout, colours, fonts and responsive design |
| JavaScript | Form validation, search, filters and buttons |
| Local Storage | Saves registered users |
| Session Storage | Saves the current login session |
| SVG | Logos and instrument pictures |

---

## Code Examples

**Choosing local storage or session storage (Remember me)**

```javascript
if (rememberMe.checked) {
  localStorage.setItem("currentUser", email);
} else {
  sessionStorage.setItem("currentUser", email);
}
```

**Checking that passwords match**

```javascript
if (password !== confirmPassword) {
  alert("Passwords do not match");
  return;
}
```

---

## Project Files

```text
Music-School-Management/
├── index.html
├── courses.html
├── teachers.html
├── students.html
├── Bookings.html
├── Dashboard.html
├── schedule.html
├── Reports.html
├── login.html
├── register.html
├── project.css
├── style.css
├── style3.css
├── app.js
├── script.js
├── logo-full.svg
├── logo-light.svg
├── logo-mark.svg
├── hero.svg
├── about.svg
├── guitar.svg
├── piano.svg
├── drums.svg
├── violin.svg
├── vocals.svg
└── README.md
```

- **HTML files:** one for each page.
- **CSS files:** design of the pages.
- **script.js:** registration and login.
- **app.js:** other page features like search and filters.
- **SVG files:** logos and pictures.

---

## How to Run

1. Download or clone the project:
   ```bash
   git clone https://github.com/yatika-maheshwari/Music-School-Management.git
   ```
2. Open the folder in Visual Studio Code.
3. Open `index.html` with the Live Server extension (or just double-click it).

No other installation is needed.

---

## Limitations

- Data is not saved permanently because there is no database.
- Login works only in the browser and is not secure.
- Dashboard and report numbers are sample data.

## Future Improvements

1. Add a database and backend.
2. Add secure login.
3. Send email when a booking is approved or rejected.
4. Make reports using real booking data.
5. Add online fee payment.

---

## What We Learned

- Making and linking multiple web pages
- Creating forms and tables
- Using CSS across many pages
- Using JavaScript for validation, search and filters
- Using local storage and session storage
- Publishing a website with GitHub Pages

---

## Academic Details

- **Project Title:** Music School Management System
- **Website Name:** Serenova Music School
- **Subject:** CSE326 – Internet Programming Laboratory
- **Project Type:** Web Development Project
- **Registration No.:** 12614301

---

<p align="center">
  <img src="logo-full.svg" alt="Serenova Music School" width="180"><br>
  <b>Serenova Music School</b><br>
  Where Passion Meets Music.<br>
  © 2026 Serenova Music School | Academic Project – CSE326
</p>
