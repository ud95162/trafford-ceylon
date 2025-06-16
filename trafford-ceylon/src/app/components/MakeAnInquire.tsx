'use client';
import Image from 'next/image';
import { useState } from "react"
import { useToastHelpers } from "../hooks/use-toast-helpers"

const inquiries = [
  {
    image: '/inquire1.png',
    text: 'Ceylon Tea Has Been Known As The Finest Tea Around The World',
  },
  {
    image: '/inquire2.png',
    text: 'Explore Rich Tradition Of Ceylon Tea Culture',
    hasButton: true, // this one gets the button
  },
  {
    image: '/inquire3.png',
    text: 'Savor The Rich Taste And Aroma Of Our Premium Ceylon Teas.',
  },
];

export default function InquireSection() {
  const [isModalOpen, setIsModalOpen] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
      const { showSuccess, showError } = useToastHelpers()
    
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      setIsSubmitting(true)
  
      const formData = {
        name: (document.getElementById("name") as HTMLInputElement)?.value || "",
        company: (document.getElementById("company") as HTMLInputElement)?.value || "",
        email: (document.getElementById("email") as HTMLInputElement)?.value || "",
        phone: (document.getElementById("phone") as HTMLInputElement)?.value || "",
        inquiry: (document.getElementById("inquiry") as HTMLSelectElement)?.value || "",
        message: (document.getElementById("message") as HTMLTextAreaElement)?.value || "",
      }
  
      try {
        const res = await fetch("/api/send-inquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        })
  
        const result = await res.json()
        if (result.success) {
          showSuccess("Inquiry sent successfully!")
          setIsModalOpen(false)
          // Reset form
          ;(e.target as HTMLFormElement).reset()
        } else {
          showError("Failed to send inquiry. Please try again.")
        }
      } catch (err) {
        console.error("Submit error:", err)
        showError("An error occurred while sending your inquiry.")
      } finally {
        setIsSubmitting(false)
      }
    }
  
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 font-[Times]">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl lg:text-5xl  font-bold text-[#3A6802] mb-12">
          Make an Inquire
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8">
          {inquiries.map((item, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="w-full aspect-[4/3] relative rounded-md overflow-hidden mb-4">
                <Image
                  src={item.image}
                  alt="Inquire"
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-gray-800 text-lg sm:text-[19px] max-w-xs text-center md:pb-8">
                {item.text}
              </p>

              {/* Only show this button on medium+ screens, centered below middle card */}
              {item.hasButton && (
                <div className="mt-8 hidden md:block ">
                  
                    <button className="bg-[#3A6802] text-white text-lg px-6 py-3 rounded-full hover:bg-[#305904] hover:scale-110 transition"  onClick={() => setIsModalOpen(true)}>
                      Make An Inquiry
                    </button>
                 
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Button for mobile - shown after all cards */}
        <div className="mt-8  md:hidden">
          
            <button className="bg-[#3A6802] text-white text-md px-6 py-3 rounded-full hover:bg-[#305904] transition" onClick={() => setIsModalOpen(true)}>
              Make An Inquiry
            </button>
          
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.4)] flex items-center justify-center "
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative bg-white rounded-xl px-10 py-4 pt-8  shadow-lg max-w-[110vw] max-h-[110vh] overflow-hidden border-2 border-[#E2CB29]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:col-span-2 lg:col-span-1">
              <h3 className="text-xl font-semibold font-[Times] mb-8 text-[#2c5000] text-center">SEND YOUR INQUIRY</h3>
              <form className="space-y-8" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-[Times] mb-1 text-[#2c5000]">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      placeholder="John Tyler"
                      className="w-full px-3 py-2 rounded bg-white  border border-[#E2CB29]"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block font-[Times] text-sm mb-1 text-[#2c5000]">
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      placeholder="Company Name"
                      className="w-full px-3 py-2 rounded bg-white text-gray-800 border border-[#E2CB29]"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block font-[Times] text-sm mb-1 text-[#2c5000]">
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      placeholder="john@gmail.com"
                      required
                      className="w-full px-3 py-2 rounded bg-white text-gray-800 border border-[#E2CB29]"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block font-[Times] text-sm mb-1 text-[#2c5000]">
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      placeholder="+94 71 123 1234"
                      required
                      className="w-full px-3 py-2 rounded bg-white text-gray-800 border border-[#E2CB29]"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="inquiry" className="block font-[Times] text-sm mb-1 text-[#2c5000]">
                    Nature of Inquiry
                  </label>
                  <select
                    id="inquiry"
                    className="w-full px-3 py-2 rounded bg-white text-gray-800 border border-[#E2CB29]"
                  >
                    <option value="">Select nature of inquiry</option>
                    <option value="wholesale">Wholesale</option>
                    <option value="retail">Retail</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block font-[Times] text-sm mb-1 text-[#2c5000]">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Type your message here..."
                    className="w-full px-3 py-3 rounded bg-white text-gray-800 border border-[#E2CB29]"
                  ></textarea>
                </div>
                {/* Button aligned right-bottom */}
                <div className="flex justify-end mt-6 ">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`border-2 border-[#E2CB29] text-[#E2CB29] font-medium py-2 px-6 rounded-full transition duration-200 ${
                      isSubmitting ? "opacity-60 cursor-not-allowed" : "hover:scale-105"
                    }`}
                  >
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </button>
                </div>
              </form>
            </div>
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-2 right-2  rounded-full w-8 h-8 flex items-center justify-center text-[#2c5000] font-bold  "
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
