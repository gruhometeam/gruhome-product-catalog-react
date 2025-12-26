import { useState, useEffect } from 'react';

const API_URL = 'https://api.sheetbest.com/sheets/5b2159b4-7d08-47a3-a097-e1e8f1c1b7e5';

export const useProducts = () => {
  const [data, setData] = useState({ products: [], headers: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      // Try loading from local storage first for offline support
      const cached = localStorage.getItem('product_catalog_cache');
      if (cached) {
        setData(JSON.parse(cached));
      }

      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Failed to fetch data');
      const products = await response.json();
      
      if (products.length > 0) {
        // Sort by the first column (likely BOOK NAME)
        const firstCol = Object.keys(products[0])[0];
        const sortedProducts = [...products].sort((a, b) => 
          (a[firstCol] || '').toString().localeCompare((b[firstCol] || '').toString())
        );

        const result = {
          products: sortedProducts,
          headers: Object.keys(products[0])
        };
        
        setData(result);
        localStorage.setItem('product_catalog_cache', JSON.stringify(result));
      }
    } catch (err) {
      setError(err.message);
      // If we have cached data, we can ignore the error for now
      if (!localStorage.getItem('product_catalog_cache')) {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { ...data, loading, error, retry: fetchData };
};
