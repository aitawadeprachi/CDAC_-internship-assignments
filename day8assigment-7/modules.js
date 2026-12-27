
const db = require('./db')

// 1. getAllModules()
async function getAllModules() {
    const sql = "SELECT * FROM modules"

    const [rows] = await db.execute(sql)

    return rows
}

// 2. getModuleById(moduleId)
async function getModuleById(moduleId) {
    const sql = "SELECT * FROM modules WHERE id=?"

    const [rows] = await db.execute(sql, [moduleId])

    if(rows[0])
        return rows[0]
    else
        return null
}

// 3. getModulesByCourse(courseId)
async function getModulesByCourse(courseId) {
    const sql = "SELECT * FROM modules WHERE course_id=?"

    const [rows] = await db.execute(sql, [courseId])

    return rows
}

// 4. createModule()
async function createModule(courseId, moduleName,
    description, plannedHours) {

    const sql = `INSERT INTO modules
    (course_id, module_name, description, planned_hours)
    VALUES (?, ?, ?, ?)`

    const [result] = await db.execute(sql,
        [courseId, moduleName, description, plannedHours])

    return result.insertId
}

// 5. updateModule()
async function updateModule(moduleId, moduleName,
    description, plannedHours) {

    const sql = `UPDATE modules
    SET module_name=?, description=?, planned_hours=?
    WHERE id=?`

    const [result] = await db.execute(sql,
        [moduleName, description, plannedHours, moduleId])

    return result.affectedRows
}

// 6. updateModuleStatus()
async function updateModuleStatus(moduleId, status) {
    const sql = "UPDATE modules SET status=? WHERE id=?"

    const [result] = await db.execute(sql, [status, moduleId])

    return result.affectedRows
}

// 7. deleteModule()
async function deleteModule(moduleId) {
    const sql = "DELETE FROM modules WHERE id=?"

    const [result] = await db.execute(sql, [moduleId])

    return result.affectedRows
}

// Export functions
module.exports = {
    getAllModules,
    getModuleById,
    getModulesByCourse,
    createModule,
    updateModule,
    updateModuleStatus,
    deleteModule
}
