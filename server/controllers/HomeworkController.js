// const { pool } = require("../config/database.js");
// const HomeworkModel = require("../models/HomeworkModel.js");
// const TeacherModel = require("../models/TeacherModel.js");

// class HomeworkController {
//   //  CREATE HOMEWORK
//   static async create(req, res) {
//     const connection = await pool.getConnection();

//     try {
//       await connection.beginTransaction();

//       const schoolId = req.schoolId || req.user.schoolId;
//       console.log(schoolId);

//       const {
//         class_id,
//         subject,
//         title,
//         description,
//         given_date,
//         submission_date,
//         teacher_id,
//       } = req.body;

//       // Validate class
//       const classExists = await HomeworkModel.validateClass(class_id, schoolId);

//       if (!classExists) {
//         await connection.rollback();

//         return res.status(404).json({
//           success: false,
//           message: "Class not found",
//         });
//       }
//       console.log(classExists);

//       // Validate teacher
//       const teacher = await TeacherModel.findById(teacher_id);

//       if (!teacher || teacher.school_id != schoolId) {
//         await connection.rollback();

//         return res.status(404).json({
//           success: false,
//           message: "Teacher not found",
//         });
//       }

//       // Validate dates
//       if (new Date(submission_date) < new Date(given_date)) {
//         await connection.rollback();

//         return res.status(400).json({
//           success: false,
//           message: "Submission date cannot be before given date",
//         });
//       }

//       // File upload
//       let attachment = null;

//       if (req.file) {
//         attachment = `${req.protocol}://${req.get(
//           "host",
//         )}/uploads/${req.file.filename}`;
//       }

//       // Create homework
//       const homeworkId = await HomeworkModel.create(
//         {
//           class_id,
//           subject,
//           title,
//           description,
//           given_date,
//           submission_date,
//           teacher_id,
//           attachment,
//         },
//         connection,
//       );

//       await connection.commit();

//       res.status(201).json({
//         success: true,
//         message: "Homework created successfully",
//         data: {
//           id: homeworkId,
//         },
//       });
//     } catch (error) {
//       await connection.rollback();

//       console.error("Create Homework Error:", error);

//       res.status(500).json({
//         success: false,
//         message: "Internal server error",
//       });
//     } finally {
//       connection.release();
//     }
//   }

//   //GET ALL HOMEWORK
//   static async getAll(req, res) {
//     try {
//       const schoolId = req.schoolId;

//       const {
//         page = 1,
//         limit = 10,
//         class_id,
//         subject,
//         teacher_id,
//         search,
//       } = req.query;

//       const result = await HomeworkModel.findBySchool(
//         schoolId,
//         parseInt(page),
//         parseInt(limit),
//         {
//           class_id,
//           subject,
//           teacher_id,
//           search,
//         },
//       );

//       res.status(200).json({
//         success: true,
//         data: result,
//       });
//     } catch (error) {
//       console.error("Get Homework Error:", error);

//       res.status(500).json({
//         success: false,
//         message: "Internal server error",
//       });
//     }
//   }

//   //GET HOMEWORK BY ID
//   static async getById(req, res) {
//     try {
//       const { id } = req.params;
//       const schoolId = req.schoolId;

//       const homework = await HomeworkModel.findById(id);

//       if (!homework) {
//         return res.status(404).json({
//           success: false,
//           message: "Homework not found",
//         });
//       }

//       // School access check
//       if (homework.school_id != schoolId) {
//         return res.status(403).json({
//           success: false,
//           message: "Access denied",
//         });
//       }

//       res.status(200).json({
//         success: true,
//         data: homework,
//       });
//     } catch (error) {
//       console.error("Get Homework By ID Error:", error);

//       res.status(500).json({
//         success: false,
//         message: "Internal server error",
//       });
//     }
//   }

//   //UPDATE HOMEWORK
//   static async update(req, res) {
//     const connection = await pool.getConnection();

//     try {
//       await connection.beginTransaction();

//       const { id } = req.params;
//       const schoolId = req.schoolId;

//       const updates = req.body;

//       const homework = await HomeworkModel.findById(id);

//       if (!homework) {
//         await connection.rollback();

//         return res.status(404).json({
//           success: false,
//           message: "Homework not found",
//         });
//       }

//       // School access check
//       if (homework.school_id != schoolId) {
//         await connection.rollback();

//         return res.status(403).json({
//           success: false,
//           message: "Access denied",
//         });
//       }

//       // File upload
//       if (req.file) {
//         updates.attachment = `${req.protocol}://${req.get(
//           "host",
//         )}/uploads/${req.file.filename}`;
//       }

//       // Validate dates
//       if (updates.given_date && updates.submission_date) {
//         if (new Date(updates.submission_date) < new Date(updates.given_date)) {
//           await connection.rollback();

//           return res.status(400).json({
//             success: false,
//             message: "Submission date cannot be before given date",
//           });
//         }
//       }

//       await HomeworkModel.update(id, updates, connection);

//       await connection.commit();

//       res.status(200).json({
//         success: true,
//         message: "Homework updated successfully",
//       });
//     } catch (error) {
//       await connection.rollback();

//       console.error("Update Homework Error:", error);

//       res.status(500).json({
//         success: false,
//         message: "Internal server error",
//       });
//     } finally {
//       connection.release();
//     }
//   }

//   //DELETE HOMEWORK
//   static async delete(req, res) {
//     const connection = await pool.getConnection();

//     try {
//       await connection.beginTransaction();

//       const { id } = req.params;
//       const schoolId = req.schoolId;

//       const homework = await HomeworkModel.findById(id);

//       if (!homework) {
//         await connection.rollback();

//         return res.status(404).json({
//           success: false,
//           message: "Homework not found",
//         });
//       }

//       // School access check
//       if (homework.school_id != schoolId) {
//         await connection.rollback();

//         return res.status(403).json({
//           success: false,
//           message: "Access denied",
//         });
//       }

//       await HomeworkModel.delete(id, connection);

//       await connection.commit();

//       res.status(200).json({
//         success: true,
//         message: "Homework deleted successfully",
//       });
//     } catch (error) {
//       await connection.rollback();

//       console.error("Delete Homework Error:", error);

//       res.status(500).json({
//         success: false,
//         message: "Internal server error",
//       });
//     } finally {
//       connection.release();
//     }
//   }

//   //GET HOMEWORK BY CLASS
//   static async getByClass(req, res) {
//     try {
//       const { classId } = req.params;
//       const schoolId = req.schoolId;

//       // Validate class belongs to school
//       const classExists = await HomeworkModel.validateClass(classId, schoolId);

//       if (!classExists) {
//         return res.status(404).json({
//           success: false,
//           message: "Class not found",
//         });
//       }

//       const homework = await HomeworkModel.findByClassId(classId);

//       res.status(200).json({
//         success: true,
//         data: homework,
//       });
//     } catch (error) {
//       console.error("Get Homework By Class Error:", error);

//       res.status(500).json({
//         success: false,
//         message: "Internal server error",
//       });
//     }
//   }

//   //GET HOMEWORK BY TEACHER
//   static async getByTeacher(req, res) {
//     try {
//       const { teacherId } = req.params;
//       const schoolId = req.schoolId;

//       // Validate teacher
//       const teacher = await TeacherModel.findById(teacherId);

//       if (!teacher || teacher.school_id != schoolId) {
//         return res.status(404).json({
//           success: false,
//           message: "Teacher not found",
//         });
//       }

//       const homework = await HomeworkModel.findByTeacherId(teacherId);

//       res.status(200).json({
//         success: true,
//         data: homework,
//       });
//     } catch (error) {
//       console.error("Get Homework By Teacher Error:", error);

//       res.status(500).json({
//         success: false,
//         message: "Internal server error",
//       });
//     }
//   }
// }

// module.exports = HomeworkController;

const { pool } = require("../config/database.js");
const HomeworkModel = require("../models/HomeworkModel.js");
const TeacherModel = require("../models/TeacherModel.js");

class HomeworkController {
  static async create(req, res) {
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      const schoolId = req.schoolId || req.user.schoolId;

      const {
        class_id,
        subject,
        title,
        description,
        given_date,
        submission_date,
        teacher_id,
      } = req.body;

      // Validate class
      const classExists = await HomeworkModel.validateClass(class_id, schoolId);

      if (!classExists) {
        await connection.rollback();

        return res.status(404).json({
          success: false,
          message: "Class not found",
        });
      }

      // Validate teacher
      const teacher = await TeacherModel.findById(teacher_id);

      if (!teacher || teacher.school_id != schoolId) {
        await connection.rollback();

        return res.status(404).json({
          success: false,
          message: "Teacher not found",
        });
      }

      // Validate dates
      if (new Date(submission_date) < new Date(given_date)) {
        await connection.rollback();

        return res.status(400).json({
          success: false,
          message: "Submission date cannot be before given date",
        });
      }

      // File upload
      let attachment = null;

      if (req.file) {
        attachment = `${req.protocol}://${req.get(
          "host",
        )}/uploads/${req.file.filename}`;
      }

      // Create homework
      const homeworkId = await HomeworkModel.create(
        {
          class_id,
          subject,
          title,
          description,
          given_date,
          submission_date,
          teacher_id,
          attachment,
        },
        connection,
      );

      await connection.commit();

      res.status(201).json({
        success: true,
        message: "Homework created successfully",
        data: {
          id: homeworkId,
        },
      });
    } catch (error) {
      await connection.rollback();

      console.error("Create Homework Error:", error);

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

      const {
        page = 1,
        limit = 10,
        class_id,
        subject,
        teacher_id,
        search,
      } = req.query;

      const result = await HomeworkModel.findBySchool(
        schoolId,
        parseInt(page),
        parseInt(limit),
        {
          class_id,
          subject,
          teacher_id,
          search,
        },
      );

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error("Get Homework Error:", error);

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

      const homework = await HomeworkModel.findById(id);

      if (!homework) {
        return res.status(404).json({
          success: false,
          message: "Homework not found",
        });
      }

      // School access check
      if (homework.school_id != schoolId) {
        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      res.status(200).json({
        success: true,
        data: homework,
      });
    } catch (error) {
      console.error("Get Homework By ID Error:", error);

      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }

  static async update(req, res) {
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      const { id } = req.params;
      const schoolId = req.schoolId;

      const updates = req.body;

      const homework = await HomeworkModel.findById(id);

      if (!homework) {
        await connection.rollback();

        return res.status(404).json({
          success: false,
          message: "Homework not found",
        });
      }

      // School access check
      if (homework.school_id != schoolId) {
        await connection.rollback();

        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      // File upload
      if (req.file) {
        updates.attachment = `${req.protocol}://${req.get(
          "host",
        )}/uploads/${req.file.filename}`;
      }

      // Validate dates
      if (updates.given_date && updates.submission_date) {
        if (new Date(updates.submission_date) < new Date(updates.given_date)) {
          await connection.rollback();

          return res.status(400).json({
            success: false,
            message: "Submission date cannot be before given date",
          });
        }
      }

      await HomeworkModel.update(id, updates, connection);

      await connection.commit();

      res.status(200).json({
        success: true,
        message: "Homework updated successfully",
      });
    } catch (error) {
      await connection.rollback();

      console.error("Update Homework Error:", error);

      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    } finally {
      connection.release();
    }
  }

  static async delete(req, res) {
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      const { id } = req.params;
      const schoolId = req.schoolId;

      const homework = await HomeworkModel.findById(id);

      if (!homework) {
        await connection.rollback();

        return res.status(404).json({
          success: false,
          message: "Homework not found",
        });
      }

      // School access check
      if (homework.school_id != schoolId) {
        await connection.rollback();

        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      await HomeworkModel.delete(id, connection);

      await connection.commit();

      res.status(200).json({
        success: true,
        message: "Homework deleted successfully",
      });
    } catch (error) {
      await connection.rollback();

      console.error("Delete Homework Error:", error);

      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    } finally {
      connection.release();
    }
  }

  static async getByClass(req, res) {
    try {
      const { classId } = req.params;
      const schoolId = req.schoolId;

      // Validate class belongs to school
      const classExists = await HomeworkModel.validateClass(classId, schoolId);

      if (!classExists) {
        return res.status(404).json({
          success: false,
          message: "Class not found",
        });
      }

      const homework = await HomeworkModel.findByClassId(classId);

      res.status(200).json({
        success: true,
        data: homework,
      });
    } catch (error) {
      console.error("Get Homework By Class Error:", error);

      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }

  static async getByTeacher(req, res) {
    try {
      const { teacherId } = req.params;
      const schoolId = req.schoolId;

      // Validate teacher
      const teacher = await TeacherModel.findById(teacherId);

      if (!teacher || teacher.school_id != schoolId) {
        return res.status(404).json({
          success: false,
          message: "Teacher not found",
        });
      }

      const homework = await HomeworkModel.findByTeacherId(teacherId);

      res.status(200).json({
        success: true,
        data: homework,
      });
    } catch (error) {
      console.error("Get Homework By Teacher Error:", error);

      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }
}

module.exports = HomeworkController;
