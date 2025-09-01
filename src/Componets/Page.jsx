import React from 'react'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok, FaYoutube } from 'react-icons/fa'
import { PiXLogoBold } from 'react-icons/pi'


const Page = () => {
    return (
        <>
            <div className="h-fit font-sans bg-[#F1F1F1]">
                {/* Hero Section with Gradient Background */}
                <div className="relative bg-[#F1F1F1] py-12 px-6">
                    <div className="max-w-8xl mx-auto">
                        <div className="flex flex-col lg:flex-row gap-8 lg:gap-[25px] lg:h-[481px]">
                            {/* Left Section: Company Info */}
                            <div className="w-full lg:w-[40%] space-y-[8px]">
                                <div className="bg-[#FFFFFF]  backdrop-blur-sm rounded-[2px] h-[36%] px-8 py-2 space-y-4 shadow-sm border border-white/20 max-lg:py-4">
                                    <h1 className="text-4xl text-center lg:text-[50px] font-bold text-gray-800 ">
                                        Store Name
                                    </h1>
                                    <p className="text-center font-semibold text-[16px] text-black ">Location not available</p>
                                    <div className="flex justify-between mt-6 text-[16px]">
                                        <span className="text-gray-800 font-medium">Phone No. +923468074294</span>
                                        <span className="text-gray-800 font-medium">Detail</span>
                                    </div>
                                </div>

                                <div className="grid gap-[8px] md:grid-cols-1 h-[62%]">
                                    <div className="bg-[#FFFFFF] flex flex-col justify-center  rounded-[2px] px-6 shadow-sm border border-white/30 max-lg:py-4">
                                        <div className="flex items-center">
                                            <strong className="text-gray-800 text-lg">We Are</strong>
                                        </div>
                                        <p className="text-gray-600 text-base leading-relaxed">
                                            Business type not specified
                                        </p>
                                    </div>

                                    <div className="bg-[#FFFFFF] flex flex-col justify-center  rounded-[2px] px-6 shadow-sm border border-white/30 max-lg:py-4">
                                        <div className="flex items-center ">
                                            <strong className="text-gray-800 text-lg">We Deal</strong>
                                        </div>
                                        <p className="text-gray-600 text-base leading-relaxed">
                                            Products not specified
                                        </p>
                                    </div>

                                    <div className="bg-[#FFFFFF] flex flex-col justify-center  rounded-[2px] px-6 shadow-sm border border-white/30 max-lg:py-4">
                                        <div className="flex items-center">
                                            <strong className="text-gray-800 text-lg">We Offer</strong>
                                        </div>
                                        <p className="text-gray-600 text-base leading-relaxed">
                                            OEM, Customization, Private labeling
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Right Section: Image */}
                            <div className="w-full lg:w-[60%] h-full flex justify-center">
                                <img
                                    src="/image.jpg"
                                    alt="Store"
                                    className="rounded-[2px] w-full  object-cover shadow-2xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Enhanced Navigation Section */}
                <div className="relative z-10 px-6">
                    <div className="max-w-8xl mx-auto">
                        <div className="bg-[#FFFFFF] backdrop-blur-lg shadow-sm rounded-[2px] border border-white/20 overflow-hidden">
                            <div className="px-6 py-4 lg:px-8 lg:py-6">
                                <div className="flex flex-col lg:flex-row items-center justify-evenly gap-6 text-nowrap">
                                    {/* Left Navigation */}
                                    <div className="flex items-center space-x-8">
                                        <button className="relative px-4 py-2 font-semibold text-[20px]  text-gray-800">
                                            HOME
                                        </button>
                                        <button className="relative px-4 py-2 font-semibold text-[20px]  text-gray-800">
                                            PRODUCTS
                                        </button>
                                    </div>

                                    {/* Center Search */}
                                    <div className="relative w-full max-w-md lg:max-w-sm">
                                        <div className="relative group">
                                            <input
                                                type="text"
                                                placeholder="Search in this store..."
                                                className="w-full bg-[#F1F1F1] border border-gray-200/50 rounded-[2px] px-5 py-2.5 pl-12 text-[16px] focus:outline-none focus:ring-2 focus:ring-[#C9AF2F]/30 focus:border-[#C9AF2F] transition-all duration-300"
                                            />
                                            <button className="absolute top-1/2 right-5 -translate-y-1/2 p-1 text-gray-800">
                                                <svg
                                                    className="w-6 h-6"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2"
                                                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                                    />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Right Navigation */}
                                    <div className="flex items-center space-x-8">
                                        <button className="relative px-4 py-2 font-semibold text-[20px]  text-gray-800">
                                            ABOUT US
                                        </button>
                                        <button className="relative px-4 py-2 font-semibold text-[20px]  text-gray-800">
                                            CONTACT US
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* first section  */}
                <div className="bg-[#f2f2f2] py-10 flex justify-center px-6">
                    <div className="bg-[#FFFFFF] rounded-md border border-gray-300 px-6 py-6 w-full max-w-4xl">
                        <h2 className="text-xl font-semibold text-[20px] text-black">
                            Get the best deals, Faster and Smarter
                        </h2>
                        <p className="text-gray-500 font-medium text-[14px] mt-1">
                            Let us help you get the best deals quickly and efficiently. Fill the details below:
                        </p>

                        <form className="mt-5 flex flex-wrap gap-4 items-center">
                            <input
                                type="text"
                                placeholder="Product / service"
                                className="border border-gray-300 px-4 py-2 rounded-md w-full sm:w-auto flex-1 min-w-[180px]"
                            />
                            <input
                                type="text"
                                placeholder="Qty"
                                className="border border-gray-300 px-4 py-2 rounded-md w-full sm:w-auto flex-1 min-w-[100px]"
                            />
                            <input
                                type="email"
                                placeholder="E-mail"
                                className="border border-gray-300 px-4 py-2 rounded-md w-full sm:w-auto flex-1 min-w-[200px]"
                            />
                            <button
                                type="submit"
                                className="bg-[#C9AF2F] hover:bg-[#b89b2f] text-black font-semibold px-5 py-2 rounded-[3px]"
                            >
                                Submit
                            </button>
                        </form>
                    </div>
                </div>

                {/* second section  */}
                <div className="bg-[#f5f5f5] px-6 ">
                    <div className='bg-[#FFFFFF] border border-gray-400/40 rounded-[2px] max-w-8xl  mx-auto'>
                        <div className='bg-[#FFFFFF] max-w-4xl mx-auto md:pt-20 py-6 px-2'>
                            <span className="text-[20px]">To:-</span>
                            <div className='px-6'>
                                <p className="mb-4">
                                    <span className='text-[20px] tracking-wide'>Madina Traders</span>
                                    <span className="ml-4 font-bold text-[20px] tracking-wide">Message to Supplier</span>
                                    <span className="float-right text-xs text-gray-800 font-medium text-[16px] max-md:mt-2">0/1000</span>
                                </p>
                                <textarea
                                    rows="6"
                                    className="w-full border border-gray-300 p-3 rounded-[2px] resize-none text-[20px] placeholder-gray-500"
                                    placeholder="write your inquiry"
                                    maxLength={1000}
                                ></textarea>
                                <div className="mt-4 text-right">
                                    <button className="bg-[#C9AF2F] hover:bg-[#b89b2f] text-black font-semibold px-5 py-2 rounded-[3px]">
                                        Send Message
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* third section  */}
                <div className="bg-gray-100 px-6 py-8 md:py-12">
                    <div className="bg-white p-6 rounded-sm shadow-sm max-w-8xl mx-auto text-nowrap lg:px-8">
                        {/* Header */}
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 md:mb-12 gap-4">
                            <h2 className="text-xl lg:text-2xl font-bold">Madina Traders</h2>
                            <h2 className="text-xl font-bold hidden lg:block">Follow us</h2>
                        </div>

                        {/* Contact Info Grid */}
                        <div className="relative grid grid-cols-1 md:grid-cols-[32%_68%] lg:grid-cols-[25%_75%] gap-3 md:gap-6 lg:gap-8">
                            {/* Left Column - Contact Info */}
                            <div className="space-y-4">
                                {[
                                    { label: "Website:", value: "www.abc.com" },
                                    { label: "E-mail:", value: "abc@gmail.com" },
                                    { label: "Phone #:", value: "+92-321-1234567" },
                                    { label: "Phone #2:", value: "+92-321-1234567" },
                                    { label: "Phone #3:", value: "+92-321-1234567" },
                                ].map((item) => (
                                    <div key={item.label} className="flex gap-1 items-center">
                                        <span className="font-bold text-[17px] lg:text-[20px] w-32">{item.label}</span>
                                        <span className='font-semibold lg:text-[18px]'>{item.value}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Middle Column - Additional Info */}
                            <div className="space-y-4">
                                {[
                                    { label: "Whatsapp #:", value: "+92-321-1234567" },
                                    { label: "Whatsapp #2:", value: "+92-321-1234567" },
                                    { label: "Whatsapp #3:", value: "+92-321-1234567" },
                                    {
                                        label: "Land Mark:",
                                        value: (
                                            <div className="flex items-center">
                                                Laal Hawali
                                                <a href="#" className="text-[#00A3E8] text-[17px] lg:text-[20px] font-bold ml-4 ">Find on map</a>
                                            </div>
                                        )
                                    },
                                    {
                                        label: "Address:",
                                        value: "122-S Bazar Area, Laal Building, Pindi Road, Rawalpindi Cantt",
                                        className: "line-clamp-1 flex items-center over "
                                    },
                                ].map((item) => (
                                    <div key={item.label} className="flex max-lg:gap-0 gap-5 items-center ">
                                        <span className="font-bold text-[17px] lg:text-[20px] w-35">{item.label}</span>
                                        <span className={`flex-1 font-semibold lg:text-[18px] ${item.className || ''}`}>{item.value}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Right Column - Social Icons (exactly as you had them) */}
                            <div className="hidden absolute right-0 -top-2 lg:flex flex-col">
                                <div className="flex gap-6 pe-2">
                                    <div className="space-y-5">
                                        <FaFacebookF className="cursor-pointer h-[40px]" />
                                        <PiXLogoBold className="cursor-pointer h-[40px]" />
                                        <FaInstagram className="cursor-pointer h-[40px]" />
                                    </div>
                                    <div className="space-y-5">
                                        <FaLinkedinIn className="cursor-pointer h-[40px]" />
                                        <FaYoutube className="cursor-pointer h-[40px]" />
                                        <FaTiktok className="cursor-pointer h-[40px]" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Mobile Social Icons */}
                        <div className="lg:hidden mt-8 flex gap-3">
                            <h2 className="text-xl font-bold mb-4">Follow us :</h2>
                            <div className="flex space-x-3 md:space-x-5 ">
                                <FaFacebookF className="cursor-pointer h-[30px]" />
                                <PiXLogoBold className="cursor-pointer h-[30px]" />
                                <FaInstagram className="cursor-pointer h-[30px]" />
                                <FaLinkedinIn className="cursor-pointer h-[30px]" />
                                <FaYoutube className="cursor-pointer h-[30px]" />
                                <FaTiktok className="cursor-pointer h-[30px]" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Page