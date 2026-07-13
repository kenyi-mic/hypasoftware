// app/about/who-we-are/page.tsx
import Link from "next/link";
import { Value } from "@/types/about";

const WhoWeAre = () => {
  const values: Value[] = [
    {
      id: "innovation",
      title: "Innovation",
      description:
        "We constantly push boundaries to create cutting-edge solutions that address real educational challenges across Africa.",
      icon: (props) => (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
      ),
    },
    {
      id: "accessibility",
      title: "Accessibility",
      description:
        "We believe quality education should be accessible to every African child, regardless of location or socioeconomic status.",
      icon: (props) => (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
      ),
    },
    {
      id: "collaboration",
      title: "Collaboration",
      description:
        "We work closely with educators, students, and parents to build solutions that truly meet their needs and transform learning experiences.",
      icon: (props) => (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
    },
    {
      id: "impact",
      title: "Impact-Driven",
      description:
        "We measure our success by the positive impact we create in classrooms, schools, and communities across the African continent.",
      icon: (props) => (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
          />
        </svg>
      ),
    },
  ];

  const milestones = [
    {
      year: "2020",
      event: "Foundation",
      description:
        "Hypasoftware was born from a vision to bridge educational gaps through technology across Africa.",
    },
    {
      year: "2021",
      event: "First Product Launch",
      description:
        "Launched our School Management System, serving 50 schools in 3 African countries.",
    },
    {
      year: "2022",
      event: "Regional Expansion",
      description:
        "Expanded to 8 African countries, impacting over 100,000 students and 5,000 teachers.",
    },
    {
      year: "2023",
      event: "Innovation Recognition",
      description:
        "Received African EdTech Innovation Award for our comprehensive learning platform.",
    },
    {
      year: "2024",
      event: "Continental Reach",
      description:
        "Now serving 15+ African countries with plans to reach every corner of the continent.",
    },
  ];

  const stats = [
    { label: "Countries", value: "15+", icon: "🌍" },
    { label: "Students Impacted", value: "100K+", icon: "👨‍🎓" },
    { label: "Schools", value: "500+", icon: "🏫" },
    { label: "Team Members", value: "200+", icon: "👥" },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Hero Section - Modern split layout */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
        {/* Animated background pattern */}
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />

        {/* Floating orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float animation-delay-2000" />

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-sm text-blue-200">
                  Building the future of African education
                </span>
              </div>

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
                  className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5"
                >
                  Meet Our Team
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
                >
                  Get in Touch
                </Link>
              </div>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-105"
                >
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className="text-3xl font-bold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Wave divider */}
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

      {/* Mission & Vision - Card based layout */}
      <section className="py-24 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Mission Card */}
            <div className="group relative bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/50 dark:to-blue-900/50 rounded-3xl p-8 lg:p-12 hover:shadow-2xl transition-all duration-500 border border-blue-200/50 dark:border-blue-800/50">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-bl-3xl rounded-tr-3xl" />

              <div className="relative space-y-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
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
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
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

      {/* Why Africa - Modern grid with icons */}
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
            {[
              {
                icon: (
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                ),
                title: "Local Context",
                description:
                  "Solutions built with deep understanding of African educational systems, cultural contexts, and infrastructure realities.",
                gradient: "from-emerald-500 to-teal-500",
                bgGradient:
                  "from-emerald-50 to-teal-50 dark:from-emerald-950/50 dark:to-teal-950/50",
              },
              {
                icon: (
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
                    />
                  </svg>
                ),
                title: "Offline First",
                description:
                  "Designed for low-bandwidth environments with robust offline functionality for areas with limited internet access.",
                gradient: "from-blue-500 to-indigo-500",
                bgGradient:
                  "from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50",
              },
              {
                icon: (
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                    />
                  </svg>
                ),
                title: "Affordable Access",
                description:
                  "Cost-effective pricing models that make our technology accessible to both well-funded and under-resourced institutions.",
                gradient: "from-purple-500 to-pink-500",
                bgGradient:
                  "from-purple-50 to-pink-50 dark:from-purple-950/50 dark:to-pink-950/50",
              },
            ].map((item, index) => (
              <div
                key={index}
                className={`group relative bg-gradient-to-br ${item.bgGradient} rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-200/50 dark:border-gray-700/50`}
              >
                <div
                  className={`w-14 h-14 bg-gradient-to-br ${item.gradient} rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <div className="text-white">{item.icon}</div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values - Interactive cards */}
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
            {values.map((value, index) => (
              <div
                key={value.id}
                className="group relative bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-200 dark:border-gray-800"
              >
                {/* Number indicator */}
                <div className="absolute top-4 right-4 text-6xl font-bold text-gray-200 dark:text-gray-800 opacity-50 group-hover:text-blue-200 dark:group-hover:text-blue-900/50 transition-colors duration-500">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="relative space-y-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-blue-500/25 group-hover:scale-110 transition-all duration-300">
                    <value.icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {value.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline - Modern vertical timeline */}
      <section className="py-24 bg-gray-900 relative overflow-hidden">
        {/* Background pattern */}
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
                {/* Timeline connector */}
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

                {/* Content */}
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

      {/* CTA - Modern gradient */}
      <section className="relative py-24 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-700 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:30px_30px]" />

        {/* Animated circles */}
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
              className="group px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:shadow-2xl hover:shadow-white/20 transition-all duration-300 hover:-translate-y-0.5"
            >
              <span className="flex items-center gap-2">
                Meet Our Team
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </span>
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
