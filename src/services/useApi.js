import { useState, useEffect } from 'react';

// Custom hook for API state management
const useApi = (apiFunction, dependencies = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const execute = async (...args) => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiFunction(...args);
      setData(result.data);
      return result;
    } catch (err) {
      setError(err);
      console.error('useApi error:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setData(null);
    setError(null);
    setLoading(false);
  };

  // Auto-execute if dependencies change (for GET requests)
  useEffect(() => {
    if (dependencies.length > 0 && apiFunction) {
      execute();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  return {
    data,
    loading,
    error,
    execute,
    reset
  };
};

// Hook specifically for fetching data on mount
export const useApiData = (apiFunction, ...args) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiFunction(...args);
      setData(result.data);
      return result;
    } catch (err) {
      setError(err);
      console.error('useApiData error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    data,
    loading,
    error,
    refetch
  };
};

// Hook for mutations (POST, PUT, DELETE)
export const useApiMutation = (apiFunction) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const execute = async (...args) => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(false);
      const result = await apiFunction(...args);
      setSuccess(true);
      return result;
    } catch (err) {
      setError(err);
      console.error('useApiMutation error:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setError(null);
    setSuccess(false);
    setLoading(false);
  };

  return {
    execute,
    loading,
    error,
    success,
    reset
  };
};

export default useApi;