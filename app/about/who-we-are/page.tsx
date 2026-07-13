// app/about/who-we-are/page.tsx
import Link from "next/link";
import { Value } from "@/types/about";
import {
  Lightbulb,
  Lock,
  Users,
  TrendingUp,
  Zap,
  Eye,
  Shield,
  Cloud,
  DollarSign,
  Globe,
  GraduationCap,
  School,
  UserCheck,
  ArrowRight,
} from "lucide-react";

const WhoWeAre = () => {
  const values: Value[] = [
    {
      id: "innovation",
      title: "Innovation",
      description:
        "We constantly push boundaries to create cutting-edge solutions that address real educational challenges across Africa.",
      icon: Lightbulb,
    },
    {
      id: "accessibility",
      title: "Accessibility",
      description:
        "We believe quality education should be accessible to every African child, regardless of location or socioeconomic status.",
      icon: Lock,
    },
    {
      id: "collaboration",
      title: "Collaboration",
      description:
        "We work closely with educators, students, and parents to build solutions that truly meet their needs and transform learning experiences.",
      icon: Users,
    },
    {
      id: "impact",
      title: "Impact-Driven",
      description:
        "We measure our success by the positive impact we create in classrooms, schools, and communities across the African continent.",
      icon: TrendingUp,
    },
  ];

  const milestones = [
    {
      year: "2021",
      event: "Foundation",
      description:
        "Hypasoftware was born from a vision to bridge educational gaps through technology across Africa.",
    },
    {
      year: "2022",
      event: "First Product Launch",
      description:
        "Launched our School Management System, serving 50 schools in 3 African countries.",
    },
    {
      year: "2023",
      event: "Regional Expansion",
      description:
        "Expanded to 8 African countries, impacting over 100,000 students and 5,000 teachers.",
    },
    {
      year: "2024",
      event: "Innovation Recognition",
      description:
        "Received African EdTech Innovation Award for our comprehensive learning platform.",
    },
    {
      year: "2025",
      event: "Continental Reach",
      description:
        "Now serving 15+ African countries with plans to reach every corner of the continent.",
    },
    {
      year: "2026",
      event: "Future Vision",
      description:
        "Launching AI-powered learning solutions and expanding to 25+ African countries with enhanced offline capabilities.",
    },
  ];

  const stats = [
    { label: "Countries", value: "15+", icon: Globe },
    { label: "Students Impacted", value: "100K+", icon: GraduationCap },
    { label: "Schools", value: "500+", icon: School },
    { label: "Team Members", value: "200+", icon: UserCheck },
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
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
                We&apos;re{" "}
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Hypasoftware
                </span>
              </h1>

              <p className="text-xl text-gray-300 leading-relaxed max-w-xl">
                Pioneering educational technology that transforms learning
                experiences across Africa. We&apos;re not just building
                software; we&apos;re building the future of education.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/about/our-team"
                  className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 inline-flex items-center gap-2"
                >
                  Meet Our Team
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
                >
                  Get in Touch
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div
                    key={index}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-105"
                  >
                    <IconComponent className="w-8 h-8 text-blue-400 mb-3" />
                    <div className="text-3xl font-bold text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-gray-400">{stat.label}</div>
                  </div>
                );
              })}
            </div>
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

      {/* Mission & Vision Section */}
      <section className="py-24 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Mission Card */}
            <div className="group relative bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/50 dark:to-blue-900/50 rounded-3xl p-8 lg:p-12 hover:shadow-2xl transition-all duration-500 border border-blue-200/50 dark:border-blue-800/50">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-bl-3xl rounded-tr-3xl" />
              <div className="relative space-y-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
                  Our Mission
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                  To democratize quality education across Africa by developing
                  innovative, accessible, and affordable technology solutions
                  that empower educators, engage students, and connect parents
                  in the learning journey.
                </p>
                <div className="pt-4 border-t border-blue-200/50 dark:border-blue-800/50">
                  <p className="text-gray-500 dark:text-gray-400 italic">
                    &quot;Every African child deserves access to world-class
                    educational tools, regardless of their geographical location
                    or economic background.&quot;
                  </p>
                </div>
              </div>
            </div>

            {/* Vision Card */}
            <div className="group relative bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/50 dark:to-purple-900/50 rounded-3xl p-8 lg:p-12 hover:shadow-2xl transition-all duration-500 border border-purple-200/50 dark:border-purple-800/50">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-bl-3xl rounded-tr-3xl" />
              <div className="relative space-y-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/25">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
                  Our Vision
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                  To create a future where technology seamlessly enhances
                  education across Africa, breaking down barriers and creating
                  equal opportunities for all learners to reach their full
                  potential.
                </p>
                <div className="pt-4 border-t border-purple-200/50 dark:border-purple-800/50">
                  <p className="text-gray-500 dark:text-gray-400 italic">
                    &quot;We envision an Africa where every classroom is smart,
                    every teacher is empowered, and every parent is engaged in
                    their child&apos;s education.&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Africa Section */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm tracking-wider uppercase">
              Our Focus
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mt-4 mb-6">
              Transforming Education in Africa
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              We understand the unique challenges and opportunities in African
              education, and we&apos;re building solutions specifically designed
              for this context.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group relative bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/50 dark:to-teal-950/50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-200/50 dark:border-gray-700/50">
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Local Context
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Solutions built with deep understanding of African educational
                systems, cultural contexts, and infrastructure realities.
              </p>
            </div>

            <div className="group relative bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-200/50 dark:border-gray-700/50">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Cloud className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Offline First
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Designed for low-bandwidth environments with robust offline
                functionality for areas with limited internet access.
              </p>
            </div>

            <div className="group relative bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/50 dark:to-pink-950/50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-200/50 dark:border-gray-700/50">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <DollarSign className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Affordable Access
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Cost-effective pricing models that make our technology
                accessible to both well-funded and under-resourced institutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm tracking-wider uppercase">
              Our Principles
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mt-4 mb-6">
              Core Values
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              These principles guide everything we do at Hypasoftware
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div
                  key={value.id}
                  className="group relative bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-200 dark:border-gray-800"
                >
                  <div className="absolute top-4 right-4 text-6xl font-bold text-gray-200 dark:text-gray-800 opacity-50 group-hover:text-blue-200 dark:group-hover:text-blue-900/50 transition-colors duration-500">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div className="relative space-y-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-blue-500/25 group-hover:scale-110 transition-all duration-300">
                      <IconComponent className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:40px_40px]" />

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-blue-400 font-semibold text-sm tracking-wider uppercase">
              Our Story
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
              The Journey So Far
            </h2>
            <p className="text-xl text-blue-200">
              From a bold vision to a growing movement transforming education
              across Africa
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className="group relative flex items-start mb-8 last:mb-0"
              >
                <div className="flex flex-col items-center mr-8">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold shadow-lg transition-all duration-300 group-hover:scale-110 ${
                      index === 0
                        ? "bg-gradient-to-br from-blue-500 to-purple-500"
                        : index === milestones.length - 1
                          ? "bg-gradient-to-br from-green-500 to-emerald-500"
                          : "bg-gray-700"
                    }`}
                  >
                    {milestone.year}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 h-16 bg-gradient-to-b from-blue-500 to-transparent mt-2" />
                  )}
                </div>
                <div className="flex-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {milestone.event}
                  </h3>
                  <p className="text-blue-200 leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-700 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:30px_30px]" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float animation-delay-2000" />

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Let&apos;s Shape the Future Together
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Whether you&apos;re an educator, school administrator, or technology
            enthusiast, there&apos;s a place for you in our mission to transform
            African education.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/about/our-team"
              className="group px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:shadow-2xl hover:shadow-white/20 transition-all duration-300 hover:-translate-y-0.5 inline-flex items-center gap-2"
            >
              Meet Our Team
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5"
            >
              Get Involved
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhoWeAre;
