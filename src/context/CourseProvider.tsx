"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getCourse } from "@/content/courses";
import type { CourseContent, CourseId } from "@/content/types";

type CourseContextValue = {
  courseId: CourseId;
  course: CourseContent;
  setCourseId: (id: CourseId) => void;
};

const CourseContext = createContext<CourseContextValue | null>(null);
const STORAGE_KEY = "aipmm-selected-course";

export function CourseProvider({ children }: { children: ReactNode }) {
  const [courseId, setCourseIdState] = useState<CourseId>("CPM");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "CPM" || saved === "CAIPM") setCourseIdState(saved);
    } catch {
      // ignore storage errors
    }
  }, []);

  const setCourseId = (id: CourseId) => {
    setCourseIdState(id);
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // ignore storage errors
    }
  };

  const value = useMemo(
    () => ({
      courseId,
      course: getCourse(courseId),
      setCourseId,
    }),
    [courseId],
  );

  return (
    <CourseContext.Provider value={value}>{children}</CourseContext.Provider>
  );
}

export function useCourse() {
  const ctx = useContext(CourseContext);
  if (!ctx) throw new Error("useCourse must be used within CourseProvider");
  return ctx;
}
