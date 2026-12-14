"use client";

import { useState } from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import {
    ArrowUpRight,
    Award,
    Headset,
    Building2,
    Send,
    Loader2,
} from "lucide-react";
import axios from "axios";
import ProductsSection from "./ProductsSection";

const stats = [
    {
        number: 13,
        suffix: "+",
        label: "Years of Experience",
        icon: Award,
    },
    {
        number: 100,
        suffix: "%",
        label: "Customer Support",
        icon: Headset,
    },
    {
        number: 3,
        suffix: "",
        label: "Core Sectors",
        icon: Building2,
    },
];

const initialForm = {
    name: "",
    email: "",
    phone: "",
    city: "N/A",
    product: "",
    message: "",
};

export default function AboutInquiry() {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    const [form, setForm] = useState(initialForm);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({
        type: "",
        message: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        setLoading(true);
        setStatus({ type: "", message: "" });

        const { name, email, phone, city, product, message } = form;

        const websiteUrl =
            window.location.hostname + window.location.pathname;

        try {
            const formData = {
                supplierToken: "6a9bd96879bd32ac5164a486",
                platform: websiteUrl || "Vands Engineering Contact Form",
                platformEmail: "sales.vands5@gmail.com",
                name,
                phone,
                email,
                city,
                product,
                message,
                place: city || "N/A",
            };

            const { data } = await axios.post(
                "https://brandbnalo.com/api/form/add",
                formData,
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                    timeout: 15000,
                }
            );

            if (!data?.success) {
                throw new Error(
                    data?.message ||
                    "Failed to submit inquiry. Please try again."
                );
            }

            setStatus({
                type: "success",
                message:
                    "Thank you! Your inquiry has been submitted successfully.",
            });

            const whatsappText = `Hi, I am ${name}.
Email: ${email || "N/A"}
Product: ${product || "N/A"}
City: ${city || "N/A"}
Message: ${message || "N/A"}
Contact: ${phone}`;

            const whatsappUrl = `https://wa.me/919990730939?text=${encodeURIComponent(
                whatsappText
            )}`;

            setForm(initialForm);

            window.location.assign(whatsappUrl);

        } catch (error) {
            console.error("Inquiry submission error:", error);

            setStatus({
                type: "error",
                message:
                    error.response?.data?.message ||
                    error.message ||
                    "Something went wrong. Please try again.",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section
            id="about-inquiry"
            className="relative overflow-hidden bg-[#f8f8f8] py-7 sm:py-10 lg:py-15"
        >
            {/* Background Decoration */}
            <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-red-500/[0.035] blur-[100px]" />

            <div className="relative mx-auto w-full max-w-[1500px] px-3 sm:px-8 lg:px-12">

                <div className="grid min-w-0 grid-cols-1 items-start gap-7 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-16 xl:gap-20">

                    {/* About Content */}
                    <div className="min-w-0">

                        {/* Eyebrow */}
                        <div className="mb-3 flex items-center gap-2 sm:gap-3">
                            <span className="h-[2px] w-7 shrink-0 bg-[#DC2626] sm:w-10" />

                            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#DC2626] sm:text-xs sm:tracking-[0.22em]">
                                About Our Company
                            </span>
                        </div>

                        {/* Heading */}
                        <h2 className="text-[clamp(26px,6.5vw,34px)] font-bold leading-[1.2] tracking-[-0.04em] text-[#111111] sm:text-[38px] lg:text-[44px] lg:leading-[1.15]">
                            Leading Airless Painting Machine{" "}

                            <span className="text-[#DC2626] sm:block">
                                Manufacturer & Wholesaler.
                            </span>
                        </h2>

                        {/* Description */}
                        <div className="mt-3 max-w-[650px] space-y-3 text-[13px] leading-[1.8] text-neutral-600 sm:mt-5 sm:text-[15px] sm:leading-[1.9]">

                            <p>
                                At{" "}
                                <strong className="font-semibold text-[#111111]">
                                    Vands Engineering Solutions
                                </strong>
                                , we are recognized as a premier Airless
                                Painting Machine Manufacturer, offering
                                cutting-edge solutions designed to deliver
                                superior performance, efficiency, and durability.
                            </p>

                            <p className="hidden sm:block">
                                With years of industry expertise, we have
                                established ourselves as a reliable Airless
                                Painting Machine Wholesaler and supplier,
                                catering to diverse industrial, commercial,
                                and construction needs across the market.
                            </p>

                            <p className="hidden sm:block">
                                Our advanced Airless Painting Machines are
                                engineered to provide smooth, uniform coating
                                with high transfer efficiency, reducing paint
                                wastage and ensuring a professional finish
                                every time.
                            </p>

                        </div>

                        {/* Animated Statistics */}
                        <div
                            ref={ref}
                            className="mt-5 grid grid-cols-3 gap-0 border-y border-neutral-200 py-4 sm:gap-5 sm:border-b-0 sm:py-5"
                        >
                            {stats.map((stat, index) => {
                                const Icon = stat.icon;

                                return (
                                    <div
                                        key={stat.label}
                                        className={`relative flex min-w-0 flex-col items-center px-1 text-center sm:items-start sm:px-0 sm:text-left ${
                                            index !== 0
                                                ? "border-l border-neutral-200 sm:pl-6"
                                                : ""
                                        }`}
                                    >
                                        <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 sm:mb-4 sm:h-auto sm:w-auto sm:rounded-none sm:bg-transparent">
                                            <Icon
                                                strokeWidth={1.7}
                                                className="h-5 w-5 text-[#DC2626] sm:h-[23px] sm:w-[23px]"
                                            />
                                        </div>

                                        <div className="flex items-baseline justify-center gap-0.5 text-[28px] font-bold leading-none tracking-[-0.05em] text-[#111111] sm:justify-start sm:gap-1 sm:text-[32px]">
                                            {inView ? (
                                                <CountUp
                                                    end={stat.number}
                                                    duration={2.5}
                                                    separator=","
                                                />
                                            ) : (
                                                "0"
                                            )}

                                            <span className="text-[#DC2626]">
                                                {stat.suffix}
                                            </span>
                                        </div>

                                        <p className="mt-2 max-w-[140px] text-[10px] font-medium leading-[1.4] text-neutral-500 sm:mt-1 sm:text-xs sm:leading-5">
                                            {stat.label}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Bottom Tagline */}
                        <div className="mt-4 flex items-center gap-2.5 sm:mt-5 sm:gap-3 sm:border-t sm:border-neutral-200 sm:pt-5">

                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DC2626]/30 text-[#DC2626] sm:h-10 sm:w-10">
                                <ArrowUpRight size={18} />
                            </span>

                            <p className="text-xs font-medium leading-5 text-neutral-600 sm:text-sm">
                                Quality Equipment. Reliable Performance.
                                Lasting Solutions.
                            </p>

                        </div>
                    </div>

                    {/* Products Section - Mobile Only */}
                    <div className="-mx-3 min-w-0 overflow-hidden sm:hidden">
                        <ProductsSection />
                    </div>

                    {/* Inquiry Form */}
                    <div
                        id="inquiry-form"
                        className="min-w-0 scroll-mt-24 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-[0_15px_40px_rgba(0,0,0,0.06)] sm:rounded-2xl sm:shadow-[0_25px_80px_rgba(0,0,0,0.07)]"
                    >

                        {/* Form Header */}
                        <div className="relative overflow-hidden bg-[#111111] px-4 py-5 text-white sm:px-10 sm:py-6">

                            <div className="pointer-events-none absolute -right-12 -top-20 h-52 w-52 rounded-full bg-[#DC2626]/20 blur-[60px]" />

                            <div className="relative">

                                <div className="mb-2 flex items-center gap-2 sm:mb-4 sm:gap-3">

                                    <span className="h-px w-6 bg-[#DC2626] sm:w-8" />

                                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f87171] sm:text-xs">
                                        Quick Inquiry
                                    </span>

                                </div>

                                <h3 className="text-[26px] font-bold leading-tight tracking-tight sm:text-[36px]">
                                    Get Your{" "}
                                    <span className="text-[#ef4444]">
                                        Best Quote.
                                    </span>
                                </h3>

                            </div>
                        </div>

                        {/* Form Body */}
                        <form
                            onSubmit={handleSubmit}
                            className="space-y-4 p-4 sm:space-y-6 sm:p-6"
                        >

                            {/* Name and Email */}
                            <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-5">

                                <FormInput
                                    label="Full Name"
                                    name="name"
                                    placeholder="Your full name"
                                    value={form.name}
                                    onChange={handleChange}
                                    autoComplete="name"
                                    required
                                />

                                <FormInput
                                    label="Email Address"
                                    name="email"
                                    type="email"
                                    placeholder="Your email address"
                                    value={form.email}
                                    onChange={handleChange}
                                    autoComplete="email"
                                    required
                                />

                            </div>

                            {/* Phone and Product */}
                            <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-5">

                                <FormInput
                                    label="Phone Number"
                                    name="phone"
                                    type="tel"
                                    placeholder="Your phone number"
                                    value={form.phone}
                                    onChange={handleChange}
                                    autoComplete="tel"
                                    required
                                />

                                {/* Product Selection */}
                                <div className="min-w-0">

                                    <label
                                        htmlFor="product"
                                        className="mb-1.5 block text-xs font-semibold text-[#222222] sm:mb-2 sm:text-sm"
                                    >
                                        Product Interested In{" "}
                                        <span className="text-[#DC2626]">
                                            *
                                        </span>
                                    </label>

                                    <select
                                        id="product"
                                        name="product"
                                        required
                                        value={form.product}
                                        onChange={handleChange}
                                        className="h-12 w-full min-w-0 rounded-lg border border-neutral-200 bg-[#fafafa] px-3 text-base text-[#333333] outline-none transition focus:border-[#DC2626] focus:ring-2 focus:ring-red-500/10 sm:h-[54px] sm:px-4 sm:text-sm"
                                    >
                                        <option value="">
                                            Select a Product
                                        </option>

                                        <option value="Airless Painting Machine">
                                            Airless Painting Machine
                                        </option>

                                        <option value="Electric Airless Paint Sprayer">
                                            Electric Airless Paint Sprayer
                                        </option>

                                        <option value="Industrial Painting Equipment">
                                            Industrial Painting Equipment
                                        </option>

                                        <option value="Painting Machine Accessories">
                                            Painting Machine Accessories
                                        </option>

                                        <option value="Other">
                                            Other
                                        </option>
                                    </select>

                                </div>
                            </div>

                            {/* Message */}
                            <div className="min-w-0">

                                <label
                                    htmlFor="message"
                                    className="mb-1.5 block text-xs font-semibold text-[#222222] sm:mb-2 sm:text-sm"
                                >
                                    Your Requirements{" "}
                                    <span className="text-[#DC2626]">
                                        *
                                    </span>
                                </label>

                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows={4}
                                    placeholder="Tell us about your product requirements, quantity, or any questions..."
                                    value={form.message}
                                    onChange={handleChange}
                                    className="block min-h-[100px] w-full resize-none rounded-lg border border-neutral-200 bg-[#fafafa] px-3 py-3 text-base leading-6 text-[#333333] outline-none transition focus:border-[#DC2626] focus:ring-2 focus:ring-red-500/10 sm:px-4 sm:py-4 sm:text-sm"
                                />

                            </div>

                            {/* Submission Status */}
                            {status.message && (
                                <div
                                    role="status"
                                    className={`break-words rounded-lg px-3 py-3 text-xs leading-5 sm:px-4 sm:text-sm ${
                                        status.type === "success"
                                            ? "bg-green-50 text-green-700"
                                            : "bg-red-50 text-red-700"
                                    }`}
                                >
                                    {status.message}
                                </div>
                            )}

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="group flex h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-3 text-[13px] font-bold text-white shadow-[0_8px_25px_rgba(220,38,38,0.2)] transition-all duration-300 hover:bg-[#111111] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 sm:h-[56px] sm:gap-3 sm:px-6 sm:text-sm"
                            >
                                {loading ? (
                                    <>
                                        <Loader2
                                            size={18}
                                            className="shrink-0 animate-spin"
                                        />
                                        Submitting...
                                    </>
                                ) : (
                                    <>
                                        <Send
                                            size={17}
                                            className="shrink-0 transition-transform group-hover:translate-x-1"
                                        />

                                        Submit Your Inquiry

                                        <ArrowUpRight
                                            size={17}
                                            className="shrink-0"
                                        />
                                    </>
                                )}
                            </button>

                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

function FormInput({
    label,
    name,
    type = "text",
    placeholder,
    value,
    onChange,
    autoComplete,
    required = false,
}) {
    return (
        <div className="min-w-0">

            <label
                htmlFor={name}
                className="mb-1.5 block text-xs font-semibold text-[#222222] sm:mb-2 sm:text-sm"
            >
                {label}

                {required && (
                    <span className="ml-1 text-[#DC2626]">
                        *
                    </span>
                )}
            </label>

            <input
                id={name}
                name={name}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                autoComplete={autoComplete}
                required={required}
                className="h-12 w-full min-w-0 rounded-lg border border-neutral-200 bg-[#fafafa] px-3 text-base text-[#333333] outline-none transition placeholder:text-neutral-400 focus:border-[#DC2626] focus:ring-2 focus:ring-red-500/10 sm:h-[54px] sm:px-4 sm:text-sm"
            />

        </div>
    );
}