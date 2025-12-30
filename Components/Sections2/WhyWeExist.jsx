import React from 'react';

const WhyWeExist = () => {
  return (
    <section className="bg-[#3a5a85] min-h-[400px] flex items-center justify-center px-6 py-30">
      <div className="max-w-4xl mx-auto text-center text-white">
        {/* Sub-heading */}
        <p className=" tracking-widest text-sm mb-4 opacity-90">
          Our Purpose
        </p>

        {/* Main Heading */}
        <h2 className="text-4xl md:text-5xl font-light mb-8">
          Why We Exist
        </h2>

        {/* Paragraph Content */}
        <div className="space-y-6 text-lg md:text-xl font-light leading-relaxed max-w-5xl mx-auto">
          <p>
            Healthcare providers face increasing complexity in billing, coding, and compliance. 
            Administrative tasks can take valuable time away from patient care and create financial uncertainty.
          </p>
          
          <p>
            CortexaMed was created to solve these challenges. We believe that healthcare providers 
            deserve a billing partner who understands their needs, communicates clearly, and delivers results.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyWeExist;