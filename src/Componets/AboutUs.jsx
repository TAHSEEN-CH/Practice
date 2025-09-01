import React from 'react'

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
    images: [
        { image: "/image (2).png" },
        { image: "/image (1).png" },
        { image: "/image (2).png" },
        { image: "/image (1).png" },
        { image: "/image (2).png" },
        { image: "/image (1).png" },
        { image: "/image (2).png" },
        { image: "/image (1).png" },
    ],
};



const AboutUs = () => {
    return (
        <>
            {/* About section  */}
            <div className='bg-[#F1F1F1] p-6 '>
                <div className='max-w-8xl mx-auto bg-[#FFFFFF]'>
                    <div className='flex p-5 px-10 overflow-hidden relative'>
                        <div className='lg:w-[83%] w-[85%]'>
                            <p className='font-extrabold text-black text-[28px] mb-1'>ABOUT US</p>
                            <div className='font-medium text-[16px] leading-10'>
                                <p>Welcome to [Company Name], where innovation meets excellence in manufacturing. Established in [Year], we are a leading manufacturer specializing in high-quality products tailored to meet the diverse needs of our customers. With a commitment to continuous improvement and customer satisfaction, we take pride in offering top-tier solutions across a wide range of industries. <br />
                                    At [Company Name], our vision is to revolutionize the manufacturing sector by blending cutting-edge technology with sustainable practices. From design to production, our dedicated team ensures each product is crafted to perfection, adhering to international quality standards.</p>
                            </div>
                        </div>
                        <div className='flex flex-col justify-center  bg-[#C9AF2F] absolute -top-5 -right-10 lg:h-[200px] lg:w-[250px] md:px-13 md:py-5 px-12 py-4    rounded-tl-[20px] rounded-bl-[20px] -rotate-[34deg]'>
                            <div className='flex flex-col items-center rotate-[34deg] text-[#FFFFFF] '>
                                <p className='lg:text-[120px] md:text-[90px] text-6xl font-bold lg:font-extrabold leading-[95%]'>26</p>
                                <span className='lg:text-[34px] md:text-[25px] text-xl font-medium'>Years</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* information section  */}
            <div className='bg-[#F1F1F1] p-6 pt-15'>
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
                    {/* images   */}
                    <div className='bg-[#F1F1F1] py-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 px-4'>
                        {CertificateInfo.images.map((item, index) => (
                            <div key={index} className='overflow-hidden'>
                                <img
                                    src={item.image}
                                    alt={`Certificate ${index + 1}`}
                                    className='w-full h-auto object-cover'
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>


        </>
    )
}

export default AboutUs