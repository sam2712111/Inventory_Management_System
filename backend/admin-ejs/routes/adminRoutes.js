const express = require("express");
const router = express.Router();
const axios = require("axios");
const isAuth = require("../../middleware/authMiddleware");


const API = "http://localhost:5000/api";

router.get("/test", (req, res) => {
    res.send("ADMIN ROUTES WORKING");
});

/* =========================
REGISTER
========================= */
router.get("/register", (req, res) => res.render("register"));

router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        await axios.post(`${API}/auth/register`, {
            name,
            email,
            password,
            role: "student",
        });

        res.redirect("/admin/login");
    } catch (error) {
        res.render("register", {
            error: error.response?.data?.msg || "Registration failed",
        });
    }
});

/* =========================
LOGIN
========================= */
router.get("/login", (req, res) => res.render("login"));

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const response = await axios.post(`${API}/auth/login`, {
            email,
            password,
        });

        req.session.token = response.data.token;
        req.session.user = response.data.user;

        if (response.data.user.role === "admin")
            return res.redirect("/admin/dashboard");
        if (response.data.user.role === "teacher")
            return res.redirect("/teacher/dashboard");

        return res.redirect("/student/dashboard");
    } catch (error) {
        res.render("login", {
            error: error.response?.data?.msg || "Login failed",
        });
    }
});



/* OPEN PAGE */
router.get("/forgot-password", (req, res) => {
    res.render("forgotPassword");
});

/* HANDLE FORM */
router.post("/forgot-password", async (req, res) => {

    const { email } = req.body;

    console.log(email);

    res.send("Reset link sent successfully");

});

/* =========================
DASHBOARD (SAFE + UPGRADED)
========================= */
router.get("/dashboard", isAuth, async (req, res) => {
    try {

        const [courses, subjects, classes, dashboard] = await Promise.all([
            axios.get(`${API}/courses`).then(r => r.data).catch(() => []),
            axios.get(`${API}/subjects`).then(r => r.data).catch(() => []),
            axios.get(`${API}/classes`).then(r => r.data).catch(() => []),

            // 🔥 DASHBOARD API
            axios.get(`${API}/dashboard`).then(r => r.data).catch(() => ({}))
        ]);

        res.render("dashboard", {
            user: req.session.user,

            stats: {
                courses: courses.length,
                subjects: subjects.length,
                classes: classes.length,
                students: dashboard?.users?.students || 0,
                teachers: dashboard?.users?.teachers || 0,
                activeUsers: dashboard?.users?.activeUsers || 0,
                attendancePercentage: dashboard?.attendance?.percentage || 0,
            },

            courses: courses || [],
            subjects: subjects || [],
            classes: classes || [],

            charts: dashboard?.charts || {
                "7days": [],
                "15days": [],
                "28days": [],
                "60days": [],
                "90days": []
            }
        });

    } catch (err) {
        console.log("DASHBOARD ERROR:", err.message);

        // 🔥 SAFE FALLBACK (PREVENT EJS CRASH)
        res.render("dashboard", {
            user: req.session.user,
            stats: {
                courses: 0,
                subjects: 0,
                classes: 0,
                students: 0,
                teachers: 0,
                activeUsers: 0,
                attendancePercentage: 0,
            },
            courses: [],
            subjects: [],
            classes: [],
            chart: []   // 🔥 THIS SAVES YOU FROM CRASH
        });
    }
});

/* =========================
USERS CRUD
========================= */
router.get("/users", isAuth, async (req, res) => {
    const users = await axios.get(`${API}/users`).then((r) => r.data);
    res.render("users", {
        users,
        currentUser: req.session.user,
        search: "",
    });
});

router.get("/add-user", isAuth, (req, res) => res.render("addUser"));

router.post("/add-user", isAuth, async (req, res) => {
    try {
        await axios.post(`${API}/auth/register`, req.body);
        res.redirect("/admin/users");
    } catch {
        res.send("User creation failed");
    }
});

router.get("/edit-user/:id", isAuth, async (req, res) => {
    const user = await axios
        .get(`${API}/users/${req.params.id}`)
        .then((r) => r.data);
    res.render("editUser", { user });
});

router.post("/update-user/:id", isAuth, async (req, res) => {
    await axios.put(`${API}/users/${req.params.id}`, req.body);
    res.redirect("/admin/users");
});

router.get("/delete-user/:id", isAuth, async (req, res) => {
    await axios.delete(`${API}/users/${req.params.id}`);
    res.redirect("/admin/users");
});

router.get("/delete-student/:id", isAuth, async (req, res) => {
    await axios.delete(`${API}/users/${req.params.id}`);
    res.redirect("/admin/students");
});

/* =========================
COURSES CRUD (FULL FIX)
========================= */
router.get("/courses", isAuth, async (req, res) => {
    const courses = await axios.get(`${API}/courses`).then((r) => r.data);
    res.render("courses", { courses });
});

router.post("/courses", isAuth, async (req, res) => {
    try {
        await axios.post(`${API}/courses`, req.body);

        res.redirect("/admin/courses");
    } catch (err) {
        console.log("ADD ERROR:", err.response?.data || err.message);

        res.send(err.response?.data?.msg || "Course creation failed");
    }
});

router.post("/update-course/:id", isAuth, async (req, res) => {
    try {
        await axios.put(`${API}/courses/${req.params.id}`, req.body);

        res.redirect("/admin/courses");
    } catch (err) {
        console.log("UPDATE ERROR:", err.response?.data || err.message);

        res.send(err.response?.data?.msg || "Update failed");
    }
});

router.get("/delete-course/:id", isAuth, async (req, res) => {
    await axios.delete(`${API}/courses/${req.params.id}`);
    res.redirect("/admin/courses");
});

/* =========================
EDIT COURSE PAGE
========================= */
router.get("/edit-course/:id", isAuth, async (req, res) => {
    try {
        const response = await axios.get(`${API}/courses/${req.params.id}`);

        res.render("editCourse", {
            course: response.data,
        });
    } catch (err) {
        res.send("Error loading course");
    }
});

/* =========================
UPDATE COURSE
========================= */
router.post("/update-course/:id", isAuth, async (req, res) => {
    try {
        const { name, description } = req.body;

        await axios.put(`${API}/courses/${req.params.id}`, {
            name,
            description,
        });

        res.redirect("/admin/courses");
    } catch (err) {
        console.log(err.response?.data || err.message);
        res.send("Update failed");
    }
});

/* =========================
CLASSES CRUD
========================= */
// VIEW
router.get("/classes", isAuth, async (req, res) => {
    try {
        const classesRes = await axios.get(`${API}/classes`);
        const coursesRes = await axios.get(`${API}/courses`);

        res.render("classes", {
            classes: classesRes.data,
            courses: coursesRes.data,
        });
    } catch (err) {
        console.log(err.message);
        res.send("Error loading classes");
    }
});

// CREATE
router.post("/classes", isAuth, async (req, res) => {
    try {
        console.log("CLASS BODY:", req.body); // DEBUG

        const { name, course } = req.body;

        if (!name || !course) {
            return res.send("Name and Course are required");
        }

        await axios.post(`${API}/classes`, {
            name,
            course,
        });

        res.redirect("/admin/classes");
    } catch (err) {
        console.log("CLASS ERROR:", err.response?.data || err.message);
        res.send("Class creation failed");
    }
});

// DELETE
router.get("/delete-class/:id", isAuth, async (req, res) => {
    await axios.delete(`${API}/classes/${req.params.id}`);
    res.redirect("/admin/classes");
});

// EDIT PAGE

router.get("/edit-class/:id", isAuth, async (req, res) => {

    try {

        const classRes = await axios.get(
            `${API}/classes/${req.params.id}`
        );

        const coursesRes = await axios.get(
            `${API}/courses`
        );

        res.render("edit-class", {
            classData: classRes.data,
            courses: coursesRes.data,
            user: req.session.user
        });

    } catch (err) {

        console.log(
            "EDIT CLASS ERROR:",
            err.response?.data || err.message
        );

        res.send("Error loading class");
    }
});

// UPDATE
router.post("/update-class/:id", isAuth, async (req, res) => {
    await axios.put(`${API}/classes/${req.params.id}`, req.body);
    res.redirect("/admin/classes");
});

/* =========================
SUBJECTS CRUD
========================= */
router.get("/subjects", isAuth, async (req, res) => {
    try {
        const subjectsRes = await axios.get(`${API}/subjects`);
        const coursesRes = await axios.get(`${API}/courses`);

        res.render("subjects", {
            subjects: subjectsRes.data,
            courses: coursesRes.data,
        });
    } catch (err) {
        console.log(err.message);
        res.send("Error loading subjects");
    }
});
router.post("/subjects", isAuth, async (req, res) => {
    try {
        console.log("SUBJECT BODY:", req.body); // DEBUG

        const { name, course } = req.body;

        if (!name || !course) {
            return res.send("Name and Course are required");
        }

        await axios.post(`${API}/subjects`, {
            name,
            course,
        });

        res.redirect("/admin/subjects");
    } catch (err) {
        console.log("SUBJECT ERROR:", err.response?.data || err.message);
        res.send("Subject creation failed");
    }
});

/* =========================
EDIT SUBJECT PAGE
========================= */
router.get("/edit-subject/:id", isAuth, async (req, res) => {
    try {

        const subjectRes = await axios.get(
            `${API}/subjects/${req.params.id}`
        );

        const coursesRes = await axios.get(
            `${API}/courses`
        );

        res.render("editSubject", {
            subjectData: subjectRes.data,
            courses: coursesRes.data,
            user: req.session.user
        });

    } catch (err) {

        console.log(err.message);

        res.send("Edit subject page error");
    }
});

/* =========================
UPDATE SUBJECT
========================= */
router.post("/update-subject/:id", isAuth, async (req, res) => {
    try {

        await axios.put(
            `${API}/subjects/${req.params.id}`,
            req.body
        );

        res.redirect("/admin/subjects");

    } catch (err) {

        console.log(err.response?.data || err.message);

        res.send("Subject update failed");
    }
});

router.get("/delete-subject/:id", isAuth, async (req, res) => {
    try {
        await axios.delete(`${API}/subjects/${req.params.id}`);
        res.redirect("/admin/subjects");
    } catch (err) {
        console.log(err.response?.data || err.message);
        res.send("Delete failed");
    }
});



/* =========================
ASSIGN STUDENT (FIXED DROPDOWN DATA)
========================= */
router.get("/assign-student", isAuth, async (req, res) => {
    const users = await axios.get(`${API}/users`);
    const courses = await axios.get(`${API}/courses`);
    const classes = await axios.get(`${API}/classes`);
    const subjects = await axios.get(`${API}/subjects`);
    console.log("SUBJECTS DATA:", subjects.data);

    res.render("assignStudent", {
        students: users.data.filter((u) => u.role === "student"),
        courses: courses.data,
        classes: classes.data,
        subjects: subjects.data,
    });
});

/* =========================
ASSIGN STUDENT (FINAL WORKING)
========================= */
router.get("/students", isAuth, async (req, res) => {
    try {

        const result = await axios
            .get(`${API}/assignments/students`)
            .then(r => r.data)
            .catch(() => []);

        res.render("students", {
            students: result,
            search: ""
        });

    } catch (err) {
        console.log(err.message);
        res.send("Error loading students");
    }
});

router.post("/assign-student", isAuth, async (req, res) => {
    try {
        const { student, course, classRoom } = req.body;

        let subjects = req.body.subjects;

        // 🚨 IMPORTANT FIX: ensure array always
        if (!subjects) {
            return res.send("Assignment failed: select subjects");
        }

        if (!Array.isArray(subjects)) {
            subjects = [subjects];
        }

        // 🔥 DEBUG (optional but helpful)
        console.log("ASSIGN DATA:", {
            student,
            course,
            classRoom,
            subjects
        });

        await axios.post(`${API}/assignments/student`, {
            student,
            course,
            classRoom,
            subjects
        });

        await axios.put(`${API}/users/${student}`, {
            course,
            classRoom
        });

        await axios.post(`${API}/finance/create-fee-account`, {
            studentId: student,
            classRoom,
            academicYear: "2025-2026"
        });

        // 🔥 THIS IS WHERE FINANCE STARTS
        await axios.post(`${API}/finance/create-fee-account`, {
            studentId: student,
            classRoom,
            academicYear: req.body.academicYear
        });

        res.redirect("/admin/students");

    } catch (err) {
        console.log("ASSIGN ERROR:", err.response?.data || err.message);
        res.send("Assignment failed");
    }
});

router.get("/edit-student/:id", isAuth, async (req, res) => {
    try {
        const user = await axios
            .get(`${API}/users/${req.params.id}`)
            .then((r) => r.data);

        const assign = await axios
            .get(`${API}/assignments/student/${req.params.id}`)
            .then((r) => r.data)
            .catch(() => null);

        const courses = await axios.get(`${API}/courses`).then((r) => r.data);
        const classes = await axios.get(`${API}/classes`).then((r) => r.data);
        const subjects = await axios.get(`${API}/subjects`).then((r) => r.data);

        res.render("editStudent", {
            student: user,
            assignment: assign,
            courses,
            classes,
            subjects,
        });
    } catch (err) {
        res.send("Edit page error");
    }
});

router.post("/update-student/:id", isAuth, async (req, res) => {
    try {
        const { name, email, course, classRoom, subjects } = req.body;

        await axios.put(`${API}/users/${req.params.id}`, {
            name,
            email,
            course,
            classRoom
        });

        let subjectArray = subjects;

        if (!Array.isArray(subjectArray)) {
            subjectArray = subjectArray ? [subjectArray] : [];
        }

        await axios.post(`${API}/assignments/student`, {
            student: req.params.id,
            course,
            classRoom,
            subjects: subjectArray
        });

        res.redirect("/admin/students");

    } catch (err) {
        console.log(err.message);
        res.send("Update failed");
    }
});
/* =========================
ATTENDANCE
========================= */
router.get("/attendance", isAuth, async (req, res) => {
    const classes = await axios.get(`${API}/classes`).then((r) => r.data);
    res.render("attendance", { classes });
});

router.post("/attendance", isAuth, async (req, res) => {
    try {
        const { classRoom, date } = req.body;

        const users = await axios.get(`${API}/users`).then((r) => r.data);
        const students = users.filter((u) => u.role === "student");

        // 🔥 CREATE ARRAY (THIS FIXES YOUR ISSUE)
        const attendanceData = students.map((s) => ({
            student: s._id,
            classRoom,
            date,
            status: req.body[`status_${s._id}`],
        }));

        // 🔥 SEND ARRAY (IMPORTANT)
        await axios.post(`${API}/attendance`, attendanceData);

        res.redirect("/admin/attendance");
    } catch (err) {
        console.log("ATTENDANCE ERROR:", err.response?.data || err.message);
        res.send("Attendance failed");
    }
});

/* =========================
ATTENDANCE - MARK PAGE
========================= */
router.get("/attendance", isAuth, async (req, res) => {
    try {
        const classes = await axios.get(`${API}/classes`).then((r) => r.data);
        res.render("attendance", { classes });
    } catch (err) {
        console.log(err.message);
        res.send("Attendance page error");
    }
});

/* =========================
SAVE ATTENDANCE (REAL FIXED FLOW)
========================= */
router.post("/attendance", isAuth, async (req, res) => {
    try {
        const { classRoom, date } = req.body;

        const users = await axios.get(`${API}/users`).then((r) => r.data);
        const students = users.filter((u) => u.role === "student");

        const attendanceData = students.map((s) => ({
            student: s._id,
            classRoom,
            date,
            status: req.body[`status_${s._id}`] || "present",
        }));

        await axios.post(`${API}/attendance`, attendanceData);

        return res.redirect(`/admin/attendance/report?date=${date}`);
    } catch (err) {
        console.log("SAVE ERROR:", err.response?.data || err.message);
        res.send("Attendance failed");
    }
});

/* =========================
ATTENDANCE REPORT (FIXED + SAFE)
========================= */
router.get("/attendance/report", isAuth, async (req, res) => {
    try {
        const date = req.query.date || new Date().toISOString().split("T")[0];
        const page = req.query.page || 1;

        const [classes, reportRes] = await Promise.all([
            axios
                .get(`${API}/classes`)
                .then((r) => r.data)
                .catch(() => []),

            axios
                .get(
                    `${API}/attendance/report/daily?date=${date}&page=${page}&limit=10`,
                )
                .then((r) => r.data)
                .catch(() => ({
                    total: 0,
                    present: 0,
                    absent: 0,
                    percentage: 0,
                    records: [],
                    page: 1,
                    totalPages: 1,
                })),
        ]);

        res.render("attendanceReport", {
            report: reportRes,
            classes,
            selectedDate: date,

            // ✅ FIX (ADD THESE 2 LINES)
            currentPage: parseInt(reportRes?.page) || 1,
            totalPages: parseInt(reportRes?.totalPages) || 1,
        });
    } catch (err) {
        console.log("REPORT ERROR:", err.message);
        res.send("Attendance report failed");
    }
});

/* =========================
DELETE ATTENDANCE
========================= */
router.delete("/attendance/:id", async (req, res) => {
    try {
        await axios.delete(`${API}/attendance/${req.params.id}`);
        res.json({ msg: "Deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// KEEP EVERYTHING ABOVE SAME (NO CHANGE)

/* =========================
TEACHERS (EXACT LIKE STUDENTS)
========================= */
router.get("/teachers", isAuth, async (req, res) => {
    try {
        const users = await axios.get(`${API}/users`).then(r => r.data);

        const teachers = users.filter(u => u.role === "teacher");

        // 🔥 FETCH ASSIGNMENTS
        const assignments = await Promise.all(
            teachers.map(async (t) => {
                try {
                    const res = await axios.get(`${API}/assignments/teacher/${t._id}`);
                    return { teacherId: t._id, data: res.data };
                } catch {
                    return { teacherId: t._id, data: null };
                }
            })
        );

        // 🔥 MERGE DATA (THIS WAS WRONG BEFORE)
        const finalTeachers = teachers.map((t) => {
            const found = assignments.find((a) => a.teacherId == t._id);

            return {
                ...t,
                course: found?.data?.course || null,       // ✅ ADD THIS
                classRoom: found?.data?.classRoom || null,
                subjects: found?.data?.subjects || [],
            };
        });

        res.render("teachers", {
            teachers: finalTeachers,
            search: "",
        });

    } catch (err) {
        console.log(err.message);
        res.send("Error loading teachers");
    }
});

/* =========================
ASSIGN TEACHER (LIKE STUDENT)
========================= */
router.get("/assign-teacher", isAuth, async (req, res) => {
    const users = await axios.get(`${API}/users`);
    const courses = await axios.get(`${API}/courses`);
    const classes = await axios.get(`${API}/classes`);
    const subjects = await axios.get(`${API}/subjects`);

    res.render("assignTeacher", {
        teachers: users.data.filter(u => u.role === "teacher"),
        courses: courses.data,
        classes: classes.data,
        subjects: subjects.data
    });
});

router.post("/assign-teacher", isAuth, async (req, res) => {
    try {
        let { teacher, course, classRoom, subjects } = req.body;

        if (!Array.isArray(subjects)) {
            subjects = [subjects];
        }

        await axios.post(`${API}/assignments/teacher`, {
            teacher,
            course,
            classRoom,
            subjects
        });

        await axios.put(`${API}/users/${teacher}`, {
            course,
            classRoom
        });

        res.redirect("/admin/teachers");

    } catch (err) {
        console.log("ASSIGN ERROR:", err.response?.data || err.message);
        res.send("Assignment failed");
    }
});

/* =========================
EDIT TEACHER PAGE
========================= */
router.get("/edit-teacher/:id", isAuth, async (req, res) => {
    try {
        const teacher = await axios
            .get(`${API}/users/${req.params.id}`)
            .then(r => r.data);

        const assign = await axios
            .get(`${API}/assignments/teacher/${req.params.id}`)
            .then(r => r.data)
            .catch(() => null);

        const courses = await axios.get(`${API}/courses`).then(r => r.data);
        const classes = await axios.get(`${API}/classes`).then(r => r.data);
        const subjects = await axios.get(`${API}/subjects`).then(r => r.data);

        res.render("editTeacher", {
            teacher,
            assignment: assign,
            courses,
            classes,
            subjects
        });

    } catch (err) {
        console.log(err.message);
        res.send("Edit teacher error");
    }
});


/* =========================
UPDATE TEACHER
========================= */
router.post("/update-teacher/:id", isAuth, async (req, res) => {
    try {
        const { name, email, course, classRoom, subjects } = req.body;

        // ✅ update user (name + email ONLY)
        await axios.put(`${API}/users/${req.params.id}`, {
            name,
            email
        });

        // ✅ update assignment (same like student logic)
        await axios.post(`${API}/assignments/teacher`, {
            teacher: req.params.id,
            course,
            classRoom,
            subjects
        });

        res.redirect("/admin/teachers");

    } catch (err) {
        console.log("UPDATE ERROR:", err.response?.data || err.message);
        res.send("Update failed");
    }
});

/* =========================
DELETE TEACHER
========================= */
router.get("/delete-teacher/:id", isAuth, async (req, res) => {
    await axios.delete(`${API}/users/${req.params.id}`);
    res.redirect("/admin/teachers");
});

/* =========================
EXAMS PAGE
========================= */
router.get("/exams", isAuth, async (req, res) => {
    try {
        const [exams, classes, courses] = await Promise.all([
            axios.get(`${API}/exams`).then(r => r.data).catch(() => []),
            axios.get(`${API}/classes`).then(r => r.data).catch(() => []),
            axios.get(`${API}/courses`).then(r => r.data).catch(() => [])
        ]);

        // ❌ DO NOT USE GLOBAL SUBJECTS ANYMORE
        // subjects will come from exam OR course selection in UI

        res.render("exams", {
            exams,
            classes,
            courses,
            subjects: [] // keep empty intentionally
        });

    } catch (err) {
        console.log(err.message);
        res.send("Exams page error");
    }
});

/* =========================
MARKS PAGE
========================= */
router.get("/marks", isAuth, async (req, res) => {
    try {
        const [exams, classes, subjects, students] = await Promise.all([
            axios.get(`${API}/exams`).then(r => r.data).catch(() => []),
            axios.get(`${API}/classes`).then(r => r.data).catch(() => []),
            axios.get(`${API}/subjects`).then(r => r.data).catch(() => []),
            axios.get(`${API}/users`).then(r => r.data).catch(() => [])
        ]);

        res.render("marks", {
            exams,
            classes,
            subjects,
            students: students.filter(s => s.role === "student")
        });

    } catch (err) {
        console.log(err.message);
        res.send("Marks page error");
    }
});

/* =========================
RESULTS PAGE
========================= */
router.get("/results", isAuth, async (req, res) => {
    try {

        const [exams, marks] = await Promise.all([
            axios.get(`${API}/exams`).then(r => r.data).catch(() => []),
            axios.get(`${API}/marks`).then(r => r.data).catch(() => [])
        ]);

        res.render("results", {
            exams,
            marks
        });

    } catch (err) {
        console.log(err.message);
        res.send("Results page error");
    }
});

/* =========================
FINANCE DASHBOARD
========================= */
router.get("/finance/dashboard", isAuth, async (req, res) => {
    try {
        const finance = await axios.get(`${API}/finance/dashboard`).then(r => r.data);

        res.render("finance/dashboard", {
            finance
        });

    } catch (err) {
        console.log(err.message);
        res.send("Finance dashboard error");
    }
});

/* =========================
FEE STRUCTURE PAGE
========================= */
router.get("/finance/fee-structure", isAuth, (req, res) => {
    res.render("finance/feeStructure");
});

/* =========================
PAYMENTS PAGE
========================= */
router.get("/finance/payments", isAuth, async (req, res) => {
    try {
        const payments = await axios.get(`${API}/finance/invoices`).then(r => r.data);

        res.render("finance/payments", {
            payments
        });

    } catch (err) {
        res.send("Payments page error");
    }
});

/* =========================
INVOICES PAGE
========================= */
router.get("/finance/invoices", isAuth, async (req, res) => {
    try {
        const invoices = await axios.get(`${API}/finance/invoices`).then(r => r.data);

        res.render("finance/invoices", {
            invoices
        });

    } catch (err) {
        res.send("Invoices page error");
    }
});

/* =========================
LOGOUT
========================= */
router.get("/logout", (req, res) => {
    req.session.destroy(() => res.redirect("/admin/login"));
});

module.exports = router;
