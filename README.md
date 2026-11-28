<p align="center">
  <img src="logo-full.svg" alt="Serenova Music School" width="220">
</p>

<h1 align="center">Serenova Music School Management System 🎵</h1>

<p align="center"><i>Where every note meets its soul.</i></p>

<p align="center">
  <a href="https://yatika-maheshwari.github.io/Music-School-Management/"><b>Live Demo</b></a> ·
  <a href="https://github.com/yatika-maheshwari/Music-School-Management">Repository</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-222?logo=github" alt="GitHub Pages">
</p>

---

## Table of Contents

1. [Overview](#overview)
2. [Problem Statement and Objectives](#problem-statement-and-objectives)
3. [User Roles](#user-roles)
4. [Architecture](#architecture)
5. [Pages and Features](#pages-and-features)
6. [Booking Workflow](#booking-workflow)
7. [Authentication and Session Handling](#authentication-and-session-handling)
8. [Data Model (Demo Data)](#data-model-demo-data)
9. [Code Highlights](#code-highlights)
10. [Design System](#design-system)
11. [Project Structure](#project-structure)
12. [Run Locally](#run-locally)
13. [Limitations and Future Scope](#limitations-and-future-scope)
14. [What We Learned](#what-we-learned)
15. [Academic Details](#academic-details)

---

## Overview

**Serenova** is a multi-page, front-end web application that brings the day-to-day work of a music school into one place: courses, teachers, students, class bookings, schedules and reports.

Music schools often track this information in spreadsheets, registers or separate files, which leads to duplicate entries, missed updates and unclear booking status. Serenova replaces that with a single, role-aware interface that is simple to navigate.

> This is a **front-end demonstration**. There is no backend or database. Data is demo data in the pages, and only registration and login state live in browser storage.

---

## Problem Statement and Objectives

**Problem.** Managing student details, teacher information, course records and bookings through spreadsheets or paper causes duplicate or incorrect data, missed updates, hard-to-track booking requests and time-consuming administration.

**Objectives**

1. Build a centralized music school management website.
2. Organize student, teacher and course information.
3. Provide registration and login with role selection.
4. Support record management (add, edit, delete) through forms and tables.
5. Provide a booking system with trackable statuses.
6. Make searching and filtering quick.
7. Provide role-specific dashboards and reports.
8. Deliver a responsive, consistent interface.

---

## User Roles

| Role | What they can do |
|---|---|
| **Student** | Explore courses, book classes, follow booking status, see their next class and booking messages. |
| **Teacher** | See class requests, approve or reject them, view their schedule and students, mark classes completed. |
| **Administrator** | Manage students, teachers and courses, view the latest bookings and open reports. |

The role is chosen at registration and again at login. The Dashboard has a separate section for each role (Student, Teacher, Administrator).

---

## Architecture

Serenova is a static multi-page site. Every page is its own HTML file, styled by shared CSS and enhanced by a small amount of vanilla JavaScript. No framework or build step is used.

```mermaid
flowchart TD
    subgraph Browser
        H[HTML pages] --> C[CSS: layout and theme]
        H --> J[JavaScript: validation, search, filters, actions]
        J --> LS[(localStorage<br/>registered users, remembered login)]
        J --> SS[(sessionStorage<br/>current session)]
    end
    GP[GitHub Pages<br/>static hosting] --> Browser
```

**Page flow**

```mermaid
flowchart LR
    Home --> Register --> Login --> Dashboard
    Home --> Courses
    Dashboard --> Bookings
    Dashboard --> Students
    Dashboard --> Teachers
    Dashboard --> Schedule
    Dashboard --> Reports
```

**Design decisions**

- **One HTML file per section** so each page has a single purpose and can be edited on its own.
- **Shared header and footer markup** keeps navigation identical on every page.
- **Vanilla JavaScript** keeps the project within core web fundamentals: DOM access, events, forms, validation and browser storage.
- **Static hosting** means anyone can open the live demo with no setup.

---

## Pages and Features

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Hero section, course highlights, about, user roles, contact details, embedded map. |
| Courses | `courses.html` | Course table with level and instrument filters, search, and an Add Course form. |
| Teachers | `teachers.html` | Teacher table with instrument and status filters, search, and an Add Teacher form. |
| Students | `students.html` | Student table with course and status filters, search, Edit and Delete actions, and an Add Student form. |
| Bookings | `Bookings.html` | Booking form, bookings table, course search, status filter, and status action buttons. |
| Dashboard | `Dashboard.html` | Student, Teacher and Administrator views with stats, quick links and recent activity. |
| Schedule | `schedule.html` | Weekly timetable (Monday to Saturday), teacher and day filters, upcoming classes list. |
| Reports | `Reports.html` | Summary figures, bookings by status and by course with bars, printable report. |
| Login | `login.html` | Email, password, role, Remember me. |
| Register | `register.html` | Name, email, password, confirm password, role. |

### Home
Introduces the school and lists the featured courses (Guitar, Piano, Violin, Drums, Vocals) with SVG illustrations. Includes a role overview, contact block (email, hours) and an embedded map.

### Courses
Each course has an instrument, level (Beginner, Intermediate, Advanced), assigned teacher, fee and seat count. Courses can be filtered by level and instrument, searched, and added through a form.

### Teachers
Each teacher has an instrument, years of experience, phone number and Active or Inactive status. Filter by instrument and status, search by name, and add new teachers.

### Students
Each student has a name, email, enrolled course and Active or Inactive status. Filter by course and status, search, add new students, and edit or delete existing records.

### Bookings
The core feature. A student picks a name, course, date, time slot (10:00 AM to 6:00 PM) and optional notes. The booking appears in the table with a status and action buttons. See [Booking Workflow](#booking-workflow).

### Dashboard
Three role-based views on one page:

- **Student:** booking counts by status, next class, recent messages, quick links.
- **Teacher:** pending requests, classes this week, student count, a request table with Approve and Reject.
- **Administrator:** totals for students, teachers, courses and bookings, links to manage records, latest bookings.

### Schedule
A weekly grid of time slots against days, with booked classes and free slots visually distinguished, a total class count, and an upcoming classes table.

### Reports
Total bookings, most booked courses, approved and completed counts, plus two tables (by status and by course) each with a proportional bar. A **Print Report** button supports printing.

---

## Booking Workflow

```mermaid
stateDiagram-v2
    [*] --> Pending: Student books a class
    Pending --> Approved: Approve
    Pending --> Rejected: Reject
    Approved --> Completed: Mark completed
    Approved --> Cancelled: Cancel
    Rejected --> [*]
    Completed --> [*]
    Cancelled --> [*]
```

| Status | Meaning |
|---|---|
| **Pending** | Request submitted, waiting for approval. |
| **Approved** | Accepted by the teacher or administrator. |
| **Rejected** | Declined. |
| **Completed** | The class has taken place. |
| **Cancelled** | The booking was cancelled. |

Bookings can be searched by course and filtered by status, with a Reset button to clear both.

---

## Authentication and Session Handling

1. **Register** with name, email, password, confirm password and role. Input is validated before saving.
2. The account is stored in **`localStorage`** (demo only).
3. After successful registration the user is sent to the **Login** page.
4. **Login** checks the email, password and selected role against stored accounts. A demo administrator account is also available.
5. **Remember me** decides where the session is kept:
   - checked → `localStorage` (survives closing the browser)
   - unchecked → `sessionStorage` (cleared when the tab closes)

> Storage is for demonstration only. Passwords are not encrypted, so never use real credentials.

---

## Data Model (Demo Data)

The demo data below is what the pages display.

**Course**

| Field | Example |
|---|---|
| Name | Guitar Basics |
| Instrument | Guitar |
| Level | Beginner |
| Teacher | Aman Verma |
| Fee | Rs. 90000 |
| Seats | 10 |

**Teacher:** name, instrument, experience (years), phone, status (Active or Inactive)

**Student:** name, email, course, status (Active or Inactive)

**Booking:** student, course, date (DD-MM-YYYY), time slot, notes, status

**Available instruments:** Guitar, Piano, Violin, Drums, Vocals (Keyboard is also offered for bookings)

**Time slots:** 10:00 AM, 11:00
