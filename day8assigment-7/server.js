
const express = require('express')
const dotenv = require('dotenv')

dotenv.config()

const db = require('./db')

const users = require('./users')
const courses = require('./courses')
const modules = require('./modules')

const app = express()

app.use(express.json())

// =====================================
//          USERS MANAGEMENT
// =====================================

// 1. getAllUsers()

app.get("/users", async (req, res) => {

    const data = await users.getAllUsers()

    res.json(data)

})


// 2. getUserById(userId)

app.get("/users/:userId", async (req, res) => {

    const data = await users.getUserById(req.params.userId)

    if(data)
        res.json(data)
    else
        res.json("User Not Found")

})


// 3. getUserByEmail(email)

app.get("/users/email/:email", async (req, res) => {

    const data = await users.getUserByEmail(req.params.email)

    if(data)
        res.json(data)
    else
        res.json("User Not Found")

})


// 4. createUser()

app.post("/users", async (req, res) => {

    const {name, email, password, phone, designation, role} = req.body

    const result = await users.createUser(
        name, email, password, phone, designation, role
    )

    if(result)
        res.json("User Saved. User ID = " + result)
    else
        res.json("User Not Saved")

})


// 5. updateUser()

app.put("/users/:userId", async (req, res) => {

    const {name, phone, designation} = req.body

    const result = await users.updateUser(
        req.params.userId, name, phone, designation
    )

    if(result === 1)
        res.json("User Updated")
    else
        res.json("User Not Updated")

})


// 6. updateUserStatus()

app.patch("/users/:userId/status/:status", async (req, res) => {

    const result = await users.updateUserStatus(
        req.params.userId, req.params.status
    )

    if(result === 1)
        res.json("User Status Updated")
    else
        res.json("User Status Not Updated")

})


// 7. deleteUser()

app.delete("/users/:userId", async (req, res) => {

    const result = await users.deleteUser(req.params.userId)

    if(result === 1)
        res.json("User Deleted")
    else
        res.json("User Not Deleted")

})


// =====================================
//          COURSES MANAGEMENT
// =====================================

// 1. getAllCourses()

app.get("/courses", async (req, res) => {

    const data = await courses.getAllCourses()

    res.json(data)

})


// 2. getCourseById(courseId)

app.get("/courses/:courseId", async (req, res) => {

    const data = await courses.getCourseById(req.params.courseId)

    if(data)
        res.json(data)
    else
        res.json("Course Not Found")

})


// 3. createCourse()

app.post("/courses", async (req, res) => {

    const {
        courseName,
        description,
        startDate,
        endDate,
        totalPlannedHours
    } = req.body

    const result = await courses.createCourse(
        courseName,
        description,
        startDate,
        endDate,
        totalPlannedHours
    )

    if(result)
        res.json("Course Saved. Course ID = " + result)
    else
        res.json("Course Not Saved")

})


// 4. updateCourse()

app.put("/courses/:courseId", async (req, res) => {

    const {
        courseName,
        description,
        startDate,
        endDate,
        totalPlannedHours
    } = req.body

    const result = await courses.updateCourse(
        req.params.courseId,
        courseName,
        description,
        startDate,
        endDate,
        totalPlannedHours
    )

    if(result === 1)
        res.json("Course Updated")
    else
        res.json("Course Not Updated")

})


// 5. updateCourseStatus()

app.patch("/courses/:courseId/status/:status", async (req, res) => {

    const result = await courses.updateCourseStatus(
        req.params.courseId, req.params.status
    )

    if(result === 1)
        res.json("Course Status Updated")
    else
        res.json("Course Status Not Updated")

})


// 6. deleteCourse()

app.delete("/courses/:courseId", async (req, res) => {

    const result = await courses.deleteCourse(req.params.courseId)

    if(result === 1)
        res.json("Course Deleted")
    else
        res.json("Course Not Deleted")

})


// 7. getCoursesByStatus(status)

app.get("/courses/status/:status", async (req, res) => {

    const data = await courses.getCoursesByStatus(req.params.status)

    res.json(data)

})


// =====================================
//          MODULES MANAGEMENT
// =====================================

// 1. getAllModules()

app.get("/modules", async (req, res) => {

    const data = await modules.getAllModules()

    res.json(data)

})


// 2. getModuleById(moduleId)

app.get("/modules/:moduleId", async (req, res) => {

    const data = await modules.getModuleById(req.params.moduleId)

    if(data)
        res.json(data)
    else
        res.json("Module Not Found")

})


// 3. getModulesByCourse(courseId)

app.get("/courses/:courseId/modules", async (req, res) => {

    const data = await modules.getModulesByCourse(req.params.courseId)

    res.json(data)

})


// 4. createModule()

app.post("/modules", async (req, res) => {

    const {
        courseId,
        moduleName,
        description,
        plannedHours
    } = req.body

    const result = await modules.createModule(
        courseId,
        moduleName,
        description,
        plannedHours
    )

    if(result)
        res.json("Module Saved. Module ID = " + result)
    else
        res.json("Module Not Saved")

})


// 5. updateModule()

app.put("/modules/:moduleId", async (req, res) => {

    const {
        moduleName,
        description,
        plannedHours
    } = req.body

    const result = await modules.updateModule(
        req.params.moduleId,
        moduleName,
        description,
        plannedHours
    )

    if(result === 1)
        res.json("Module Updated")
    else
        res.json("Module Not Updated")

})


// 6. updateModuleStatus()

app.patch("/modules/:moduleId/status/:status", async (req, res) => {

    const result = await modules.updateModuleStatus(
        req.params.moduleId, req.params.status
    )

    if(result === 1)
        res.json("Module Status Updated")
    else
        res.json("Module Status Not Updated")

})


// 7. deleteModule()

app.delete("/modules/:moduleId", async (req, res) => {

    const result = await modules.deleteModule(req.params.moduleId)

    if(result === 1)
        res.json("Module Deleted")
    else
        res.json("Module Not Deleted")

})


// =====================================
//             SERVER START
// =====================================

app.listen(process.env.PORT, (err) => {

    console.log(`Server started at port ${process.env.PORT}`)

})
