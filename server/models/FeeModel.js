const { pool } = require("../config/database");

class FeeModel {
  // ===================== FEE STRUCTURES =====================

  // Create fee structure
  static async createStructure(data) {
    const {
      school_id,
      class_id,
      fee_type,
      amount,
      frequency,
      due_day,
      academic_year,
    } = data;

    const [result] = await pool.query(
      `INSERT INTO fee_structures (class_id, fee_type, amount, frequency, due_day, academic_year)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        class_id,
        fee_type,
        amount,
        frequency || "monthly",
        due_day || 10,
        academic_year,
      ],
    );
    return result.insertId;
  }

  // Get fee structures by school
  static async getStructuresBySchool(
    schoolId,
    page = 1,
    limit = 10,
    filters = {},
  ) {
    const offset = (page - 1) * limit;
    let query = `
      SELECT fs.*, c.class_name, c.section
      FROM fee_structures fs
      JOIN classes c ON fs.class_id = c.id
      WHERE c.school_id = ?
    `;
    const params = [schoolId];

    if (filters.class_id) {
      query += " AND fs.class_id = ?";
      params.push(filters.class_id);
    }

    if (filters.status) {
      query += " AND fs.status = ?";
      params.push(filters.status);
    }

    if (filters.academic_year) {
      query += " AND fs.academic_year = ?";
      params.push(filters.academic_year);
    }

    const countQuery = query.replace(
      /SELECT .+ FROM/,
      "SELECT COUNT(*) as total FROM",
    );
    const [countResult] = await pool.query(countQuery, params);

    query += " ORDER BY c.class_name, fs.fee_type LIMIT ? OFFSET ?";
    params.push(limit, offset);

    const [rows] = await pool.query(query, params);

    return {
      feeStructures: rows,
      pagination: {
        total: countResult[0].total,
        page,
        limit,
        totalPages: Math.ceil(countResult[0].total / limit),
      },
    };
  }

  // Get fee structure by ID
  static async getStructureById(id) {
    const [rows] = await pool.query(
      `SELECT fs.*, c.class_name, c.section, c.school_id
       FROM fee_structures fs
       JOIN classes c ON fs.class_id = c.id
       WHERE fs.id = ?`,
      [id],
    );
    return rows[0];
  }

  // Update fee structure
  static async updateStructure(id, data) {
    const fields = [];
    const values = [];

    Object.keys(data).forEach((key) => {
      if (data[key] !== undefined && key !== "id") {
        fields.push(`${key} = ?`);
        values.push(data[key]);
      }
    });

    if (fields.length === 0) return false;

    values.push(id);
    await pool.query(
      `UPDATE fee_structures SET ${fields.join(", ")} WHERE id = ?`,
      values,
    );
    return true;
  }

  // Delete fee structure
  static async deleteStructure(id) {
    const [result] = await pool.query(
      "UPDATE fee_structures SET status = ? WHERE id = ?",
      ["inactive", id],
    );
    return result.affectedRows > 0;
  }

  // ===================== FEE PAYMENTS =====================

  // Create fee payment
  static async createPayment(data) {
    const {
      student_id,
      receipt_no,
      amount,
      payment_date,
      payment_mode,
      transaction_id,
      cheque_no,
      bank_name,
      notes,
      collected_by,
    } = data;

    const [result] = await pool.query(
      `INSERT INTO fee_payments (
        student_id, receipt_no, amount, payment_date, payment_mode,
        transaction_id, cheque_no, bank_name, notes, collected_by
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        student_id,
        receipt_no,
        amount,
        payment_date,
        payment_mode,
        transaction_id,
        cheque_no,
        bank_name,
        notes,
        collected_by,
      ],
    );
    return result.insertId;
  }

  // Get payments by school
  static async getPaymentsBySchool(
    schoolId,
    page = 1,
    limit = 10,
    filters = {},
  ) {
    const offset = (page - 1) * limit;
    let query = `
      SELECT fp.*, s.admission_no, s.roll_no, u.full_name as student_name, 
             c.class_name, c.section,
             cu.full_name as collected_by_name
      FROM fee_payments fp
      JOIN students s ON fp.student_id = s.id
      JOIN users u ON s.user_id = u.id
      LEFT JOIN classes c ON s.class_id = c.id
      LEFT JOIN users cu ON fp.collected_by = cu.id
      WHERE u.school_id = ? AND (fp.is_deleted = FALSE OR fp.is_deleted IS NULL)
    `;
    const params = [schoolId];

    if (filters.student_id) {
      query += " AND fp.student_id = ?";
      params.push(filters.student_id);
    }

    if (filters.class_id) {
      query += " AND s.class_id = ?";
      params.push(filters.class_id);
    }

    if (filters.payment_mode) {
      query += " AND fp.payment_mode = ?";
      params.push(filters.payment_mode);
    }

    if (filters.status) {
      query += " AND fp.status = ?";
      params.push(filters.status);
    }

    if (filters.from_date) {
      query += " AND fp.payment_date >= ?";
      params.push(filters.from_date);
    }

    if (filters.to_date) {
      query += " AND fp.payment_date <= ?";
      params.push(filters.to_date);
    }

    const countQuery = query.replace(
      /SELECT .+ FROM/,
      "SELECT COUNT(*) as total FROM",
    );
    const [countResult] = await pool.query(countQuery, params);

    query += " ORDER BY fp.payment_date DESC, fp.id DESC LIMIT ? OFFSET ?";
    params.push(limit, offset);

    const [rows] = await pool.query(query, params);

    return {
      payments: rows,
      pagination: {
        total: countResult[0].total,
        page,
        limit,
        totalPages: Math.ceil(countResult[0].total / limit),
      },
    };
  }

  // Get payment by ID
  static async getPaymentById(id) {
    const [rows] = await pool.query(
      `SELECT fp.*, s.admission_no, u.full_name as student_name, u.school_id,
              c.class_name, c.section
       FROM fee_payments fp
       JOIN students s ON fp.student_id = s.id
       JOIN users u ON s.user_id = u.id
       LEFT JOIN classes c ON s.class_id = c.id
       WHERE fp.id = ?`,
      [id],
    );
    return rows[0];
  }

  // Get payments by student
  static async getPaymentsByStudent(studentId) {
    const [rows] = await pool.query(
      `SELECT fp.* FROM fee_payments fp
       WHERE fp.student_id = ? AND (fp.is_deleted = FALSE OR fp.is_deleted IS NULL)
       ORDER BY fp.payment_date DESC`,
      [studentId],
    );
    return rows;
  }

  // Update payment status
  static async updatePaymentStatus(id, status) {
    await pool.query("UPDATE fee_payments SET status = ? WHERE id = ?", [
      status,
      id,
    ]);
    return true;
  }

  // Delete payment (soft delete)
  static async deletePayment(id) {
    const [result] = await pool.query(
      "UPDATE fee_payments SET is_deleted = TRUE WHERE id = ?",
      [id],
    );
    return result.affectedRows > 0;
  }

  // Generate unique receipt number
  static async generateReceiptNo(schoolId) {
    const date = new Date();
    const prefix = `RCP${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}`;

    const [rows] = await pool.query(
      `SELECT receipt_no FROM fee_payments fp
       JOIN students s ON fp.student_id = s.id
       JOIN users u ON s.user_id = u.id
       WHERE u.school_id = ? AND fp.receipt_no LIKE ?
       ORDER BY fp.id DESC LIMIT 1`,
      [schoolId, `${prefix}%`],
    );

    if (rows.length === 0) {
      return `${prefix}0001`;
    }

    const lastNumber = parseInt(rows[0].receipt_no.slice(-4)) + 1;
    return `${prefix}${String(lastNumber).padStart(4, "0")}`;
  }

  // Get fee summary for school
  static async getFeeSummary(schoolId, academicYear) {
    const [totalCollected] = await pool.query(
      `SELECT COALESCE(SUM(fp.amount), 0) as total
       FROM fee_payments fp
       JOIN students s ON fp.student_id = s.id
       JOIN users u ON s.user_id = u.id
       WHERE u.school_id = ? AND fp.status = ? AND YEAR(fp.payment_date) = ?`,
      [schoolId, "confirmed", academicYear || new Date().getFullYear()],
    );

    const [totalExpected] = await pool.query(
      `SELECT COALESCE(SUM(fs.amount), 0) as total
       FROM fee_structures fs
       JOIN classes c ON fs.class_id = c.id
       WHERE c.school_id = ? AND fs.status = ?`,
      [schoolId, "active"],
    );

    const [studentCount] = await pool.query(
      `SELECT COUNT(*) as count FROM students s
       JOIN users u ON s.user_id = u.id
       WHERE u.school_id = ? AND u.status = ?`,
      [schoolId, "active"],
    );

    return {
      totalCollected: totalCollected[0].total,
      totalExpected: totalExpected[0].total * studentCount[0].count,
      pendingAmount:
        totalExpected[0].total * studentCount[0].count -
        totalCollected[0].total,
    };
  }
}

module.exports = FeeModel;
