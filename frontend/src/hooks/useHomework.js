import { useState, useEffect, useCallback } from "react";
import { homeworkApi } from "../api";

export function useHomework(initialParams = {}) {
  const [homework, setHomework] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchHomework = useCallback(
    async (params = {}) => {
      setLoading(true);
      setError(null);
      try {
        const response = await homeworkApi.getAll({
          ...initialParams,
          ...params,
        });
        if (response.success) {
          setHomework(response.data.homework || response.data);
          setPagination(response.data.pagination);
        }
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch homework");
      } finally {
        setLoading(false);
      }
    },
    [initialParams],
  );

  const createHomework = useCallback(
    async (data) => {
      try {
        const response = await homeworkApi.create(data);
        if (response.success) {
          await fetchHomework();
        }
        return response;
      } catch (err) {
        return {
          success: false,
          message: err.response?.data?.message || "Failed to create homework",
        };
      }
    },
    [fetchHomework],
  );

  const updateHomework = useCallback(
    async (id, data) => {
      try {
        const response = await homeworkApi.update(id, data);
        if (response.success) {
          await fetchHomework();
        }
        return response;
      } catch (err) {
        return {
          success: false,
          message: err.response?.data?.message || "Failed to update homework",
        };
      }
    },
    [fetchHomework],
  );

  const deleteHomework = useCallback(
    async (id) => {
      try {
        const response = await homeworkApi.delete(id);
        if (response.success) {
          await fetchHomework();
        }
        return response;
      } catch (err) {
        return {
          success: false,
          message: err.response?.data?.message || "Failed to delete homework",
        };
      }
    },
    [fetchHomework],
  );

  useEffect(() => {
    fetchHomework();
  }, []);

  return {
    homework,
    pagination,
    loading,
    error,
    fetchHomework,
    createHomework,
    updateHomework,
    deleteHomework,
  };
}
