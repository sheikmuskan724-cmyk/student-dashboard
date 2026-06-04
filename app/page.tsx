
"use client";

import { motion } from "framer-motion";
import {
  Home,
  Book,
  BarChart3,
  User,
  Code,
  Smartphone,
  Database,
} from "lucide-react";
const courses = [
  {
    id: 1,
    title: "Advanced React",
    progress: 75,
    icon: <Code size={24} />,
  },
  {
    id: 2,
    title: "Next.js Mastery",
    progress: 60,
    icon: <Book size={24} />,
  },
  {
    id: 3,
    title: "Flutter App",
    progress: 80,
    icon: <Smartphone size={24} />,
  },
  {
    id: 4,
    title: "Database Design",
    progress: 90,
    icon: <Database size={24} />,
  },
];


export default function Dashboard() {
  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar */}
      <aside className="w-64 bg-zinc-900 p-6 hidden md:block">
        <h1 className="text-3xl font-bold mb-10">
          Student Dashboard
        </h1>

        <nav className="space-y-6">
          <div className="flex items-center gap-3">
            <Home size={20} />
            Dashboard
          </div>

          <div className="flex items-center gap-3">
            <Book size={20} />
            Courses
          </div>

          <div className="flex items-center gap-3">
            <BarChart3 size={20} />
            Analytics
          </div>

          <div className="flex items-center gap-3">
            <User size={20} />
            Profile
          </div>
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          {/* Welcome Card */}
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

            <div className="h-40 bg-zinc-800 rounded-xl p-4">
              <p className="mb-3">Weekly Progress</p>

              <div className="flex items-end gap-2 h-24">
                {[20, 40, 60, 80, 30, 70, 90].map((h, i) => (
                  <div
                    key={i}
                    className="bg-cyan-400 w-6 rounded"
                    style={{ height: `${h}px` }}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Course Cards */}
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ scale: 1.03 }}
              className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800"
            >
              <div className="mb-4">
                {course.icon}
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