
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import {
    AlertCircle,
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    Loader2,
    MessageCircle,
    Send,
} from "lucide-react";
import Enquiry from "@/components/Enquiry";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const featuredProducts = [
    {
        id: "kerb-painting-machine",
        name: "Kerb Painting Machine",
        category: "Road Marking",
        image: "/Kerb painting Machine.webp",
        description:
            "A high-performance road marking solution for kerbs, dividers, pavements, and road edges.",
    },
    {
        id: "polycoat",
        name: "POLYCOAT Spray Machine",
        category: "Polyurea & Polyurethane",
        image: "/prods/POLYCOAT.webp",
        description:
            "A precision plural-component spraying machine for waterproofing and protective coating applications.",
    },
    {
        id: "hydrocoat",
        name: "HYDROCOAT Spray Machine",
        category: "Polyurea & Polyurethane",
        image: "/prods/HYDROCOAT.webp",
        description:
            "A heavy-duty hydraulic spraying system designed for large-scale polyurea and polyurethane projects.",
    },
];

const otherProducts = [
    {
        id: "maruti-450",
        name: "Airless Painting Machine Manufacturer",
        image: "/prods/MARUTI.webp",
        category: "electric-paint-machine",
    },
    {
        id: "e-junior",
        name: "Airless Painting Machine Supplier",
        image: "/prods/ejunior.webp",
        category: "electric-paint-machine",
    },
    {
        id: "digicoat",
        name: "Airless Spray Machine Manufacturer",
        image: "/prods/DIGICOAT 495.webp",
        category: "electric-paint-machine",
    },
    {
        id: "eco-pro",
        name: "Airless Spray Machine Supplier",
        image: "/cat/Products/airless-painting-machine/ECO-PRO.webp",
        category: "electric-paint-machine",
    },
    {
        id: "eco-pro-plus",
        name: "Portable Airless Painting Machine",
        image: "/prods/ecopro+.webp",
        category: "electric-paint-machine",
    },
    {
        id: "vands-7951",
        name: "Electric Airless Painting Machine",
        image: "/prods/Vands 7951.webp",
        category: "wall-putty-spray-machines",
    },
    {
        id: "galaxy",
        name: "Airless Spray Painting Machine",
        image: "/cat/Products/airless-painting-machine/GALAXY.webp",
        category: "wall-putty-spray-machines",
    },
   
   
    {
        id: "professional",
        name: "Pneumatic Airless Paint Sprayer",
        image: "/cat/Products/airless-painting-machine/PROFESSIONAL.webp",
        category: "heavy-duty-industrial-application",
    },
    {
        id: "maxcoat",
        name: "Commercial Airless Painting Machine",
        image: "/prods/MAXCOAT.webp",
        category: "heavy-duty-industrial-application",
    },
    {
        id: "vands-915",
        name: "Airless Paint & Putty Sprayers",
        image: "/prods/VANDS-915.webp",
        category: "rugged-series",
    },
    {
        id: "vands-930",
        name: "Heavy Duty Airless Painting Machine",
        image: "/prods/VANDS-930.webp",
        category: "rugged-series",
    },
    {
        id: "vands-950",
        name: "Heavy Duty Airless Paint Sprayer",
        image: "/prods/VANDS-950.webp",
        category: "rugged-series",
    },
    {
        id: "vands-980",
        name: "Industrial Airless Painting Machine",
        image: "/prods/VANDS-980.webp",
        category: "rugged-series",
    },
];

const quoteInitialForm = {
    name: "",
    email: "",
    phone: "",
    product: "",
    message: "",
};

const whatsappNumber = "919990730939";

function getWhatsAppInquiryUrl(productName) {
    const message = `Hi, I am interested in ${productName}. Please provide more details.`;

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function QuoteForm({ productName }) {
    const [form, setForm] = useState({
        ...quoteInitialForm,
        product: productName,
    });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: "", message: "" });

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]:
                name === "phone"
                    ? value.replace(/\D/g, "").slice(0, 10)
                    : value,
        }));

        if (status.message) {
            setStatus({ type: "", message: "" });
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (loading) return;

        if (!/^[6-9]\d{9}$/.test(form.phone)) {
            setStatus({
                type: "error",
                message: "Enter a valid 10-digit mobile number.",
            });
            return;
        }

        setLoading(true);
        setStatus({ type: "", message: "" });

        try {
            const { data } = await axios.post(
                "https://brandbnalo.com/api/form/add",
                {
                    supplierToken: "6a9bd96879bd32ac5164a486",
                    platform:
                        window.location.hostname +
                        window.location.pathname,
                    platformEmail: "sales.vands5@gmail.com",
                    name: form.name,
                    phone: form.phone,
                    email: form.email,
                    city: "N/A",
                    product: form.product,
                    message: form.message,
                    place: "N/A",
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                    timeout: 15000,
                }
            );

            if (!data?.success) {
                throw new Error(
                    data?.message || "Unable to submit your inquiry."
                );
            }

            setStatus({
                type: "success",
                message: "Inquiry submitted successfully!",
            });

            const whatsappText = `Hi, I am ${form.name}.
Email: ${form.email || "N/A"}
Product: ${form.product}
Message: ${form.message || "N/A"}
Contact: ${form.phone}`;

            setForm({
                ...quoteInitialForm,
                product: productName,
            });

            window.location.assign(
                `https://wa.me/919990730939?text=${encodeURIComponent(
                    whatsappText
                )}`
            );
        } catch (error) {
            setStatus({
                type: "error",
                message:
                    error.response?.data?.message ||
                    error.message ||
                    "Unable to submit. Please try again.",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="hidden border-l border-neutral-200 bg-white p-5 md:flex md:flex-col md:justify-center lg:p-7">
            <div className="mb-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#DC2626]">
                    Quick Inquiry
                </p>
                <h4 className="mt-2 text-xl font-bold text-[#111111] lg:text-2xl">
                    Get Your Best Quote
                </h4>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
                <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Full name"
                    autoComplete="name"
                    required
                    minLength={2}
                    className="h-11 w-full rounded-lg border border-neutral-200 bg-[#fafafa] px-3 text-sm outline-none transition focus:border-[#DC2626]"
                />
                <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    autoComplete="tel"
                    inputMode="numeric"
                    required
                    className="h-11 w-full rounded-lg border border-neutral-200 bg-[#fafafa] px-3 text-sm outline-none transition focus:border-[#DC2626]"
                />
                <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email address"
                    autoComplete="email"
                    required
                    className="h-11 w-full rounded-lg border border-neutral-200 bg-[#fafafa] px-3 text-sm outline-none transition focus:border-[#DC2626]"
                />
                <select
                    name="product"
                    value={form.product}
                    onChange={handleChange}
                    required
                    className="h-11 w-full rounded-lg border border-neutral-200 bg-[#fafafa] px-3 text-sm outline-none transition focus:border-[#DC2626]"
                >
                    <option value="">Select a product</option>
                    {featuredProducts.map((product) => (
                        <option key={product.id} value={product.name}>
                            {product.name}
                        </option>
                    ))}
                </select>
                <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Your requirements"
                    rows={2}
                    className="w-full resize-none rounded-lg border border-neutral-200 bg-[#fafafa] px-3 py-2.5 text-sm outline-none transition focus:border-[#DC2626]"
                />

                {status.message && (
                    <div
                        role="status"
                        className={`flex items-start gap-2 rounded-lg px-3 py-2 text-xs ${
                            status.type === "success"
                                ? "bg-green-50 text-green-700"
                                : "bg-red-50 text-red-700"
                        }`}
                    >
                        {status.type === "success" ? (
                            <CheckCircle2 size={16} className="shrink-0" />
                        ) : (
                            <AlertCircle size={16} className="shrink-0" />
                        )}
                        <span>{status.message}</span>
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-4 text-sm font-bold text-white transition-colors hover:bg-[#111111] disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading ? (
                        <>
                            <Loader2 size={17} className="animate-spin" />
                            Submitting...
                        </>
                    ) : (
                        <>
                            <Send size={17} />
                            Request a Quote
                        </>
                    )}
                </button>
            </form>
        </div>
    );
}

function FeaturedCard({
    product,
    showQuoteForm = false,
    onInquiry,
}) {
    return (
        <div className="grid overflow-hidden rounded-xl border border-neutral-200 bg-[#f8f8f8] transition-all duration-300 hover:border-[#DC2626]/50 hover:shadow-[0_18px_55px_rgba(0,0,0,0.10)] sm:rounded-2xl md:grid-cols-3">
            <div className="grid md:col-span-2 md:grid-cols-2">
                <Link
                    href={`/products/${product.id}`}
                    className="group relative min-h-[370px] overflow-hidden bg-[#f8f8f8] sm:min-h-[340px] md:min-h-[460px]"
                >
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 767px) 100vw, 58vw"
                        className="object-cover transition-transform duration-500 scale-[1.03] group-hover:scale-[1.08] md:object-contain"
                    />
                </Link>

                <div className="flex flex-col justify-center p-5 sm:p-10 lg:p-14">
                    <Link
                        href={`/products/${product.id}`}
                        className="group/product"
                    >
                        <span className="mb-3 w-fit rounded-full bg-[#DC2626]/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#DC2626] sm:mb-4 sm:px-4 sm:py-2 sm:text-xs">
                            {product.category}
                        </span>
                        <h4 className="text-xl mt-2 font-bold leading-tight text-[#111111] transition-colors group-hover/product:text-[#DC2626] sm:text-3xl lg:text-4xl">
                            {product.name}
                        </h4>
                        <p className="mt-3 max-w-xl text-sm leading-6 text-neutral-600 sm:mt-4 sm:text-base sm:leading-7">
                            {product.description}
                        </p>
                        <span className="mt-5 inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#DC2626] sm:mt-7 sm:text-sm">
                            View Product
                            <ArrowRight size={18} />
                        </span>
                    </Link>

                    <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-7">
                        <button
                            type="button"
                            onClick={onInquiry}
                            className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-3 text-xs font-bold text-white transition-colors hover:bg-[#111111] sm:text-sm"
                        >
                            <Send size={16} />
                            Inquiry
                        </button>
                        <a
                            href={getWhatsAppInquiryUrl(product.name)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`WhatsApp inquiry for ${product.name}`}
                            className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-green-500 bg-white px-3 text-xs font-bold text-green-500 transition-colors hover:bg-green-600 hover:text-white sm:text-sm"
                        >
                            <MessageCircle size={16} />
                            WhatsApp Inquiry
                        </a>
                    </div>
                </div>
            </div>

            {showQuoteForm && <QuoteForm productName={product.name} />}
        </div>
    );
}



export default function ProductsSection() {
    const [selectedProduct, setSelectedProduct] = useState("");

    const openInquiry = (productName) => {
        setSelectedProduct(productName);
    };

    return (
        <section
            id="our-products"
            className="overflow-hidden bg-white py-10 sm:py-12 lg:py-15"
        >
            <div className="mx-auto max-w-[1500px] px-4 sm:px-8 lg:px-12">

                {/* Section Heading */}
                <div className="mb-8 text-center sm:mb-10">
                    <div className="mb-4 flex items-center justify-center gap-3">
                        <span className="h-[2px] w-8 bg-[#DC2626]" />
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DC2626]">
                            Our Collection
                        </span>
                        <span className="h-[2px] w-8 bg-[#DC2626]" />
                    </div>

                    <h2 className="text-3xl font-bold tracking-[-0.04em] text-[#111111] sm:text-4xl lg:text-5xl">
                        Explore Our{" "}
                        <span className="text-[#DC2626]">
                            Products
                        </span>
                    </h2>
                </div>

                {/* Featured Products */}
                <div className="mb-10 sm:mb-14">
                    <div className="mb-5 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DC2626]">
                                Featured Machines
                            </p>
                            <h3 className="mt-2 text-xl font-bold leading-tight text-[#111111] sm:text-3xl">
                                Our Main Product Categories
                            </h3>
                        </div>

                        <div className="hidden shrink-0 items-center gap-2 md:flex">
                            <button
                                type="button"
                                aria-label="Previous featured product"
                                className="featured-prev flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-[#111111] transition-all hover:border-[#DC2626] hover:bg-[#DC2626] hover:text-white sm:h-11 sm:w-11"
                            >
                                <ArrowLeft size={18} />
                            </button>
                            <button
                                type="button"
                                aria-label="Next featured product"
                                className="featured-next flex h-9 w-9 items-center justify-center rounded-full bg-[#DC2626] text-white transition-all hover:bg-[#111111] sm:h-11 sm:w-11"
                            >
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>

                    <div className="space-y-4 md:hidden">
                        {featuredProducts.map((product) => (
                            <FeaturedCard
                                key={product.id}
                                product={product}
                                onInquiry={() => openInquiry(product.name)}
                            />
                        ))}
                    </div>

                    <div className="hidden md:block">
                        <Swiper
                            modules={[Navigation, Autoplay]}
                            slidesPerView={1}
                            navigation={{
                                prevEl: ".featured-prev",
                                nextEl: ".featured-next",
                            }}
                            autoplay={{
                                delay: 2000,
                                disableOnInteraction: false,
                                pauseOnMouseEnter: true,
                            }}
                            loop={true}
                            className="featured-products-swiper"
                        >
                            {featuredProducts.map((product) => (
                                <SwiperSlide key={product.id}>
                                    <FeaturedCard
                                        product={product}
                                        showQuoteForm
                                        onInquiry={() =>
                                            openInquiry(product.name)
                                        }
                                    />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>

                {/* Other Products */}
                <div>
                    <div className="mb-5 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DC2626]">
                                More Products
                            </p>
                            <h3 className="mt-2 text-xl font-bold leading-tight text-[#111111] sm:text-3xl">
                                Explore Other Machines
                            </h3>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                            <button
                                type="button"
                                aria-label="Previous product"
                                className="other-prev flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-[#111111] transition-all hover:border-[#DC2626] hover:bg-[#DC2626] hover:text-white sm:h-11 sm:w-11"
                            >
                                <ArrowLeft size={18} />
                            </button>
                            <button
                                type="button"
                                aria-label="Next product"
                                className="other-next flex h-9 w-9 items-center justify-center rounded-full bg-[#DC2626] text-white transition-all hover:bg-[#111111] sm:h-11 sm:w-11"
                            >
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>

                    <Swiper
                        modules={[Navigation, Autoplay]}
                        spaceBetween={12}
                        slidesPerView={2}
                        navigation={{
                            prevEl: ".other-prev",
                            nextEl: ".other-next",
                        }}
                        autoplay={{
                            delay: 3200,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        loop={true}
                        breakpoints={{
                            480: {
                                slidesPerView: 2,
                                spaceBetween: 12,
                            },
                            640: {
                                slidesPerView: 3,
                                spaceBetween: 16,
                            },
                            1024: {
                                slidesPerView: 4,
                                spaceBetween: 20,
                            },
                            1280: {
                                slidesPerView: 5,
                                spaceBetween: 24,
                            },
                        }}
                        className="other-products-swiper"
                    >
                        {otherProducts.map((product) => (
                            <SwiperSlide key={product.id} className="!h-auto">
                                <button
                                    type="button"
                                    onClick={() => setSelectedProduct(product.name)}
                                    className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#eeeeee] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#DC2626]/50 hover:shadow-[0_12px_35px_rgba(0,0,0,0.08)] sm:rounded-xl"
                                >
                                    <div className="relative aspect-square w-full overflow-hidden bg-[#f8f8f8]">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, (max-width: 1279px) 25vw, 20vw"
                                            className="object-contain transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>
                                    <div className="flex min-h-[50px] flex-1 items-center justify-center border-t border-[#f1f1f1] px-2 py-2 text-center sm:min-h-[72px] sm:px-4">
                                        <h4 className="text-[10px] font-semibold leading-[1.4] text-[#111111] transition-colors duration-300 group-hover:text-[#DC2626] sm:text-sm lg:text-[15px]">
                                            {product.name}
                                        </h4>
                                    </div>
                                </button>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div >

            <Enquiry
                isOpen={Boolean(selectedProduct)}
                onClose={() => setSelectedProduct("")}
                selectedProduct={selectedProduct}
            />
        </section >
    );
}
