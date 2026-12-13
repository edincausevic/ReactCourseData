import { useCallback, useEffect, useState } from "react";

export default function useFetch(url, options) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const key = JSON.stringify(options);

  const fetchData = useCallback(() => {
    setLoading(true);
    setError(null);

    return fetch(url, key ? JSON.parse(key) : undefined)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setData(data);
      })
      .catch((e) => {
        setError(e instanceof Error ? e : new Error(String(e)));
      })
      .finally(() => {
        setLoading(false);
      });
  }, [url, key]);

  useEffect(() => {
    let active = true;

    void Promise.resolve().then(() => {
      if (active) return fetchData();
    });

    return () => {
      active = false;
    };
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}
