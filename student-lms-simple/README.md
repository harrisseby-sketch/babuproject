# Student LMS (AngularJS) - Simple Multi-File Version

A lightweight Student Learning Management System built with AngularJS 1.8.

## Run it
Because views are loaded via `templateUrl`, you must run it through a web server
(double-clicking index.html will NOT load the views due to browser security):

```bash
cd student-lms-simple
python -m http.server 8000
```
Then open http://localhost:8000

Or in VS Code: right-click index.html -> "Open with Live Server".

## Folder structure
```
student-lms-simple/
|-- index.html              # Shell + sidebar + ng-view
|-- css/
|   `-- style.css           # Styling
|-- js/
|   |-- app.js              # Module, routes, custom 'letter' filter
|   |-- services/
|   |   `-- DataService.js  # All data + logic (courses, assignments, GPA)
|   `-- controllers/
|       |-- MainCtrl.js     # Dashboard + Grades
|       |-- CourseCtrl.js   # Search, status filter, enroll
|       `-- AssignCtrl.js   # Submission + Student ID validation
`-- views/
    |-- dashboard.html
    |-- courses.html
    |-- assignments.html
    `-- grades.html
```

## Features
- SPA routing (Dashboard, Courses, Assignments, Grades)
- 1 service + 3 controllers
- ng-repeat, ng-if, ng-click, ng-submit, ng-model, ng-style
- filter + orderBy + custom letter-grade filter
- Course search & status filter, enrollment
- Assignment submission with Student ID validation
- Progress bars, dashboard stats, GPA, grade table
