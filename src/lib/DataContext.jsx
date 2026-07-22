import React, { createContext, useContext, useState, useEffect } from "react";

const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      const url = import.meta.env.VITE_SUPABASE_URL;
      const key = import.meta.env.VITE_SUPABASE_KEY;

      if (!url || !key) {
        const errorMsg = "Supabase configuration (VITE_SUPABASE_URL or VITE_SUPABASE_KEY) is missing.";
        console.error(errorMsg);
        if (isMounted) {
          setError(errorMsg);
          setLoading(false);
        }
        return;
      }

      try {
        const headers = {
          "apikey": key,
          "Authorization": `Bearer ${key}`,
          "Content-Type": "application/json"
        };

        // Fetch products, projects, services in parallel
        const [prodRes, projRes, servRes] = await Promise.all([
          fetch(`${url}/products`, { headers }),
          fetch(`${url}/projects`, { headers }),
          fetch(`${url}/services`, { headers })
        ]);

        if (!prodRes.ok) throw new Error(`Failed to fetch products: ${prodRes.statusText}`);
        if (!projRes.ok) throw new Error(`Failed to fetch projects: ${projRes.statusText}`);
        if (!servRes.ok) throw new Error(`Failed to fetch services: ${servRes.statusText}`);

        const [rawProducts, rawProjects, rawServices] = await Promise.all([
          prodRes.json(),
          projRes.json(),
          servRes.json()
        ]);

        // Process data shapes for compat with UI components
        const parsedProducts = rawProducts.map(p => ({
          ...p,
          features: typeof p.features === "string" 
            ? p.features.split(" | ").map(f => f.trim()).filter(Boolean) 
            : (Array.isArray(p.features) ? p.features : [])
        }));

        const parsedProjects = rawProjects.map(p => ({
          ...p,
          clientProfile: typeof p.clientProfile === "string" 
            ? p.clientProfile.split(" | ").map(x => x.trim()).filter(Boolean) 
            : (Array.isArray(p.clientProfile) ? p.clientProfile : []),
          approach: typeof p.approach === "string" 
            ? p.approach.split(" | ").map(x => x.trim()).filter(Boolean) 
            : (Array.isArray(p.approach) ? p.approach : []),
          resultsList: typeof p.resultsList === "string" 
            ? p.resultsList.split(" | ").map(x => x.trim()).filter(Boolean) 
            : (Array.isArray(p.resultsList) ? p.resultsList : [])
        }));

        const parsedServices = rawServices.map(s => ({
          ...s,
          benefits: typeof s.benefits === "string" 
            ? s.benefits.split(" | ").map(b => b.trim()).filter(Boolean) 
            : (Array.isArray(s.benefits) ? s.benefits : [])
        }));

        if (isMounted) {
          setProducts(parsedProducts);
          setProjects(parsedProjects);
          setServices(parsedServices);
          setLoading(false);
        }
      } catch (err) {
        console.error("Error loading dynamic data:", err);
        if (isMounted) {
          setError(err.message);
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <DataContext.Provider value={{ products, projects, services, loading, error }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
};
