import React from 'react'

const paginatedProducts = [
    {
        name: "Premium Cotton T-Shirt",
        price: 1200,
        minOrderQuantity: 50,
        supplier: "Alpha Clothing Co.",
        location: "Karachi",
        seller: "alpha-clothing",
        images: [
            { url: "/images/products/tshirt1.jpg" }
        ]
    },
    {
        name: "Wireless Bluetooth Speaker",
        price: 3500,
        minOrderQuantity: 10,
        supplier: "SoundTech Ltd.",
        location: "Lahore",
        seller: "soundtech",
        images: [
            { url: "/images/products/speaker1.jpg" }
        ]
    },
    {
        name: "Handmade Leather Wallet",
        price: 800,
        minOrderQuantity: 20,
        supplier: "Crafted Goods",
        location: "Sialkot",
        seller: "crafted-goods",
        images: [
            { url: "/images/products/wallet1.jpg" }
        ]
    },
    {
        name: "Eco-Friendly Bamboo Toothbrush",
        price: 150,
        minOrderQuantity: 100,
        supplier: "Green Supplies",
        location: "Faisalabad",
        seller: "green-supplies",
        images: [
            { url: "/images/products/toothbrush1.jpg" }
        ]
    },
];

const basicInfo = [
    { label: "Business Owner", value: "Mr. ABC" },
    { label: "Business Type", value: "Manufacturer, Wholesaler, Importer Exporter" },
    { label: "Business Legal Status", value: "Sole Proprietor" },
    { label: "Year of Establish", value: "1988" },
    { label: "Type of Products", value: "Jackets, Bags, Laptops etc." },
    { label: "Main Market", value: "USA, UK, Spain, Pakistan" },
    { label: "Yearly Revenue", value: "230000/- Lakh" },
];


const CertificateInfo = {
    certificates: [
        { label: "Business Owner", value: "1990" },
        { label: "Professional Tax", value: "2020" },
        { label: "ISO-9001", value: "2001-2030" },
        { label: "Chamber Of Commerce", value: "2021-2025" },
    ],
};



const Home = () => {
    return (
        <>
            {/* About section  */}
            <div className='bg-[#F1F1F1] p-6 '>
                <div className='max-w-8xl mx-auto '>
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                        {paginatedProducts.map((product, index) => (
                            <div
                                key={index}
                                className="flex flex-col justify-between bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200 cursor-pointer"
                            >
                                <div onClick={() => navigateToBusinessProfile(product.seller)}>
                                    <img
                                        src={product.images[0]?.url}
                                        alt={product.name}
                                        className="w-full h-[240px] object-cover"
                                    />

                                    <div className="p-4 flex flex-col gap-2 flex-1">
                                        <h3 className="font-medium text-base text-gray-900 line-clamp-2">
                                            {product.name}
                                        </h3>
                                        <p className="text-gray-700 text-sm">
                                            PKR {product.price?.toLocaleString()}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            Min Qty - {product.minOrderQuantity || "N/A"} Pcs
                                        </p>
                                        <p className="text-sm text-gray-500 italic mt-1">
                                            {product.supplier || "Madina Traders"} -{" "}
                                            {product.location || "Lahore"}
                                        </p>
                                    </div>
                                </div>

                                <div className="p-4 pt-0 grid grid-cols-2 gap-3">
                                    {/* <BulkPriceDialog product={product} /> */}
                                    <button
                                        className="bg-black text-white hover:bg-gray-800 py-2 text-sm rounded-md"
                                        onClick={() => navigateToBusinessProfile(product.seller)}
                                    >
                                        Contact Seller
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* information section  */}
            <div className='bg-[#F1F1F1] p-6 pt-10'>
                <div className='max-w-8xl mx-auto'>
                    {/* Header */}
                    <div className='px-6 md:px-10 bg-white h-[100px] flex items-center mb-1'>
                        <h2 className='text-[28px] tracking-wide font-extrabold'>BASIC INFORMATION</h2>
                    </div>

                    {/* Info Grid */}
                    <div className='bg-[#F1F1F1] py-6 grid grid-cols-1  gap-y-2.5'>
                        {basicInfo.map((item, index) => (
                            <div key={index} className='flex max-md:flex-col md:gap-[20px]'>
                                <div className='md:w-[50%] flex items-center ps-6 lg:ps-20 min-h-[40px] text-[25px] font-medium bg-[#FFFFFF]'>
                                    {item.label}
                                </div>
                                <div className='md:w-[50%] flex items-center ps-6 lg:ps-20 min-h-[40px] text-[25px] bg-[#FFFFFF]'>
                                    {item.value}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Sertifacate section  */}
            <div className='bg-[#F1F1F1] p-6'>
                <div className='max-w-8xl mx-auto'>
                    {/* Header */}
                    <div className='px-6 md:px-10 bg-white h-[100px] flex items-center mb-1'>
                        <h2 className='text-[28px] tracking-wide font-extrabold'>Registrations &  Certificates</h2>
                    </div>

                    {/* Info Grid */}
                    <div className='bg-[#F1F1F1] py-6 grid grid-cols-1  gap-y-2.5'>
                        {CertificateInfo.certificates.map((item, index) => (
                            <div key={index} className='flex max-md:flex-col md:gap-[20px]'>
                                <div className='md:w-[50%] flex items-center ps-6 lg:ps-20 min-h-[40px] text-[20px] font-medium bg-[#FFFFFF]'>
                                    {item.label}
                                </div>
                                <div className='md:w-[50%] flex items-center ps-6 lg:ps-20 min-h-[40px] text-[20px] bg-[#FFFFFF]'>
                                    {item.value}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>


        </>
    )
}

export default Home