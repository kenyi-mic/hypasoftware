// app/careers/page.tsx
import Link from "next/link";
import {
  FaGlobeAfrica,
  FaUsers,
  FaHeart,
  FaBriefcase,
  FaLaptop,
  FaPlane,
  FaGithub,
  FaSearch,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import {
  MdTrendingUp,
  MdAttachMoney,
  MdSchool,
  MdLocalCafe,
  MdAccessTime,
  MdSecurity,
  MdStar,
  MdChevronRight,
  MdLocationOn,
  MdWorkOutline,
  MdRocketLaunch,
  MdFilterList,
  MdAutoAwesome,
  MdShield,
  MdEmojiEmotions,
} from "react-icons/md";
import { HiArrowRight } from "react-icons/hi";

const Careers = () => {
  const benefits = [
    {
      icon: FaGlobeAfrica,
      title: "Remote-First Culture",
      description:
        "Work from anywhere in Africa with flexible hours that suit your lifestyle and productivity patterns.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: MdTrendingUp,
      title: "Growth Opportunities",
      description:
        "Continuous learning budget, mentorship programs, and clear career progression paths.",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: FaHeart,
      title: "Health & Wellness",
      description:
        "Comprehensive health insurance, mental health support, and wellness programs for you and your family.",
      gradient: "from-red-500 to-rose-500",
    },
    {
      icon: MdAttachMoney,
      title: "Competitive Compensation",
      description:
        "Above-market salaries, equity options, and performance bonuses tied to impact.",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: MdSchool,
      title: "Learning & Development",
      description:
        "Annual learning stipend, conference attendance, and access to world-class learning platforms.",
      gradient: "from-orange-500 to-yellow-500",
    },
    {
      icon: MdLocalCafe,
      title: "Work-Life Balance",
      description:
        "Unlimited PTO, parental leave, and regular team retreats to amazing African destinations.",
      gradient: "from-indigo-500 to-violet-500",
    },
  ];

  const perks = [
    {
      icon: FaLaptop,
      title: "Tech Setup",
      description: "Latest MacBook Pro and all the tools you need",
    },
    {
      icon: FaPlane,
      title: "Annual Retreats",
      description: "All-expenses-paid team gatherings in beautiful locations",
    },
    {
      icon: MdAccessTime,
      title: "Flexible Hours",
      description: "Work when you're most productive",
    },
    {
      icon: MdSecurity,
      title: "Job Security",
      description: "Stable, funded company with long-term vision",
    },
    {
      icon: MdEmojiEmotions,
      title: "Inclusive Culture",
      description: "Diverse team celebrating African perspectives",
    },
    {
      icon: FaGithub,
      title: "Open Source",
      description: "Contribute to and learn from open source projects",
    },
  ];

  const openPositions = [
    {
      id: "senior-frontend",
      title: "Senior Frontend Developer",
      department: "Engineering",
      location: "Remote - Africa",
      type: "Full-time",
      description:
        "Lead the development of our next-generation learning platform using React, Next.js, and TypeScript.",
      requirements: [
        "5+ years of frontend development experience",
        "Expert-level knowledge of React and TypeScript",
        "Experience with Next.js and server-side rendering",
        "Strong understanding of web performance optimization",
        "Experience building for low-bandwidth environments",
      ],
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      id: "backend-engineer",
      title: "Backend Engineer",
      department: "Engineering",
      location: "Remote - Africa",
      type: "Full-time",
      description:
        "Build scalable APIs and services that power educational experiences for millions of students.",
      requirements: [
        "4+ years of backend development experience",
        "Proficiency in Node.js, Python, or Go",
        "Experience with microservices architecture",
        "Knowledge of database design and optimization",
        "Experience with cloud platforms (AWS, GCP, or Azure)",
      ],
      gradient: "from-purple-500 to-pink-500",
    },
    {
      id: "ux-designer",
      title: "UX/UI Designer",
      department: "Design",
      location: "Remote - Africa",
      type: "Full-time",
      description:
        "Design intuitive and accessible learning experiences for students, teachers, and parents across Africa.",
      requirements: [
        "3+ years of UX/UI design experience",
        "Strong portfolio demonstrating user-centered design",
        "Experience with design systems and component libraries",
        "Understanding of accessibility standards",
        "Experience conducting user research in African contexts",
      ],
      gradient: "from-green-500 to-emerald-500",
    },
    {
      id: "product-manager",
      title: "Product Manager",
      department: "Product",
      location: "Remote - Africa",
      type: "Full-time",
      description:
        "Drive the product strategy and roadmap for our educational platform, working closely with schools and educators.",
      requirements: [
        "5+ years of product management experience",
        "Experience in EdTech or education sector",
        "Strong analytical and problem-solving skills",
        "Excellent communication and stakeholder management",
        "Understanding of African education systems",
      ],
      gradient: "from-orange-500 to-red-500",
    },
    {
      id: "devops-engineer",
      title: "DevOps Engineer",
      department: "Engineering",
      location: "Remote - Africa",
      type: "Full-time",
      description:
        "Build and maintain the infrastructure that keeps our platform running smoothly across the continent.",
      requirements: [
        "4+ years of DevOps experience",
        "Experience with Kubernetes and Docker",
        "Strong knowledge of CI/CD pipelines",
        "Experience with monitoring and observability tools",
        "Understanding of security best practices",
      ],
      gradient: "from-indigo-500 to-purple-500",
    },
    {
      id: "education-specialist",
      title: "Education Content Specialist",
      department: "Content",
      location: "Remote - Africa",
      type: "Full-time",
      description:
        "Create and curate educational content that aligns with African curricula and learning standards.",
      requirements: [
        "Teaching experience in African schools",
        "Strong curriculum development skills",
        "Excellent writing and editing abilities",
        "Understanding of educational technology",
        "Multilingual capabilities are a plus",
      ],
      gradient: "from-pink-500 to-rose-500",
    },
  ];

  const values = [
    {
      icon: MdRocketLaunch,
      title: "Innovation First",
      description:
        "We push boundaries and embrace new technologies to solve real educational challenges.",
    },
    {
      icon: FaUsers,
      title: "Community Driven",
      description:
        "We build with and for African communities, ensuring our solutions meet real needs.",
    },
    {
      icon: MdStar,
      title: "Excellence",
      description:
        "We hold ourselves to the highest standards in everything we build and deliver.",
    },
    {
      icon: FaHeart,
      title: "Impact Focused",
      description:
        "Every line of code, every design decision is made with student impact in mind.",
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
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
              <MdAutoAwesome className="w-4 h-4 text-yellow-400" />
              <span className="text-sm text-blue-200">
                We&apos;re growing our team
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
              Shape the Future of{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                African Education
              </span>
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto mb-10">
              Join a passionate team of innovators building technology that
              transforms learning experiences for millions of students across
              Africa.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="#open-positions"
                className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 inline-flex items-center gap-2"
              >
                View Open Positions
                <HiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                href="/contact"
                className="px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
              >
                Get in Touch
              </Link>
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

      {/* Why Join Us Section */}
      <section className="py-24 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm tracking-wider uppercase">
              Why Hypasoftware
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mt-4 mb-6">
              More Than Just a Job
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              We&apos;re on a mission to democratize education across Africa.
              When you join us, you&apos;re not just building
              software—you&apos;re building the future of an entire continent.
            </p>
          </div>

          {/* Values Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div
                  key={index}
                  className="group relative bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-200 dark:border-gray-800"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-4 mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Perks Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {perks.map((perk, index) => {
              const IconComponent = perk.icon;
              return (
                <div
                  key={index}
                  className="group bg-gray-50 dark:bg-gray-900 rounded-xl p-6 text-center hover:bg-gradient-to-br hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-950/50 dark:hover:to-purple-950/50 transition-all duration-300 border border-gray-200 dark:border-gray-800"
                >
                  <IconComponent className="w-8 h-8 text-blue-600 dark:text-blue-400 mb-3 mx-auto group-hover:scale-110 transition-transform duration-300" />
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                    {perk.title}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {perk.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-black/[0.02] dark:bg-grid-white/[0.02] bg-[size:40px_40px]" />

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-purple-600 dark:text-purple-400 font-semibold text-sm tracking-wider uppercase">
              Benefits & Perks
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mt-4 mb-6">
              We Take Care of Our Team
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Comprehensive benefits designed to support you professionally,
              personally, and financially
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <div
                  key={index}
                  className="group relative bg-white dark:bg-gray-950 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-200 dark:border-gray-800"
                >
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${benefit.gradient} rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section id="open-positions" className="py-24 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm tracking-wider uppercase">
              Open Positions
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mt-4 mb-6">
              Find Your Role
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Explore current opportunities to join our mission of transforming
              African education
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {openPositions.map((position) => (
              <div
                key={position.id}
                className="group bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-800"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span
                        className={`px-3 py-1 bg-gradient-to-r ${position.gradient} text-white text-sm rounded-full font-medium`}
                      >
                        {position.department}
                      </span>
                      <span className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                        <MdLocationOn className="w-4 h-4" />
                        {position.location}
                      </span>
                      <span className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                        <MdWorkOutline className="w-4 h-4" />
                        {position.type}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {position.title}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {position.description}
                    </p>

                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                        Key Requirements:
                      </h4>
                      <ul className="grid md:grid-cols-2 gap-2">
                        {position.requirements.map((req, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"
                          >
                            <MdChevronRight className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <Link
                      href={`/careers/${position.id}`}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
                    >
                      Apply Now
                      <HiArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recruitment Process */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-green-600 dark:text-green-400 font-semibold text-sm tracking-wider uppercase">
              Our Process
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mt-4 mb-6">
              Your Journey to Joining Us
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              A transparent and efficient hiring process designed to find the
              best fit for both you and our team
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  step: "01",
                  title: "Application",
                  description:
                    "Submit your application and portfolio. We review every application personally.",
                  icon: FaSearch,
                },
                {
                  step: "02",
                  title: "Interview",
                  description:
                    "Meet with team members to discuss your experience and our mission.",
                  icon: FaUsers,
                },
                {
                  step: "03",
                  title: "Technical Assessment",
                  description:
                    "Complete a relevant task that reflects real work you&apos;d do with us.",
                  icon: FaLaptop,
                },
                {
                  step: "04",
                  title: "Offer & Onboarding",
                  description:
                    "Receive your offer and join our comprehensive onboarding program.",
                  icon: MdAutoAwesome,
                },
              ].map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <div key={index} className="relative text-center">
                    {index < 3 && (
                      <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-blue-500 to-purple-500" />
                    )}
                    <div className="relative">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mb-4 mx-auto shadow-lg">
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-white dark:bg-gray-900 rounded-full flex items-center justify-center text-sm font-bold text-blue-600 border-2 border-blue-200 dark:border-blue-800">
                        {step.step}
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-700 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:30px_30px]" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float animation-delay-2000" />

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
            <FaHeart className="w-4 h-4 text-red-400" />
            <span className="text-sm text-blue-100">
              Don&apos;t see the right role?
            </span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Let&apos;s Build Together
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            We&apos;re always looking for talented individuals who share our
            passion for transforming education in Africa. Send us your resume
            and tell us how you can make an impact.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="group px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:shadow-2xl hover:shadow-white/20 transition-all duration-300 hover:-translate-y-0.5 inline-flex items-center gap-2"
            >
              Send Open Application
              <HiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/about/who-we-are"
              className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
