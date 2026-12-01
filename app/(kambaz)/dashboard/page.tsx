"use client";

import { useState, useEffect } from "react";
import CourseCard from "./CourseCard";
import { useAccountContext } from "../account/AccountContext";
import * as client from "../courses/client";


export default function Dashboard() {
  const { currentUser } = useAccountContext();

  const [courses, setAllCourses] = useState<client.Course[]>([]);
  const [myCourses, setMyCourses] = useState<client.Course[]>([]);

  const fetchCourses = async () => {
    try {
      const coursesData = await client.fetchAllCourses();
      setAllCourses(coursesData);
    } catch {
      setAllCourses([]);
    }

    try {
      const myCoursesData = await client.findMyCourses();
      setMyCourses(myCoursesData);
    } catch {
      setMyCourses([]);
    }
  };

  useEffect(() => { fetchCourses(); }, [currentUser]);

  const [editCourse, setEditCourse] = useState<client.Course>(client.emptyCourse);
  const [seeAllCourses, toggleAllCourses] = useState(false);
  const visibleCourses = currentUser && !seeAllCourses ? myCourses : courses;

  const makeEditingCourse = async (courseId: string) => {
    setEditCourse(await client.findCourseById(courseId));
  }

  const onAddCourse = async () => {
    try {
      await client.createCourse(editCourse);
      fetchCourses();
    } catch {};
  };

  const onUpdateCourse = async () => {
    try {
      await client.updateCourse(editCourse);
      fetchCourses();
    } catch {};
  };


  return (
    <div id="wd-dashboard">
      <div className="flex grid-cols-2 justify-between">
        <h1 id="wd-dashboard-title">Dashboard</h1>
        <button
          type="button"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white self-center"
          onClick={() => toggleAllCourses(!seeAllCourses)}
          id="wd-enrollments-toggle"
        >
          {seeAllCourses ? "Show my courses" : "Show all courses"}
        </button>
      </div>
      <hr />
      <h5 className="flex flex-wrap items-center gap-2">
        New Course
        <button
          type="button"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          id="wd-add-new-course-click"
          onClick={onAddCourse}
        >
          Add
        </button>
        <button
          type="button"
          className="rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
          id="wd-update-course-click"
          onClick={onUpdateCourse}
        >
          Update
        </button>
      </h5>
      <input
        className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        value={editCourse.name}
        onChange={(e) => setEditCourse({ ...editCourse, name: e.target.value })}
        id="wd-course-name"
      />
      <textarea
        className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        rows={3}
        value={editCourse.description}
        onChange={(e) =>
          setEditCourse({ ...editCourse, description: e.target.value })
        }
        id="wd-course-description"
      />
      <input
        type="text"
        value={editCourse.number}
        onChange={(e) =>
          setEditCourse({ ...editCourse, number: e.target.value })
        }
        className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        id="wd-course-number"
      />
      <label>
        Starts:{" "}
        <input
          type="date"
          value={editCourse.startDate}
          onChange={(e) =>
            setEditCourse({ ...editCourse, startDate: e.target.value })
          }
          className="mb-2 mt-2 inline max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        />
      </label>
      <hr />
      <h2 id="wd-dashboard-published">Published Courses ({visibleCourses.length})</h2>
      <hr />
      <div
        id="wd-dashboard-courses"
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
      >
        {visibleCourses.map((c) => (
          <CourseCard
            key={c._id}
            course={c}
            startEnrolled={myCourses.some((course) => course._id === c._id)}
            onEdit={() => makeEditingCourse(c._id)}
            refresh={fetchCourses}
          />
        ))}
      </div>
    </div>
  );
}
