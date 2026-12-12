"use client";
import { useState, useEffect } from 'react';

export default function Year() {
      const [year, setYear] = useState(2026); // Default fallback

      useEffect(() => {
            setYear(new Date().getFullYear());
      }, []);

      return <>{year}</>;
}