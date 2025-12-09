import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialData } from '../data/initialData';

// Define types based on the structure (simplified for brevity)
type DataState = typeof initialData;

interface DataContextType {
  data: DataState;
  updateData: (newData: Partial<DataState>) => void;
  resetData: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<DataState>(initialData);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const storedData = localStorage.getItem('eventverse_data');
    if (storedData) {
      try {
        const parsedData = JSON.parse(storedData);
        // Version check: If stored data is older version or has no version, force update
        if (!parsedData.version || parsedData.version !== initialData.version) {
          console.log("Data schema update detected. Resetting to new version.");
          setData(initialData);
          localStorage.setItem('eventverse_data', JSON.stringify(initialData));
        } else {
          setData(parsedData);
        }
      } catch (e) {
        console.error("Failed to parse local storage", e);
        setData(initialData);
      }
    } else {
      // First time load
      localStorage.setItem('eventverse_data', JSON.stringify(initialData));
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('eventverse_data', JSON.stringify(data));
    }
  }, [data, isLoaded]);

  const updateData = (newData: Partial<DataState>) => {
    setData(prev => ({ ...prev, ...newData }));
  };

  const resetData = () => {
    setData(initialData);
    localStorage.setItem('eventverse_data', JSON.stringify(initialData));
    window.location.reload(); // Force reload to clear any stale state
  };

  if (!isLoaded) return null; // Or a loading spinner

  return (
    <DataContext.Provider value={{ data, updateData, resetData }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
