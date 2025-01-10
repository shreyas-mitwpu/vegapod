import { useState, useCallback } from "react";
import axios from "axios";

const useJSONServer = (baseURL = "http://localhost:3000") => {
  // State to manage loading and error states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // GET: Fetch all sensor data instances (rawData)
  const fetchRawData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${baseURL}/rawData`);
      return response.data;
    } catch (err: any) {
      setError(err.message || "Failed to fetch raw data");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [baseURL]);

  // POST: Add a new sensor data instance to rawData
  const addRawData = useCallback(
    async (newData: any) => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.post(`${baseURL}/rawData`, newData);
        return response.data;
      } catch (err: any) {
        setError(err.message || "Failed to add raw data");
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [baseURL]
  );

  // GET: Fetch all error logs
  const fetchErrors = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${baseURL}/errors`);
      return response.data;
    } catch (err: any) {
      setError(err.message || "Failed to fetch errors");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [baseURL]);

  // POST: Add a new error log
  const addError = useCallback(
    async (newError: any) => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.post(`${baseURL}/errors`, newError);
        return response.data;
      } catch (err: any) {
        setError(err.message || "Failed to add error");
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [baseURL]
  );

  const addRun = useCallback(
    async (newRun: any) => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.post(`${baseURL}/runs`, newRun);
        return response.data;
      } catch (err: any) {
        setError(err.message || "Failed to add run");
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [baseURL]
  );
  const getAllRuns = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${baseURL}/runs`);
      return response.data;
    } catch (err: any) {
      setError(err.message || "Failed to fetch runs");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [baseURL]);
  const getRunById = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${baseURL}/runs:${id}`);
      return response.data;
    } catch (err: any) {
      setError(err.message || "Failed to fetch run");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [baseURL]);

  return {
    fetchRawData,
    addRawData,
    fetchErrors,
    addError,
    loading,
    error,
    addRun,
    getAllRuns,
    getRunById
  };
};

export default useJSONServer;
