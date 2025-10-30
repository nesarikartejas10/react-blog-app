import { useEffect, useState } from "react";

const useFetch = (url) => {
  const [data, setData] = useState([]);
  const [isPending, setIsPending] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok)
          throw Error("Could not fetch data from that resource!!!");
        const data = await response.json();
        setData(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsPending(false);
      }
    };

    setTimeout(() => {
      fetchData();
    }, 1000);
  }, []);

  return { data, isPending, error };
};

export default useFetch;
