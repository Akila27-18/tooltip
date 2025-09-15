import React, { useEffect, useState } from "react";
import Spinner from "../components/Spinner";

const withDataFetching = (WrappedComponent, fetchDataFn) => {
  return function DataFetchingHOC(props) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
      const loadData = async () => {
        try {
          setLoading(true);
          const result = await fetchDataFn();
          setData(result);
        } catch (err) {
          setError(err.message || "Something went wrong!");
        } finally {
          setLoading(false);
        }
      };

      loadData();
    }, []);

    if (loading) return <Spinner />;
    if (error)
      return (
        <div className="p-4 bg-red-100 text-red-600 rounded-lg">
          Error: {error}
        </div>
      );

    return <WrappedComponent data={data} {...props} />;
  };
};

export default withDataFetching;
