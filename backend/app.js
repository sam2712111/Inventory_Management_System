require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const path = require("path");
const session = require("express-session");

const app = express();

// ===============================
// DATABASE CONNECTION
// ===============================
connectDB();

// ===============================
// MIDDLEWARE
// ===============================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===============================
// SESSION
// ===============================
app.use(
  session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: true
  })
);

// ===============================
// EJS CONFIG
// ===============================
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "admin-ejs/views"));

// ===============================
// STATIC FILES
// ===============================
app.use(express.static(path.join(__dirname, "admin-ejs/public")));

// ===============================
// GLOBAL USER
// ===============================
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

// ===============================
// TEST ROUTE
// ===============================
app.get("/", (req, res) => {
  res.send("IMS Backend Running");
});

// ===============================
// API ROUTES
// ===============================
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/courses", require("./routes/courseRoutes"));
app.use("/api/subjects", require("./routes/subjectRoutes"));
app.use("/api/classes", require("./routes/classRoutes"));
app.use("/api/students", require("./routes/studentRoutes"));

app.use("/api/attendance", require("./routes/attendanceRoutes"));
app.use("/api/attendance-report", require("./routes/attendanceReportRoutes"));

app.use("/api/assignments", require("./routes/assignmentRoutes"));
app.use("/api/teacher", require("./routes/teacherRoutes"));

app.use("/api/notifications", require("./routes/notificationRoutes"));
app.use("/api/finance", require("./routes/financeRoutes"));

// ===============================
// EXAM + RESULT + MARKS MODULE
// ===============================
app.use("/api/exams", require("./routes/examRoutes"));
app.use("/api/results", require("./routes/resultRoutes"));
app.use("/api/marks", require("./routes/marksRoutes"));
app.use("/api/finance", require("./routes/financeDashboardRoutes"));

// ===============================
// DASHBOARD
// ===============================
app.use("/api/dashboard", require("./routes/dashboardRoutes"));

// ===============================
// ADMIN PANEL
// ===============================
app.use("/admin", require("./admin-ejs/routes/adminRoutes"));

// ===============================
// 404 HANDLER
// ===============================
app.use((req, res) => {
  res.status(404).send("Route not found");
});

// ===============================
// SERVER START
// ===============================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

