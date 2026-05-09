# Project Management Mini-Project

## Description
The Project Management Mini-Project is a web-based application designed to streamline the assignment and tracking of projects. Built with HTML, CSS, and Vanilla JavaScript. It integrates directly with **JsonPowerDB (JPDB)** as its backend database, enabling rapid read, write, and update operations directly from the frontend without the need for a traditional middle-tier server.

---

## Table of Contents
- [Description](#description)
- [Benefits of using JsonPowerDB](#benefits-of-using-jsonpowerdb)
- [Scope of Functionalities](#scope-of-functionalities)
- [Examples of Use](#examples-of-use)
- [Project Status](#project-status)
- [Release History](#release-history)
- [Sources](#sources)
- [Other Information](#other-information)

---

## Benefits of using JsonPowerDB
JsonPowerDB (JPDB) is a Database Server with Developer friendly REST API services. It's a High Performance, Light Weight, Ajax Enabled, Serverless, Simple to Use, Real-time Database.

Key benefits include:
- **Serverless Architecture**: Enables developers to build applications without the overhead of setting up and maintaining a backend server.
- **Fast Development**: Significantly reduces development time as frontend developers can directly interact with the database using simple REST API calls.
- **High Performance**: Built for maximum speed, it works as both an in-memory and real-time database, providing millisecond response times.
- **Multi-Mode Database**: Supports Document, Key-Value, Relational, Time-Series, and Geospatial database capabilities in a single system.
- **Low Learning Curve**: No complex SQL queries are required; operations are performed using simple JSON syntax.

---

## Scope of Functionalities
- **Real-Time Data Retrieval**: Automatically checks if a Project ID exists in the database.
- **Dynamic UI Validation**: Locks and unlocks form fields dynamically based on the existence of the Project ID.
- **Create Records**: Seamlessly saves new project assignments to the database.
- **Update Records**: Retrieves existing data for a specific project and allows users to modify and update the deadline, assignee, and project name.
- **Data Integrity**: Prevents empty submissions and requires all fields to be populated before saving or updating.

---

## Examples of Use
1. **Assigning a New Project**:
   - Enter a new Project ID (e.g., `PROJ-001`).
   - The system recognizes it as new, enabling all fields.
   - Fill in the Project Name, Assignee, Assignment Date, and Deadline.
   - Click **Save** to insert the record into JPDB.

2. **Updating an Existing Project**:
   - Enter an existing Project ID.
   - The system fetches the corresponding record and populates the form automatically.
   - Change the Assignee or Deadline.
   - Click **Update** to save the modified record.

---

## Project Status
**Completed** - The core functionalities including database integration (GET, PUT, UPDATE), dynamic form behavior, and UI styling have been successfully implemented and tested.

---

## Release History
- **v1.0.0 (Current)**:
  - Initial release.
  - Implemented Vanilla JS frontend.
  - Integrated `jpdb-commons.js` for direct database communication.
  - Added "Anti-Gravity" CSS theme.
  - Configured `COLLEGE-DB` and `PROJECT-TABLE` integration.

---

## Sources
- **JsonPowerDB Official Documentation**: [http://login2explore.com/jpdb/docs.html](http://login2explore.com/jpdb/docs.html)
- **Login2Xplore**: [http://login2explore.com/](http://login2explore.com/)

---

## Other Information
- **Tech Stack**: HTML5, CSS3, Vanilla JavaScript, JsonPowerDB.
- **Prerequisites**: A valid JsonPowerDB Connection Token is required to run the application. Place the token inside the configuration block of `public/index.html`.
