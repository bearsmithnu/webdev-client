import Link from "next/link";
import Image from "next/image";
import { useAccountContext } from "../account/AccountContext";
import { useState } from "react";
import { type Course } from "../courses/client";
import * as client from "../courses/client";

export default function CourseCard({
  course,
  startEnrolled,
  onEdit,
  refresh
}: {
  course: Course;
  startEnrolled: boolean;
  onEdit: () => void;
  refresh: () => void;
}) {
  const { currentUser } = useAccountContext();

  const [enrolled, setEnrolled] = useState(startEnrolled); 
    
  
  const onDelete = async () => {
    try {
      await client.deleteCourse(course._id);
      refresh();
    } catch {};
  };

  const onEnroll = async () => {
    if (!currentUser) {
      return;
    }
    try {
      await client.enrollIntoCourse(currentUser._id, course._id);
      refresh();
    } catch {};
  };

  const onUnenroll = async () => {
    if (!currentUser) {
      return;
    }
    try {
      await client.unenrollFromCourse(currentUser._id, course._id);
      refresh();
    } catch {};
  };

  return (
    <div className="wd-dashboard-course w-[300px] max-w-full overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm">
      <Link
        href={enrolled ? `/courses/${course._id}/home` : "/dashboard"}
        className="wd-dashboard-course-link block text-neutral-900 no-underline"
      >
        <Image
          src={course.image}
          width={300}
          height={160}
          alt={course.name}
          className="h-40 w-full object-cover"
        />
        <div className="p-4">
          <h5 className="wd-dashboard-course-title m-0 mb-2 truncate text-lg font-semibold whitespace-nowrap">
            {course.name}
          </h5>
          <p className="wd-dashboard-course-description m-0 mb-3 h-[100px] overflow-hidden text-sm text-neutral-600">
            {course.description}
          </p>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          >
            Go
          </button>
          <button
            type="button"
            id="wd-edit-course-click"
            className="ms-1 inline-flex items-center justify-center rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
            onClick={(event) => {
              event.preventDefault();
              onEdit();
            }}
          >
            Edit
          </button>
          <button
            type="button"
            id="wd-delete-course-click"
            className="ms-1 inline-flex items-center justify-center rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
            onClick={(event) => {
              event.preventDefault();
              onDelete();
            }}
          >
            Delete
          </button>
          <button
            type="button"
            className={
              "ms-1 inline-flex items-center justify-center rounded px-3 py-1.5 text-sm font-medium text-white " +
              (enrolled ? "bg-red-600" : "bg-green-600")
            }
            onClick={(event) => {
              event.preventDefault();
              if (currentUser) {
                if (enrolled) {
                  onUnenroll();
                }
                else {
                  onEnroll();
                };
                setEnrolled(!enrolled);
              }
            }}
          >
            {enrolled ? "Unenroll" : "Enroll"}
          </button>
        </div>
      </Link>
    </div>
  );
}
