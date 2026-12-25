
const db = require('./db')

// 1. getAllCourses()
async function getAllCourses() {
    const sql = "SELECT * FROM courses"

    const [rows] = await db.execute(sql)

    return rows
}

// 2. getCourseById(courseId)
async function getCourseById(courseId) {
    const sql = "SELECT * FROM courses WHERE id=?"

    const [rows] = await db.execute(sql, [courseId])

    if(rows[0])
        return rows[0]
    else
        return null
}

// 3. createCourse()
async function createCourse(courseName, description,
    startDate, endDate, totalPlannedHours) {

    const sql = `INSERT INTO courses
    (course_name, description, start_date, end_date, total_planned_hours)
    VALUES (?, ?, ?, ?, ?)`

    const [result] = await db.execute(sql,
        [courseName, description, startDate, endDate, totalPlannedHours])

    return result.insertId
}

// 4. updateCourse()
async function updateCourse(courseId, courseName, description,
    startDate, endDate, totalPlannedHours) {

    const sql = `UPDATE courses
    SET course_name=?, description=?, start_date=?,
    end_date=?, total_planned_hours=?
    WHERE id=?`

    const [result] = await db.execute(sql,
        [courseName, description, startDate, endDate,
        totalPlannedHours, courseId])

    return result.affectedRows
}

// 5. updateCourseStatus()
async function updateCourseStatus(courseId, status) {
    const sql = "UPDATE courses SET status=? WHERE id=?"

    const [result] = await db.execute(sql, [status, courseId])

    return result.affectedRows
}

// 6. deleteCourse()
async function deleteCourse(courseId) {
    const sql = "DELETE FROM courses WHERE id=?"

    const [result] = await db.execute(sql, [courseId])

    return result.affectedRows
}

// 7. getCoursesByStatus()
async function getCoursesByStatus(status) {
    const sql = "SELECT * FROM courses WHERE status=?"

    const [rows] = await db.execute(sql, [status])

    return rows
}

// Export functions
module.exports = {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    updateCourseStatus,
    deleteCourse,
    getCoursesByStatus
}
