
import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight,
    BookOpen,
    GraduationCap,
    Target,
    Users,
    Award,
    Lightbulb,
    CheckCircle2,
    Star,
    Heart,
    Trophy,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import BannerCarousel from "@/components/home/BannerCarousel";
import Footer from "@/components/layout/Footer";

const features = [
    {
        icon: BookOpen,
        title: "Quality Education",
        description:
            "Well-structured learning programs designed to build strong concepts and academic confidence.",
    },
    {
        icon: Users,
        title: "Expert Faculty",
        description:
            "Learn from dedicated and experienced teachers who make complex topics easier to understand.",
    },
    {
        icon: Target,
        title: "Focused Preparation",
        description:
            "Exam-oriented preparation with regular practice, assessments, and performance tracking.",
    },
    {
        icon: Lightbulb,
        title: "Smart Learning",
        description:
            "A student-friendly learning environment that encourages curiosity, consistency, and growth.",
    },
];

const values = [
    "Experienced and dedicated teaching faculty",
    "Concept-based learning and practical explanations",
    "Regular tests and performance assessments",
    "Comprehensive study materials and practice questions",
    "Individual attention and student support",
    "Preparation for school and competitive examinations",
];

const stats = [
    { value: "Expert", label: "Teaching Faculty", icon: GraduationCap },
    { value: "Focused", label: "Learning Approach", icon: Target },
    { value: "Regular", label: "Practice & Tests", icon: BookOpen },
    { value: "Student", label: "First Approach", icon: Heart },
];

export default function AboutPage() {
    return (
        <>
            <Navbar />
            <div className="mt-3">
                <BannerCarousel />
            </div>

            <main className="overflow-hidden bg-white">

                {/* About Hero Section */}
                <section className="relative overflow-hidden bg-[#f7f9fd] py-16 sm:py-20">
                    <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#b31012]/5 blur-3xl" />
                    <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#072E7D]/5 blur-3xl" />

                    <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">

                        <div>
                            <span className="inline-flex items-center gap-2 rounded-full border border-[#b31012]/15 bg-[#b31012]/5 px-4 py-2 text-sm font-semibold text-[#b31012]">
                                <GraduationCap size={17} />
                                About Accelerate Academy
                            </span>

                            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
                                Empowering Students
                                <span className="block text-[#b31012]">
                                    To Achieve More
                                </span>
                            </h1>

                            <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                                At Accelerate Academy, we believe every student
                                has the potential to succeed. Our mission is to
                                provide quality education, expert guidance, and
                                a supportive learning environment that helps
                                students achieve their academic goals.
                            </p>

                            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                                <a
                                    href="https://www.youtube.com/@AccelerateAcademy2.0"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#b31012] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#b31012]/20 transition hover:-translate-y-1 hover:bg-[#920d0f]"
                                >
                                    Explore Our Courses
                                    <ArrowRight size={18} />
                                </a>

                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-slate-700 transition hover:border-[#072E7D] hover:text-[#072E7D]"
                                >
                                    Contact Us
                                </Link>
                            </div>

                            <div className="mt-9 flex flex-wrap items-center gap-5 text-sm font-medium text-slate-600">
                                <span className="flex items-center gap-2">
                                    <CheckCircle2 size={18} className="text-green-600" />
                                    Student-focused learning
                                </span>
                                <span className="flex items-center gap-2">
                                    <CheckCircle2 size={18} className="text-green-600" />
                                    Expert guidance
                                </span>
                            </div>
                        </div>

                        <div className="relative mx-auto w-full max-w-xl">
                            <div className="absolute -left-5 -top-5 h-28 w-28 rounded-2xl border-2 border-dashed border-[#b31012]/30 sm:-left-7 sm:-top-7" />

                            <div className="relative overflow-hidden rounded-[2rem] bg-[#072E7D] p-2 shadow-2xl shadow-[#072E7D]/15">
                                <div className="relative h-[320px] overflow-hidden rounded-[1.5rem] bg-slate-100 sm:h-[600px]">
                                    <Image
                                        src="/images/teacher/main.png"
                                        alt="Accelerate Academy teacher"
                                        fill
                                        priority
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                        className="object-cover object-top"
                                    />

                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#072E7D]/90 via-[#072E7D]/40 to-transparent p-6 pt-24 sm:p-8 sm:pt-28">
                                        <p className="text-xl font-bold text-white sm:text-2xl">
                                            Learn Today, Lead Tomorrow
                                        </p>
                                        <p className="mt-2 text-sm text-white/80">
                                            Building knowledge, confidence, and brighter futures.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute -bottom-5 -left-2 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:-left-8 sm:p-5">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#b31012]/10 text-[#b31012]">
                                    <Trophy size={25} />
                                </div>
                                <div>
                                    <p className="font-bold text-slate-900">
                                        Your Success
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        Our Priority
                                    </p>
                                </div>
                            </div>

                            <div className="absolute -right-3 top-10 hidden rounded-2xl bg-white p-4 shadow-xl sm:block">
                                <div className="flex gap-1 text-amber-400">
                                    {[1, 2, 3, 4, 5].map((item) => (
                                        <Star key={item} size={15} fill="currentColor" />
                                    ))}
                                </div>
                                <p className="mt-2 text-xs font-bold text-slate-700">
                                    Excellence in Education
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Stats Section */}
                <section className="relative z-10 mx-auto -mt-5 max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-xl shadow-slate-200/60 sm:grid-cols-4">
                        {stats.map((stat, index) => {
                            const Icon = stat.icon;

                            return (
                                <div
                                    key={stat.label}
                                    className={`flex flex-col items-center justify-center px-3 py-7 text-center sm:py-9 ${index < 2 ? "border-b sm:border-b-0" : ""
                                        } ${index % 2 === 0 ? "border-r" : ""
                                        } ${index !== 3 ? "sm:border-r" : ""
                                        } border-slate-100`}
                                >
                                    <Icon size={27} className="text-[#b31012]" />
                                    <h3 className="mt-3 text-xl font-extrabold text-[#072E7D] sm:text-2xl">
                                        {stat.value}
                                    </h3>
                                    <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
                                        {stat.label}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Our Story Section */}
                <section className="py-20 sm:py-24">
                    <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">

                        <div className="relative order-2 lg:order-1">
                            <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl border-2 border-[#b31012]/20" />

                            <div className="relative overflow-hidden rounded-3xl bg-[#072E7D] p-8 text-white sm:p-12">
                                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
                                    <BookOpen size={34} />
                                </div>

                                <h3 className="text-2xl font-bold sm:text-3xl">
                                    Education Is The Foundation Of Every Success Story.
                                </h3>

                                <p className="mt-5 leading-7 text-white/75">
                                    We focus on creating an environment where
                                    students feel confident to ask questions,
                                    explore new ideas, and develop the skills
                                    they need for a successful future.
                                </p>

                                <div className="mt-8 h-1.5 w-24 rounded-full bg-[#b31012]" />
                            </div>

                            <div className="absolute -bottom-5 -right-3 rounded-2xl bg-[#b31012] px-6 py-4 text-white shadow-xl sm:-right-5">
                                <p className="text-lg font-extrabold">
                                    Learn. Practice. Succeed.
                                </p>
                            </div>
                        </div>

                        <div className="order-1 lg:order-2">
                            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#b31012]">
                                Our Story
                            </span>

                            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
                                Building A Stronger
                                <span className="text-[#b31012]"> Future </span>
                                Through Education
                            </h2>

                            <p className="mt-6 leading-7 text-slate-600">
                                Accelerate Academy is committed to making
                                quality education accessible and meaningful
                                for every student. We understand that every
                                student learns differently, which is why we
                                emphasize clear explanations, structured
                                preparation, and continuous improvement.
                            </p>

                            <p className="mt-4 leading-7 text-slate-600">
                                From school academics to competitive
                                examinations, we aim to guide students at
                                every step of their educational journey with
                                the right resources, mentorship, and support.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Mission and Vision */}
                <section className="bg-[#f7f9fd] py-20 sm:py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                        <div className="mx-auto max-w-2xl text-center">
                            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#b31012]">
                                What Drives Us
                            </span>
                            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                                Our Mission & Vision
                            </h2>
                            <p className="mt-4 leading-7 text-slate-600">
                                Our commitment is to help students learn
                                better, perform confidently, and move closer
                                to their dreams.
                            </p>
                        </div>

                        <div className="mt-12 grid gap-7 md:grid-cols-2">
                            <div className="group rounded-3xl border border-slate-100 bg-white p-7 shadow-lg shadow-slate-200/40 transition hover:-translate-y-2 hover:shadow-xl sm:p-10">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#b31012]/10 text-[#b31012] transition group-hover:bg-[#b31012] group-hover:text-white">
                                    <Target size={28} />
                                </div>

                                <h3 className="mt-7 text-2xl font-bold text-slate-900">
                                    Our Mission
                                </h3>

                                <p className="mt-4 leading-7 text-slate-600">
                                    To provide high-quality, student-centered
                                    education through expert teaching,
                                    structured learning, and continuous
                                    academic support. We strive to build
                                    confidence, strengthen concepts, and
                                    inspire students to achieve their full
                                    potential.
                                </p>
                            </div>

                            <div className="group rounded-3xl border border-slate-100 bg-white p-7 shadow-lg shadow-slate-200/40 transition hover:-translate-y-2 hover:shadow-xl sm:p-10">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#072E7D]/10 text-[#072E7D] transition group-hover:bg-[#072E7D] group-hover:text-white">
                                    <Award size={28} />
                                </div>

                                <h3 className="mt-7 text-2xl font-bold text-slate-900">
                                    Our Vision
                                </h3>

                                <p className="mt-4 leading-7 text-slate-600">
                                    To become a trusted learning destination
                                    where every student gets the opportunity,
                                    guidance, and resources to succeed
                                    academically and develop into a confident,
                                    responsible individual.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Why Choose Us */}
                <section className="py-20 sm:py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                        <div className="mx-auto max-w-2xl text-center">
                            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#b31012]">
                                Why Accelerate Academy?
                            </span>

                            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                                What Makes Our Learning Different?
                            </h2>

                            <p className="mt-4 leading-7 text-slate-600">
                                We combine quality teaching, smart learning
                                methods, and continuous guidance to make
                                education more effective.
                            </p>
                        </div>

                        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {features.map((feature) => {
                                const Icon = feature.icon;

                                return (
                                    <div
                                        key={feature.title}
                                        className="group rounded-2xl border border-slate-100 bg-white p-7 shadow-lg shadow-slate-200/40 transition hover:-translate-y-2 hover:border-[#b31012]/20 hover:shadow-xl"
                                    >
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#b31012]/10 text-[#b31012] transition group-hover:bg-[#b31012] group-hover:text-white">
                                            <Icon size={27} />
                                        </div>

                                        <h3 className="mt-6 text-lg font-bold text-slate-900">
                                            {feature.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-slate-500">
                                            {feature.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Our Commitment */}
                <section className="bg-[#f7f9fd] py-20 sm:py-24">
                    <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">

                        <div>
                            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#b31012]">
                                Our Commitment
                            </span>

                            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
                                Everything Students Need To
                                <span className="text-[#b31012]"> Succeed</span>
                            </h2>

                            <p className="mt-5 leading-7 text-slate-600">
                                We are committed to supporting students with
                                the right learning resources and guidance
                                throughout their academic journey.
                            </p>

                            <div className="mt-8 space-y-4">
                                {values.map((value) => (
                                    <div key={value} className="flex items-start gap-3">
                                        <CheckCircle2
                                            size={21}
                                            className="mt-0.5 shrink-0 text-green-600"
                                        />
                                        <p className="text-sm font-medium leading-6 text-slate-700 sm:text-base">
                                            {value}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-3xl bg-[#072E7D] p-8 text-white shadow-2xl shadow-[#072E7D]/15 sm:p-12">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
                                <GraduationCap size={34} />
                            </div>

                            <h3 className="mt-8 text-3xl font-extrabold leading-tight sm:text-4xl">
                                Every Student Deserves The Opportunity To Shine.
                            </h3>

                            <p className="mt-5 leading-7 text-white/75">
                                With the right guidance, consistent effort,
                                and a positive learning environment, every
                                student can take meaningful steps towards
                                their goals.
                            </p>

                            <a
                                href="https://www.youtube.com/@AccelerateAcademy2.0"
                                className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-4 text-sm font-bold text-[#072E7D] transition hover:bg-[#b31012] hover:text-white"
                            >
                                Start Learning
                                <ArrowRight size={18} />
                            </a>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
                    <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#b31012] px-6 py-14 text-center text-white sm:px-12 sm:py-16">
                        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
                        <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full border-[35px] border-white/10" />

                        <div className="relative">
                            <span className="text-sm font-bold uppercase tracking-[0.2em] text-white/75">
                                Your Journey Starts Here
                            </span>

                            <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                                Ready To Take The Next Step Towards Success?
                            </h2>

                            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
                                Join Accelerate Academy and take your first
                                step towards better learning, stronger
                                concepts, and a brighter future.
                            </p>

                            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
                                <a
                                    href="https://www.youtube.com/@AccelerateAcademy2.0"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 text-sm font-bold text-[#b31012] transition hover:-translate-y-1 hover:bg-[#072E7D] hover:text-white"
                                >
                                    Explore Courses
                                    <ArrowRight size={18} />
                                </a>

                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center rounded-xl border border-white/40 px-8 py-4 text-sm font-bold text-white transition hover:bg-white/10"
                                >
                                    Get In Touch
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
