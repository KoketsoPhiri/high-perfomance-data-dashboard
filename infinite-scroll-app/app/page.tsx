'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import axios from 'axios';
import { ItemData, ApiResponse, DataRowProps } from '../interfaces';

const API_URL = '/api/items';

const DataRowComponent: React.FC<DataRowProps> = ({ item }) => (
  <article className="p-4 border-b border-gray-200 hover:bg-indigo-50 transition duration-150 rounded-lg">
    <div className="flex justify-between items-start">
      <h2 className="text-xl font-semibold text-gray-800" title={item.title}>
        {item.title}
      </h2>
      <span className={`px-3 py-1 ml-4 text-xs font-medium rounded-full whitespace-nowrap ${
          item.status === 'Active' ? 'bg-green-100 text-green-800' :
          item.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
          'bg-blue-100 text-blue-800'
        }`}>
        {item.status}
      </span>
    </div>
    <p className="text-sm text-gray-500 mt-1">{item.description}</p>
    <footer className="text-xs text-gray-400 mt-2 flex justify-between">
      <p>ID: {item.id}</p>
      <time dateTime={item.date}>Date: {item.date}</time>
    </footer>
  </article>
);

const DataRow = React.memo(DataRowComponent);

DataRow.displayName = 'DataRow';


const Page: React.FC = () => {
  const [items, setItems] = useState<ItemData[]>([]);
  const [offset, setOffset] = useState<number>(0);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const totalRecords = useRef<number>(0);

  const observerTarget = useRef<HTMLDivElement | null>(null); 
  
  const fetchData = useCallback(async () => {
    if (isLoading || !hasMore) return;
    
    setIsLoading(true);
    setError(null);

    const fetchUrl = `${API_URL}?limit=50&offset=${offset}`;

    try {
      const { data: result } = await axios.get<ApiResponse>(fetchUrl); 

      setItems(prevItems => [...prevItems, ...result.data]);
      setOffset(prevOffset => prevOffset + result.meta.count);
      setHasMore(result.meta.hasMore);
      totalRecords.current = result.meta.total;
    } catch (e) {
      console.error('Fetching error:', e);
      setError('Failed to fetch data. Check your Next.js API route and external PHP server.');
    } finally {
      setIsLoading(false);
    }
  }, [offset, hasMore, isLoading]);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (!hasMore || isLoading || !observerTarget.current) return;
    
    const currentTarget = observerTarget.current;

    const callback: IntersectionObserverCallback = (entries) => {
      const target = entries[0];
      if (target.isIntersecting && !isLoading) {
        fetchData();
      }
    };

    const observer = new IntersectionObserver(callback, {
      root: null,
      rootMargin: '200px',
      threshold: 0.1,
    });
    
    if (currentTarget) {
        observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [hasMore, isLoading, fetchData]); 


  return (
    <main className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-xl overflow-hidden">
        
        <header className="p-6 bg-indigo-700 text-white shadow-md">
          <h1 className="text-3xl font-bold">High-Performance Data Dashboard</h1>
          <p className="text-indigo-200 mt-1">
            Displaying {items.length} of {totalRecords.current || '...'} records using Infinite Scroll via Next.js API Proxy
          </p>
        </header>

        <section className="max-h-[70vh] overflow-y-auto" aria-live="polite">
          {error && (
            <div role="alert" className="p-6 bg-red-100 text-red-800 border-l-4 border-red-500">
              {error}
            </div>
          )}

          <div>
            {items.map((item) => (
              <DataRow key={item.id} item={item} />
            ))}
          </div>

          {hasMore && (
            <div ref={observerTarget} className="p-6 text-center" role="status">
              <div className={`
                ${isLoading ? 'block' : 'hidden'} 
                w-6 h-6 border-4 border-indigo-300 border-t-indigo-600 rounded-full animate-spin mx-auto 
              `}></div>
              <p className="text-gray-500 mt-2">Loading more data...</p>
            </div>
          )}

          {!hasMore && items.length > 0 && (
            <div className="p-6 text-center text-gray-500 font-medium">
              You have reached the end of all {totalRecords.current} records.
            </div>
          )}

          {items.length === 0 && !isLoading && !error && (
            <div className="p-6 text-center text-gray-500">
              No data loaded yet. Starting initial fetch.
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default Page;