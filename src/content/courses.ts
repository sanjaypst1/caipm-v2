import { caipmCourse } from "./caipmCourse";
import { cpmCourse } from "./cpmCourse";
import type { CourseContent, CourseId } from "./types";

export const courses: Record<CourseId, CourseContent> = {
  CPM: cpmCourse,
  CAIPM: caipmCourse,
};

export const courseList: CourseContent[] = [cpmCourse, caipmCourse];

export function getCourse(id: CourseId): CourseContent {
  return courses[id];
}
