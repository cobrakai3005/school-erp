// const { pool } = require("../config/database");
// const HomeworkModel = require("../models/HomeworkModel");

// const HomeworkSubmissionModel = require("../models/HomeworkSubmissionModel");

// const StudentModel = require("../models/StudentModel");

// class HomeworkSubmissionController {
//   //  CREATE
//   // static async create(req, res) {
//   //   const connection = await pool.getConnection();

//   //   try {
//   //     await connection.beginTransaction();

//   //     const schoolId = req.schoolId;

//   //     const { homework_id, student_id, submission_date, remarks } = req.body;

//   //     // Validate homework
//   //     const homework = await HomeworkModel.findById(homework_id);

//   //     if (!homework || homework.school_id != schoolId) {
//   //       await connection.rollback();

//   //       return res.status(404).json({
//   //         success: false,
//   //         message: "Homework not found",
//   //       });
//   //     }

//   //     // Validate student
//   //     const student = await StudentModel.findById(student_id);
//   //     console.log(student);

//   //     if (!student || student.school_id != schoolId) {
//   //       await connection.rollback();

//   //       return res.status(404).json({
//   //         success: false,
//   //         message: "Student not found",
//   //       });
//   //     }

//   //     // File upload
//   //     let attachment = null;

//   //     if (req.file) {
//   //       attachment = `${req.protocol}://${req.get(
//   //         "host",
//   //       )}/uploads/${req.file.filename}`;
//   //     }

//   //     // Create submission
//   //     const submissionId = await HomeworkSubmissionModel.create(
//   //       {
//   //         homework_id,
//   //         student_id,
//   //         submission_date,
//   //         attachment,
//   //         remarks,
//   //       },
//   //       connection,
//   //     );

//   //     await connection.commit();

//   //     res.status(201).json({
//   //       success: true,
//   //       message: "Homework submitted successfully",
//   //       data: {
//   //         id: submissionId,
//   //       },
//   //     });
//   //   } catch (error) {
//   //     await connection.rollback();

//   //     console.error("Create Homework Submission Error:", error);

//   //     res.status(500).json({
//   //       success: false,
//   //       message: "Internal server error",
//   //     });
//   //   } finally {
//   //     connection.release();
//   //   }
//   // }

//   // Controller/HomeworkSubmissionController.js

//   static async create(req, res) {
//     const connection = await pool.getConnection();
//     try {
//       await connection.beginTransaction();

//       const schoolId = req.schoolId;
//       const authStudentId = req.user.studentId; // Get ID from JWT/Auth middleware, not body
//       const { homework_id, submission_date, remarks } = req.body;

//       // 1. Check if already submitted
//       const existing = await HomeworkSubmissionModel.alreadySubmitted(
//         homework_id,
//         authStudentId,
//       );
//       console.log("Already submitted", existing);

//       if (existing) {
//         return res
//           .status(400)
//           .json({ success: false, message: "Already submitted" });
//       }

//       // 2. Validate homework exists and belongs to school
//       const homework = await HomeworkModel.findById(homework_id);
//       console.log("homework", homework);

//       return res.json("Hello");
//       if (!homework || homework.school_id != schoolId) {
//         return res.status(404).json({ message: "Homework not found" });
//       }

//       // 3. File handling...
//       let attachment = req.file ? `...` : null;

//       // 4. Create - use authStudentId
//       const submissionId = await HomeworkSubmissionModel.create(
//         {
//           homework_id,
//           student_id: authStudentId, // Forced
//           submission_date,
//           attachment,
//           remarks,
//         },
//         connection,
//       );

//       await connection.commit();
//       // ... response
//     } catch (error) {
//       await connection.rollback();
//       // ... error handling
//     } finally {
//       connection.release();
//     }
//   }

//   // static async create(req, res) {
//   //   try {
//   //     const schoolId = console.log(req.user.school_id);
//   //     const data = req.body;
//   //     console.log("create controller");

//   //     //Verify Homework exists
//   //     const [homework] = await pool.query(
//   //       `
//   //       select  ha.id from homework_assignments ha
//   //       join students st ON st.class_id = ha.class_id
//   //       where ha.id = ?
//   //       `,
//   //       [data.homework_id],
//   //     );
//   //     console.log(homework[0]);

//   //     return res.json("HI");
//   //   } catch (error) {
//   //     console.log(error);

//   //     return res.json("HI Error");
//   //   }
//   // }
//   static async update(req, res) {
//     // ... (connection logic)
//     try {
//       const { id } = req.params;
//       const authStudentId = req.user.studentId;

//       const submission = await HomeworkSubmissionModel.findById(id);

//       // SECURITY: Ensure the student OWNS this submission
//       if (submission.student_id !== authStudentId) {
//         return res
//           .status(403)
//           .json({ message: "You can only edit your own submissions" });
//       }

//       // Filter updates: Only allow remarks and attachment
//       const updates = {
//         remarks: req.body.remarks,
//         attachment: req.file ? `...` : submission.attachment,
//       };

//       await HomeworkSubmissionModel.update(id, updates, connection);
//       // ...

//       await connection.commit();

//       res.status(200).json({
//         success: true,
//         message: "Homework submission updated successfully",
//       });
//     } catch (error) {
//       await connection.rollback();

//       console.error("Update Homework Submission Error:", error);

//       res.status(500).json({
//         success: false,
//         message: "Internal server error",
//       });
//     }
//   }
//   //  GET ALL
//   static async getAll(req, res) {
//     try {
//       const schoolId = req.schoolId;

//       const {
//         page = 1,
//         limit = 10,
//         class_id,
//         student_id,
//         homework_id,
//         search,
//       } = req.query;

//       const result = await HomeworkSubmissionModel.findBySchool(
//         schoolId,
//         parseInt(page),
//         parseInt(limit),
//         {
//           class_id,
//           student_id,
//           homework_id,
//           search,
//         },
//       );

//       res.status(200).json({
//         success: true,
//         data: result,
//       });
//     } catch (error) {
//       console.error("Get Homework Submission Error:", error);

//       res.status(500).json({
//         success: false,
//         message: "Internal server error",
//       });
//     }
//   }

//   //  GET BY ID
//   static async getById(req, res) {
//     try {
//       const { id } = req.params;
//       const schoolId = req.schoolId;

//       const submission = await HomeworkSubmissionModel.findById(id);

//       if (!submission) {
//         return res.status(404).json({
//           success: false,
//           message: "Homework submission not found",
//         });
//       }

//       // School access check
//       if (submission.school_id != schoolId) {
//         return res.status(403).json({
//           success: false,
//           message: "Access denied",
//         });
//       }

//       res.status(200).json({
//         success: true,
//         data: submission,
//       });
//     } catch (error) {
//       console.error("Get Homework Submission By ID Error:", error);

//       res.status(500).json({
//         success: false,
//         message: "Internal server error",
//       });
//     }
//   }

//   //  UPDATE
//   // static async update(req, res) {
//   //   const connection = await pool.getConnection();

//   //   try {
//   //     await connection.beginTransaction();

//   //     const { id } = req.params;
//   //     const schoolId = req.schoolId;

//   //     const updates = req.body;

//   //     const submission = await HomeworkSubmissionModel.findById(id);

//   //     if (!submission) {
//   //       await connection.rollback();

//   //       return res.status(404).json({
//   //         success: false,
//   //         message: "Homework submission not found",
//   //       });
//   //     }

//   //     // School access check
//   //     if (submission.school_id != schoolId) {
//   //       await connection.rollback();

//   //       return res.status(403).json({
//   //         success: false,
//   //         message: "Access denied",
//   //       });
//   //     }

//   //     // File upload
//   //     if (req.file) {
//   //       updates.attachment = `${req.protocol}://${req.get(
//   //         "host",
//   //       )}/uploads/${req.file.filename}`;
//   //     }

//   //     await HomeworkSubmissionModel.update(id, updates, connection);

//   //     await connection.commit();

//   //     res.status(200).json({
//   //       success: true,
//   //       message: "Homework submission updated successfully",
//   //     });
//   //   } catch (error) {
//   //     await connection.rollback();

//   //     console.error("Update Homework Submission Error:", error);

//   //     res.status(500).json({
//   //       success: false,
//   //       message: "Internal server error",
//   //     });
//   //   } finally {
//   //     connection.release();
//   //   }
//   // }

//   //  DELETE
//   static async delete(req, res) {
//     const connection = await pool.getConnection();

//     try {
//       await connection.beginTransaction();

//       const { id } = req.params;
//       const schoolId = req.schoolId;

//       const submission = await HomeworkSubmissionModel.findById(id);

//       if (!submission) {
//         await connection.rollback();

//         return res.status(404).json({
//           success: false,
//           message: "Homework submission not found",
//         });
//       }

//       // School access check
//       if (submission.school_id != schoolId) {
//         await connection.rollback();

//         return res.status(403).json({
//           success: false,
//           message: "Access denied",
//         });
//       }

//       await HomeworkSubmissionModel.delete(id, connection);

//       await connection.commit();

//       res.status(200).json({
//         success: true,
//         message: "Homework submission deleted successfully",
//       });
//     } catch (error) {
//       await connection.rollback();

//       console.error("Delete Homework Submission Error:", error);

//       res.status(500).json({
//         success: false,
//         message: "Internal server error",
//       });
//     } finally {
//       connection.release();
//     }
//   }
// }

// module.exports = HomeworkSubmissionController;
const { pool } = require("../config/database");
const HomeworkModel = require("../models/HomeworkModel");
const HomeworkSubmissionModel = require("../models/HomeworkSubmissionModel");
const StudentModel = require("../models/StudentModel");
const TeacherModel = require("../models/TeacherModel");

class HomeworkSubmissionController {
  static async create(req, res) {
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      const schoolId = req.schoolId;
      const { homework_id, student_id, submission_date, remarks } = req.body;

      // Validate student belongs to school
      const student = await StudentModel.findById(student_id);
      if (!student || student.school_id != schoolId) {
        await connection.rollback();
        return res
          .status(404)
          .json({ success: false, message: "Student not found" });
      }

      // Check if already submitted
      const existing = await HomeworkSubmissionModel.alreadySubmitted(
        homework_id,
        student_id,
      );

      if (existing) {
        await connection.rollback();
        return res
          .status(400)
          .json({ success: false, message: "Already submitted" });
      }

      // Validate homework exists and belongs to school
      const homework = await HomeworkModel.findById(homework_id);

      if (!homework || homework.school_id != schoolId) {
        await connection.rollback();
        return res
          .status(404)
          .json({ success: false, message: "Homework not found" });
      }

      // File handling
      let attachment = null;
      if (req.file) {
        attachment = `${req.protocol}://${req.get(
          "host",
        )}/uploads/${req.file.filename}`;
      }

      // Create submission
      const submissionId = await HomeworkSubmissionModel.create(
        {
          homework_id,
          student_id,
          submission_date,
          attachment,
          remarks,
        },
        connection,
      );

      await connection.commit();

      res.status(201).json({
        success: true,
        message: "Homework submitted successfully",
        data: {
          id: submissionId,
        },
      });
    } catch (error) {
      await connection.rollback();

      console.error("Create Homework Submission Error:", error);

      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    } finally {
      connection.release();
    }
  }

  static async update(req, res) {
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      const { id } = req.params;
      const schoolId = req.schoolId;

      const submission = await HomeworkSubmissionModel.findById(id);

      if (!submission) {
        await connection.rollback();
        return res.status(404).json({
          success: false,
          message: "Homework submission not found",
        });
      }

      // School access check
      if (submission.school_id != schoolId) {
        await connection.rollback();
        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      // Filter updates: only allow remarks and attachment
      const updates = {
        remarks: req.body.remarks,
      };

      if (req.file) {
        updates.attachment = `${req.protocol}://${req.get(
          "host",
        )}/uploads/${req.file.filename}`;
      }

      await HomeworkSubmissionModel.update(id, updates, connection);

      await connection.commit();

      res.status(200).json({
        success: true,
        message: "Homework submission updated successfully",
      });
    } catch (error) {
      await connection.rollback();

      console.error("Update Homework Submission Error:", error);

      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    } finally {
      connection.release();
    }
  }

  static async getAll(req, res) {
    try {
      const schoolId = req.schoolId;
      const userType = req.user?.user_type;
      const userId = req.user?.id;

      const teacher = await TeacherModel.findByUserId(userId);
      // console.log("teacher", teaher);

      const {
        page = 1,
        limit = 10,
        class_id,
        student_id,
        homework_id,
        search,
      } = req.query;

      // Teachers can only view submissions for their own assignments
      let filters = { class_id, student_id, homework_id, search };
      if (userType === "teacher") {
        // Get teacher's homework IDs to filter submissions
        const teacherHomework = await HomeworkModel.findByTeacherId(teacher.id);

        const teacherHomeworkIds = teacherHomework.map((hw) => hw.id);

        if (teacherHomeworkIds.length === 0) {
          return res.status(200).json({
            success: true,
            data: {
              submissions: [],
              pagination: {
                total: 0,
                page: 1,
                limit,
                totalPages: 0,
              },
            },
          });
        }

        filters.teacherHomeworkIds = teacherHomeworkIds;
      }

      const result = await HomeworkSubmissionModel.findBySchool(
        schoolId,
        parseInt(page),
        parseInt(limit),
        filters,
      );

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error("Get Homework Submission Error:", error);

      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }

  static async getById(req, res) {
    try {
      const { id } = req.params;
      const schoolId = req.schoolId;
      const userType = req.user?.user_type;
      const userId = req.user?.id;

      const submission = await HomeworkSubmissionModel.findById(id);

      if (!submission) {
        return res.status(404).json({
          success: false,
          message: "Homework submission not found",
        });
      }

      // School access check
      if (submission.school_id != schoolId) {
        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      // Teachers can view submissions for their own assignments
      if (userType === "teacher") {
        const homework = await HomeworkModel.findById(submission.homework_id);
        if (!homework) {
          return res.status(403).json({
            success: false,
            message: "You can only view submissions for your own assignments",
          });
        }
      }

      res.status(200).json({
        success: true,
        data: submission,
      });
    } catch (error) {
      console.error("Get Homework Submission By ID Error:", error);

      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }

  static async delete(req, res) {
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      const { id } = req.params;
      const schoolId = req.schoolId;

      const submission = await HomeworkSubmissionModel.findById(id);

      if (!submission) {
        await connection.rollback();

        return res.status(404).json({
          success: false,
          message: "Homework submission not found",
        });
      }

      // School access check
      if (submission.school_id != schoolId) {
        await connection.rollback();

        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      await HomeworkSubmissionModel.delete(id, connection);

      await connection.commit();

      res.status(200).json({
        success: true,
        message: "Homework submission deleted successfully",
      });
    } catch (error) {
      await connection.rollback();

      console.error("Delete Homework Submission Error:", error);

      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    } finally {
      connection.release();
    }
  }

  // Grade a homework submission (teachers only)
  static async grade(req, res) {
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      const { id } = req.params;
      const schoolId = req.schoolId;
      const userId = req.user?.id;
      const { marks, feedback } = req.body;

      const submission = await HomeworkSubmissionModel.findById(id);

      if (!submission) {
        await connection.rollback();
        return res.status(404).json({
          success: false,
          message: "Homework submission not found",
        });
      }

      // School access check
      if (submission.school_id != schoolId) {
        await connection.rollback();
        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      // Validate marks
      if (marks !== undefined && (marks < 0 || marks > 100)) {
        await connection.rollback();
        return res.status(400).json({
          success: false,
          message: "Marks must be between 0 and 100",
        });
      }

      // Update submission with grade
      await HomeworkSubmissionModel.update(
        id,
        {
          marks,
          feedback,
        },
        connection
      );

      await connection.commit();

      res.status(200).json({
        success: true,
        message: "Homework graded successfully",
      });
    } catch (error) {
      await connection.rollback();

      console.error("Grade Homework Submission Error:", error);

      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    } finally {
      connection.release();
    }
  }

  // Get submissions for a specific homework
  static async getByHomework(req, res) {
    try {
      const { homeworkId } = req.params;
      const schoolId = req.schoolId;

      // Validate homework belongs to school
      const homework = await HomeworkModel.findById(homeworkId);

      if (!homework || homework.school_id != schoolId) {
        return res.status(404).json({
          success: false,
          message: "Homework not found",
        });
      }

      const submissions = await HomeworkSubmissionModel.findByHomeworkId(homeworkId);

      res.status(200).json({
        success: true,
        data: submissions,
      });
    } catch (error) {
      console.error("Get Submissions By Homework Error:", error);

      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }

  // Get student's own submissions
  static async getMySubmissions(req, res) {
    try {
      const userId = req.user?.id;

      // Get student record
      const student = await StudentModel.findByUserId(userId);

      if (!student) {
        return res.status(404).json({
          success: false,
          message: "Student not found",
        });
      }

      const submissions = await HomeworkSubmissionModel.findByStudentId(student.id);

      res.status(200).json({
        success: true,
        data: submissions,
      });
    } catch (error) {
      console.error("Get My Submissions Error:", error);

      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }
}

module.exports = HomeworkSubmissionController;
