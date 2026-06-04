"use client";

import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import { motion } from "framer-motion";
import {
  Book,
  Database,
  Code,
  Smartphone,
  Home as HomeIcon,
  BarChart3,
  User,
} from "lucide-react";

export default function Dashboard() {
  const [courses, setCourses] = useState<any[]>([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  async function fetchCourses() {
    const { data, error } = await supabase
      .from("courses")
      .select("*");

    if (!error) {
      setCourses(data || []);
    }
  }

  const getIcon = (name: string) => {
    switch (name) {
      case "Book":
        return <Book size={24} />;
      case "Database":
        return <Database size={24} />;
      case "Smartphone":
        return <Smartphone size={24} />;
      default:
        return <Code size={24} />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar */}
      <aside className="w-64 bg-zinc-900 p-6 hidden md:block">
        <h1 className="text-3xl font-bold mb-10">
          Student Dashboard
        </h1>

        <nav className="space-y-6">
          <div className="flex items-center gap-3 hover:text-cyan-400 cursor-pointer">
            <HomeIcon size={20} />
            Dashboard
          </div>

          <div className="flex items-center gap-3 hover:text-cyan-400 cursor-pointer">
            <Book size={20} />
            Courses
          </div>

          <div className="flex items-center gap-3 hover:text-cyan-400 cursor-pointer">
            <BarChart3 size={20} />
            Analytics
          </div>

          <div className="flex items-center gap-3 hover:text-cyan-400 cursor-pointer">
            <User size={20} />
            Profile
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          {/* Hero Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2 bg-zinc-900 rounded-3xl p-8"
          >
            <h2 className="text-4xl font-bold">
              Welcome Back 👋
            </h2>

            <p className="text-gray-400 mt-3">
              Keep learning and improve your skills.
            </p>

            <div className="mt-6 text-cyan-400 text-2xl">
              🔥 12 Day Learning Streak
            </div>
          </motion.div>

          {/* Activity Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2 bg-zinc-900 rounded-3xl p-8"
          >
            <h3 className="text-xl font-bold mb-4">
              Activity
            </h3>

            <div className="h-40 bg-zinc-800 rounded-xl flex items-center justify-center">
              📈 Weekly Progress
            </div>
          </motion.div>

          {/* Course Cards */}
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.03 }}
              className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800"
            >
              <div className="mb-4">
                {getIcon(course.icon_name)}
              </div>

              <h3 className="text-lg font-semibold">
                {course.title}
              </h3>

              <p className="text-gray-400 mt-2">
                Progress: {course.progress}%
              </p>

              <div className="w-full h-3 bg-zinc-700 rounded-full mt-4">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${course.progress}%` }}
                  transition={{ duration: 1 }}
                  className="h-3 bg-cyan-400 rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}