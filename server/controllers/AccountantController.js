const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const { pool } = require("../config/database");

const AccountantModel = require("../models/AccountantModel");
const UserModel = require("../models/UserModel");

class AccountantController {
  // Create accountant
  static async create(req, res) {
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      const accountantData = req.body;
      const schoolId = req.schoolId;
      console.log(schoolId, accountantData);

      // Check employee ID
      const existingEmployee = await AccountantModel.findByEmployeeIdAndSchool(
        accountantData.employee_id,
        schoolId,
      );
      if (existingEmployee) {
        await connection.rollback();

        return res.status(400).json({
          success: false,
          message: "Employee ID already exists",
        });
      }

      // Check email
      const existingEmail = await UserModel.emailExists(accountantData.email);

      if (existingEmail) {
        await connection.rollback();

        return res.status(400).json({
          success: false,
          message: "Email already exists",
        });
      }

      // Generate password
      const rawPassword = accountantData.password || accountantData.employee_id;
      const hashedPassword = await bcrypt.hash(rawPassword, 10);
      console.log(rawPassword, hashedPassword);

      // Create user
      const userId = await UserModel.create({
        school_id: schoolId,
        user_type: "accountant_fee",
        username: accountantData.username || accountantData.employee_id,
        email: accountantData.email,
        password: hashedPassword,
        full_name: accountantData.full_name,
        phone: accountantData.phone,
        address: accountantData.address,
        profile_image: accountantData.profile_image,
      });

      // Create accountant
      const accountantId = await AccountantModel.create(
        {
          employee_id: accountantData.employee_id,
          user_id: userId,
          designation: accountantData.designation,
          type: accountantData.type,
          joining_date: accountantData.joining_date,
          salary: accountantData.salary,
        },
        connection,
      );

      await connection.commit();

      res.status(201).json({
        success: true,
        message: "Accountant created successfully",
        data: {
          id: accountantId,
          user_id: userId,
          temporary_password: rawPassword,
        },
      });
    } catch (error) {
      await connection.rollback();

      console.error("Create Accountant Error:", error);

      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    } finally {
      connection.release();
    }
  }

  // Get all accountants
  static async getAll(req, res) {
    try {
      const schoolId = req.schoolId;

      const { page = 1, limit = 10, status, type, search } = req.query;

      const result = await AccountantModel.findBySchool(
        schoolId,
        parseInt(page),
        parseInt(limit),
        {
          status,
          type,
          search,
        },
      );

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error("Get All Accountants Error:", error);

      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }

  // Get accountant by ID
  static async getById(req, res) {
    try {
      const { id } = req.params;
      const schoolId = req.schoolId;

      const accountant = await AccountantModel.findById(id);

      if (!accountant) {
        return res.status(404).json({
          success: false,
          message: "Accountant not found",
        });
      }

      // School access check
      if (!req.user.isSuperAdmin && accountant.school_id != schoolId) {
        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      res.json({
        success: true,
        data: accountant,
      });
    } catch (error) {
      console.error("Get Accountant Error:", error);

      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }

  // Update accountant
  static async update(req, res) {
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      const { id } = req.params;
      const updateData = req.body;
      const schoolId = req.schoolId;

      const accountant = await AccountantModel.findById(id);

      if (!accountant) {
        await connection.rollback();

        return res.status(404).json({
          success: false,
          message: "Accountant not found",
        });
      }

      // School access check
      if (!req.user.isSuperAdmin && accountant.school_id != schoolId) {
        await connection.rollback();

        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      // Check duplicate email
      if (updateData.email) {
        const existingEmail = await UserModel.emailExists(
          updateData.email,
          accountant.user_id,
        );

        if (existingEmail) {
          await connection.rollback();

          return res.status(400).json({
            success: false,
            message: "Email already exists",
          });
        }
      }

      // Update user data
      const userUpdate = {};

      if (updateData.full_name) userUpdate.full_name = updateData.full_name;

      if (updateData.email) userUpdate.email = updateData.email;

      if (updateData.phone) userUpdate.phone = updateData.phone;

      if (updateData.address) userUpdate.address = updateData.address;

      if (updateData.profile_image)
        userUpdate.profile_image = updateData.profile_image;

      if (Object.keys(userUpdate).length > 0) {
        await UserModel.update(accountant.user_id, userUpdate, connection);
      }

      // Update accountant
      await AccountantModel.update(id, updateData, connection);

      await connection.commit();

      res.json({
        success: true,
        message: "Accountant updated successfully",
      });
    } catch (error) {
      await connection.rollback();

      console.error("Update Accountant Error:", error);

      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    } finally {
      connection.release();
    }
  }

  // Delete accountant
  static async delete(req, res) {
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      const { id } = req.params;
      const schoolId = req.schoolId;

      const accountant = await AccountantModel.findById(id);

      if (!accountant) {
        await connection.rollback();

        return res.status(404).json({
          success: false,
          message: "Accountant not found",
        });
      }

      // School access check
      if (!req.user.isSuperAdmin && accountant.school_id != schoolId) {
        await connection.rollback();

        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      // Soft delete accountant
      await AccountantModel.delete(id, connection);

      // Soft delete user
      await UserModel.delete(accountant.user_id, connection);

      await connection.commit();

      res.json({
        success: true,
        message: "Accountant deleted successfully",
      });
    } catch (error) {
      await connection.rollback();

      console.error("Delete Accountant Error:", error);

      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    } finally {
      connection.release();
    }
  }
}

module.exports = AccountantController;
