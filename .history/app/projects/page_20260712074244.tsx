// app/projects/page.tsx
"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Project, ProjectCategory } from "@/types/projects";
import ProjectsCTA from "@/components/projects/ProjectsCTA";
import {
  FaBox,
  FaSchool,
  FaBookOpen,
  FaUsers,
  FaChartBar,
  FaCheckCircle,
  FaClock,
  FaExternalLinkAlt,
  FaKey,
  FaCopy,
  FaRocket,
  FaGraduationCap,
  FaUserGraduate,
  FaGlobeAfrica,
  FaLightbulb,
  FaChevronDown,
  FaChevronUp,
  FaTh,
  FaList,
  FaArrowRight,
} from "react-icons/fa";
import {
  MdSchool,
  MdPeople,
  MdAnalytics,
  MdMenuBook,
  MdDashboard,
  MdVisibility,
  MdVisibilityOff,
} from "react-icons/md";
import { HiArrowRight, HiViewGrid, HiViewList } from "react-icons/hi";

const ProjectsPage = () => {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showCredentials, setShowCredentials] = useState<string | null>(null);
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (text: string, field: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const categories: ProjectCategory[] = [
    {
      id: "all",
      name: "All Projects",
      description: "Complete suite of educational solutions",
      icon: FaBox,
      count: 6,
    },
    {
      id: "management",
      name: "School Management",
      description: "Administrative and operational tools",
      icon: FaSchool,
      count: 2,
    },
    {
      id: "learning",
      name: "Learning Platforms",
      description: "Interactive teaching and learning tools",
      icon: FaBookOpen,
      count: 2,
    },
    {
      id: "engagement",
      name: "Parent Engagement",
      description: "Communication and involvement tools",
      icon: FaUsers,
      count: 1,
    },
    {
      id: "analytics",
      name: "Analytics & Insights",
      description: "Data-driven decision making tools",
      icon: FaChartBar,
      count: 1,
    },
  ];

  const projects: Project[] = [
    {
      id: "hypaedu",
      title: "HypaEDU",
      description:
        "Comprehensive school management system for African educational institutions",
      fullDescription:
        "A complete school management solution designed specifically for African schools, handling everything from student admissions to financial management, attendance tracking, and academic reporting. Built to work reliably in low-bandwidth environments.",
      image: "/projects/hypaedu.jpg",
      category: "management",
      status: "active",
      features: [
        "Student Information System",
        "Attendance Tracking",
        "Grade Management",
        "Fee Management",
        "Timetable Scheduling",
        "Staff Management",
        "Library Management",
        "Offline Capability",
      ],
      technologies: ["React", "Node.js", "MongoDB", "Redis", "Docker"],
      impact: {
        schools: 350,
        teachers: 12500,
        students: 450000,
        countries: 12,
      },
      demoUrl: "https://school.hypasoftware.com",
      demoCredentials: {
        username: "admin",
        password: "Hypa@123",
      },
      caseStudyUrl: "/case-studies/hypaedu",
    },
    {
      id: "learn-africa",
      title: "LearnAfrica Platform",
      description:
        "Interactive digital learning platform with localized content",
      fullDescription:
        "An engaging learning platform that provides interactive lessons, quizzes, and educational games tailored to African curricula. Features offline access, multilingual support, and culturally relevant content.",
      image: "/projects/learn-africa.jpg",
      category: "learning",
      status: "upcoming",
      features: [
        "Interactive Lessons",
        "Localized Curriculum",
        "Offline Access",
        "Multilingual Support",
        "Progress Tracking",
        "Gamified Learning",
        "Teacher Resources",
        "Parent Dashboard",
      ],
      technologies: ["React Native", "Firebase", "Python", "AWS", "FFmpeg"],
      impact: {
        schools: 0,
        teachers: 0,
        students: 0,
        countries: 0,
      },
      demoUrl: null,
      caseStudyUrl: null,
    },
    {
      id: "parent-connect",
      title: "ParentConnect",
      description: "Real-time parent engagement and communication platform",
      fullDescription:
        "Bridges the communication gap between schools and parents with real-time updates, progress reports, and direct messaging. Designed for parents with limited internet access.",
      image: "/projects/parent-connect.jpg",
      category: "engagement",
      status: "upcoming",
      features: [
        "Real-time Notifications",
        "Progress Reports",
        "Direct Messaging",
        "Fee Payment Integration",
        "Event Calendar",
        "SMS Integration",
        "Multi-language Support",
        "Low-data Mode",
      ],
      technologies: ["Flutter", "Node.js", "Twilio API", "MySQL", "Redis"],
      impact: {
        schools: 0,
        teachers: 0,
        students: 0,
        countries: 0,
      },
      demoUrl: null,
      caseStudyUrl: null,
    },
    {
      id: "edu-analytics",
      title: "EduAnalytics Suite",
      description:
        "AI-powered analytics for educational insights and predictions",
      fullDescription:
        "Advanced analytics platform that helps schools make data-driven decisions. Provides insights into student performance, teacher effectiveness, and institutional trends with predictive analytics.",
      image: "/projects/edu-analytics.jpg",
      category: "analytics",
      status: "upcoming",
      features: [
        "Student Performance Analytics",
        "Predictive Learning Analytics",
        "Teacher Effectiveness Metrics",
        "Institutional Reporting",
        "Custom Dashboard",
        "Early Warning System",
        "Benchmarking Tools",
        "Export Capabilities",
      ],
      technologies: ["Python", "TensorFlow", "React", "PostgreSQL", "D3.js"],
      impact: {
        schools: 0,
        teachers: 0,
        students: 0,
        countries: 0,
      },
      demoUrl: null,
      caseStudyUrl: null,
    },
    {
      id: "teacher-assistant",
      title: "Teacher Assistant Pro",
      description:
        "All-in-one tool for lesson planning and classroom management",
      fullDescription:
        "Comprehensive teaching assistant that helps educators create engaging lessons, track student progress, manage assignments, and communicate with parents efficiently.",
      image: "/projects/teacher-assistant.jpg",
      category: "learning",
      status: "upcoming",
      features: [
        "Lesson Planning Tools",
        "Gradebook Management",
        "Assignment Creator",
        "Behavior Tracking",
        "Resource Library",
        "Parent Communication",
        "Progress Reports",
        "Curriculum Alignment",
      ],
      technologies: ["Vue.js", "Laravel", "MySQL", "WebSockets", "Redis"],
      impact: {
        schools: 0,
        teachers: 0,
        students: 0,
        countries: 0,
      },
      demoUrl: null,
      caseStudyUrl: null,
    },
    {
      id: "smart-admissions",
      title: "Smart Admissions",
      description: "Streamlined student enrollment and registration system",
      fullDescription:
        "Digital admissions platform that simplifies student enrollment, document verification, and placement processes. Reduces administrative workload and improves applicant experience.",
      image: "/projects/smart-admissions.jpg",
      category: "management",
      status: "upcoming",
      features: [
        "Online Applications",
        "Document Verification",
        "Automated Placement",
        "Payment Processing",
        "Waitlist Management",
        "Communication Tools",
        "Analytics Dashboard",
        "Mobile Responsive",
      ],
      technologies: ["Next.js", "NestJS", "MongoDB", "Stripe API", "AWS"],
      impact: {
        schools: 0,
        teachers: 0,
        students: 0,
        countries: 0,
      },
      demoUrl: null,
      caseStudyUrl: null,
    },
  ];

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") {
      return projects;
    }
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const stats = [
    {
      label: "Active Projects",
      value: projects.filter((p) => p.status === "active").length,
      icon: FaRocket,
      color: "text-blue-600",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      label: "Schools Served",
      value: `${projects.reduce((acc, proj) => acc + proj.impact.schools, 0)}+`,
      icon: FaSchool,
      color: "text-purple-600",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      label: "Students Impacted",
      value: `${projects.reduce((acc, proj) => acc + proj.impact.students, 0).toLocaleString()}+`,
      icon: FaUserGraduate,
      color: "text-green-600",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      label: "Coming Soon",
      value: `${projects.filter((p) => p.status === "upcoming").length}+`,
      icon: FaLightbulb,
      color: "text-orange-600",
      gradient: "from-orange-500 to-yellow-500",
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float animation-delay-2000" />

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 backdrop-blur-sm rounded-full border border-green-500/20 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-sm text-green-300 font-medium">
                HypaEDU is Live
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
              Our{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Projects
              </span>
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Discover our comprehensive suite of educational technology
              products designed specifically for African schools, teachers,
              students, and parents.
            </p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="currentColor"
              className="text-white dark:text-gray-950"
            />
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div
                  key={index}
                  className="group relative bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-200 dark:border-gray-800"
                >
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${stat.gradient} rounded-xl flex items-center justify-center mb-4 mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div className={`text-3xl font-bold ${stat.color} mb-1`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories & Filters */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-10">
            <div>
              <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm tracking-wider uppercase">
                Our Solutions
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mt-2">
                Explore by Category
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Filter to find specific solutions for your needs
              </p>
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-3 bg-white dark:bg-gray-950 rounded-xl p-1.5 border border-gray-200 dark:border-gray-800">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2.5 rounded-lg transition-all duration-300 ${
                  viewMode === "grid"
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                <HiViewGrid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2.5 rounded-lg transition-all duration-300 ${
                  viewMode === "list"
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                <HiViewList className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Category Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`group p-5 rounded-2xl text-left transition-all duration-300 ${
                    activeCategory === category.id
                      ? "bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-xl scale-105"
                      : "bg-white dark:bg-gray-950 text-gray-700 dark:text-gray-300 hover:shadow-lg hover:scale-102 border border-gray-200 dark:border-gray-800"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        activeCategory === category.id
                          ? "bg-white/20"
                          : "bg-blue-50 dark:bg-blue-950/50"
                      }`}
                    >
                      <IconComponent
                        className={`w-5 h-5 ${
                          activeCategory === category.id
                            ? "text-white"
                            : "text-blue-600 dark:text-blue-400"
                        }`}
                      />
                    </div>
                    <span
                      className={`text-sm font-semibold px-2.5 py-1 rounded-full ${
                        activeCategory === category.id
                          ? "bg-white/20 text-white"
                          : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
                      }`}
                    >
                      {category.count}
                    </span>
                  </div>
                  <h3 className="font-bold mb-1">{category.name}</h3>
                  <p
                    className={`text-sm ${
                      activeCategory === category.id
                        ? "text-blue-100"
                        : "text-gray-500 dark:text-gray-400"
                    }`}
                  >
                    {category.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Projects Grid/List */}
          <div
            className={
              viewMode === "grid"
                ? "grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                : "space-y-6"
            }
          >
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className={`group bg-white dark:bg-gray-950 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 border border-gray-200 dark:border-gray-800 ${
                  viewMode === "list" ? "flex flex-col lg:flex-row" : ""
                } ${project.status === "upcoming" ? "opacity-80 hover:opacity-100" : ""}`}
              >
                {/* Project Image/Header */}
                <div
                  className={`relative ${
                    viewMode === "list" ? "lg:w-72 lg:flex-shrink-0" : "h-52"
                  }`}
                >
                  <div
                    className={`w-full h-full flex items-center justify-center ${
                      project.status === "active"
                        ? "bg-gradient-to-br from-blue-600 to-purple-600"
                        : "bg-gradient-to-br from-gray-600 to-gray-800"
                    }`}
                  >
                    <div className="text-center p-6">
                      <div className="text-5xl font-bold text-white/90 mb-2">
                        {project.title
                          .split(" ")
                          .map((word) => word[0])
                          .join("")}
                      </div>
                      <div className="text-sm text-white/70">
                        {project.title}
                      </div>
                    </div>
                  </div>

                  {/* Status Badges */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 items-end">
                    <span
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 backdrop-blur-sm ${
                        project.status === "active"
                          ? "bg-green-500/90 text-white"
                          : "bg-yellow-500/90 text-white"
                      }`}
                    >
                      {project.status === "active" ? (
                        <FaCheckCircle className="w-3 h-3" />
                      ) : (
                        <FaClock className="w-3 h-3" />
                      )}
                      {project.status === "active" ? "Live" : "Coming Soon"}
                    </span>
                    <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white/90 text-gray-700 backdrop-blur-sm">
                      {categories.find((c) => c.id === project.category)?.name}
                    </span>
                  </div>

                  {/* Upcoming Overlay */}
                  {project.status === "upcoming" && (
                    <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px] flex items-center justify-center">
                      <div className="bg-white/95 px-6 py-3 rounded-xl shadow-2xl">
                        <p className="text-gray-900 font-bold flex items-center gap-2">
                          <FaRocket className="w-5 h-5 text-purple-600" />
                          Coming Soon
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className={`p-6 ${viewMode === "list" ? "flex-1" : ""}`}>
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    {project.status === "active" && (
                      <span className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400 font-medium">
                        <FaCheckCircle className="w-3 h-3" />
                        Active
                      </span>
                    )}
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                    {expandedProject === project.id
                      ? project.fullDescription
                      : project.description}
                  </p>

                  {project.fullDescription !== project.description && (
                    <button
                      onClick={() =>
                        setExpandedProject(
                          expandedProject === project.id ? null : project.id,
                        )
                      }
                      className="flex items-center gap-1 text-blue-600 dark:text-blue-400 text-sm font-medium hover:text-blue-700 dark:hover:text-blue-300 mb-4 transition-colors"
                    >
                      {expandedProject === project.id ? (
                        <>
                          Show less
                          <FaChevronUp className="w-3 h-3" />
                        </>
                      ) : (
                        <>
                          Read more
                          <FaChevronDown className="w-3 h-3" />
                        </>
                      )}
                    </button>
                  )}

                  {/* Impact Stats */}
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="bg-blue-50 dark:bg-blue-950/30 rounded-xl p-3 text-center">
                      <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                        {project.impact.schools > 0
                          ? `${project.impact.schools}+`
                          : "—"}
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400 flex items-center justify-center gap-1">
                        <FaSchool className="w-3 h-3" />
                        Schools
                      </div>
                    </div>
                    <div className="bg-purple-50 dark:bg-purple-950/30 rounded-xl p-3 text-center">
                      <div className="text-lg font-bold text-purple-600 dark:text-purple-400">
                        {project.impact.students > 0
                          ? `${project.impact.students.toLocaleString()}+`
                          : "—"}
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400 flex items-center justify-center gap-1">
                        <FaUserGraduate className="w-3 h-3" />
                        Students
                      </div>
                    </div>
                  </div>

                  {/* Key Features */}
                  <div className="mb-5">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                      <FaCheckCircle className="w-3 h-3 text-green-500" />
                      Key Features
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.features.slice(0, 3).map((feature, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/50 dark:to-purple-950/50 text-blue-700 dark:text-blue-300 text-xs rounded-full border border-blue-200 dark:border-blue-800"
                        >
                          {feature}
                        </span>
                      ))}
                      {project.features.length > 3 && (
                        <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                          +{project.features.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mb-5">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs rounded-md font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    {project.status === "active" && project.demoUrl && (
                      <div className="w-full space-y-2">
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full px-4 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center gap-2 group"
                        >
                          <FaExternalLinkAlt className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                          Launch Demo
                        </a>
                        {project.demoCredentials && (
                          <div className="relative">
                            <button
                              onClick={() =>
                                setShowCredentials(
                                  showCredentials === project.id
                                    ? null
                                    : project.id,
                                )
                              }
                              className="w-full px-4 py-2.5 border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-sm font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 transition-all duration-300 flex items-center justify-center gap-2"
                            >
                              <FaKey className="w-4 h-4" />
                              {showCredentials === project.id
                                ? "Hide Credentials"
                                : "Show Demo Credentials"}
                            </button>
                            {showCredentials === project.id && (
                              <div className="absolute bottom-full left-0 right-0 mb-2 bg-gray-900 text-white p-4 rounded-xl text-sm space-y-3 z-10 shadow-2xl border border-gray-700">
                                <div className="flex items-center justify-between">
                                  <span className="text-gray-400">
                                    Username:
                                  </span>
                                  <div className="flex items-center gap-2">
                                    <code className="font-mono font-bold">
                                      {project.demoCredentials?.username}
                                    </code>
                                    <button
                                      onClick={() =>
                                        handleCopy(
                                          project.demoCredentials?.username ||
                                            "",
                                          `${project.id}-username`,
                                        )
                                      }
                                      className="p-1 hover:bg-white/10 rounded transition-colors"
                                    >
                                      {copiedField ===
                                      `${project.id}-username` ? (
                                        <FaCheckCircle className="w-3 h-3 text-green-400" />
                                      ) : (
                                        <FaCopy className="w-3 h-3" />
                                      )}
                                    </button>
                                  </div>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-gray-400">
                                    Password:
                                  </span>
                                  <div className="flex items-center gap-2">
                                    <code className="font-mono font-bold">
                                      {project.demoCredentials?.password}
                                    </code>
                                    <button
                                      onClick={() =>
                                        handleCopy(
                                          project.demoCredentials?.password ||
                                            "",
                                          `${project.id}-password`,
                                        )
                                      }
                                      className="p-1 hover:bg-white/10 rounded transition-colors"
                                    >
                                      {copiedField ===
                                      `${project.id}-password` ? (
                                        <FaCheckCircle className="w-3 h-3 text-green-400" />
                                      ) : (
                                        <FaCopy className="w-3 h-3" />
                                      )}
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                    {project.status === "upcoming" && (
                      <button
                        disabled
                        className="w-full px-4 py-2.5 bg-gray-200 dark:bg-gray-800 text-gray-500 dark:text-gray-400 text-sm font-semibold rounded-xl cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        <FaClock className="w-4 h-4" />
                        Coming Soon
                      </button>
                    )}
                    {project.status === "active" && project.caseStudyUrl && (
                      <Link
                        href={project.caseStudyUrl}
                        className="flex-1 px-4 py-2.5 border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-sm font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 transition-all duration-300 text-center"
                      >
                        View Case Study
                      </Link>
                    )}
                    <Link
                      href={`/projects/${project.id}`}
                      className="flex-1 px-4 py-2.5 text-blue-600 dark:text-blue-400 text-sm font-semibold rounded-xl hover:bg-blue-50 dark:hover:bg-blue-950/50 transition-all duration-300 text-center flex items-center justify-center gap-1 group"
                    >
                      Learn More
                      <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaBox className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                No projects found
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Try selecting a different category to explore more solutions
              </p>
              <button
                onClick={() => setActiveCategory("all")}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
              >
                View All Projects
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <ProjectsCTA />
    </div>
  );
};

export default ProjectsPage;
