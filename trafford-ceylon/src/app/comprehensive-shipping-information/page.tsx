import React from "react";

const ShippingPage = () => {
  return (
    <div className=" mx-auto px-8 md:px-16 lg:px-24 py-12 text-justify font-serif">
   
      <h2 className="text-2xl md:text-4xl lg:text-4xl font-bold text-[#3A6802] mb-8 text-center">
        ORDER CONFIRMATION AND PAYMENTS
      </h2>


      <ol className="list-decimal pl-5 space-y-4 text-md leading-relaxed text-gray-800">
        <li>
          To confirm an order, it is imperative to accept the provided quotation. This acceptance marks
          the initial agreement between the customer and the supplier, setting the framework for the
          forthcoming transaction.
        </li>
        <li>
          Following the acceptance, an initial payment of 50% of the total order value is required.
          This partial payment is crucial as it signifies the customer’s commitment and enables the
          supplier to begin processing and preparing the order. Delays in making this payment can
          result in setbacks in the order preparation process, potentially affecting the delivery schedule.
        </li>
        <li>
          Once the initial payment is received, you will receive an order confirmation via email.
          This confirmation will include details of your order, payment receipt, and an estimated
          timeline for the order fulfillment. It is advisable to review this confirmation for accuracy
          and immediately report any discrepancies to our customer service team.
        </li>
        <li>
          The remaining 50% of the total order value is due when the products are fully prepared and
          ready for shipping. At this stage, the customer will be notified, and the final payment should
          be made without delay to avoid any interruptions in the delivery process. Prompt payment ensures
          that the shipping and delivery phases proceed without any hindrances, facilitating a seamless
          transition from order preparation to product receipt.
        </li>
      </ol>

      <p className="mt-6 text-md text-gray-800">
        We offer multiple payment methods for your convenience, including credit card payments,
        bank transfers, and online payment platforms. Detailed instructions for each method will
        be provided in the payment notification emails.
      </p>

    <p className="mt-4 text-md text-gray-800">
      In summary, the order confirmation and payment process is designed to be straightforward and
      transparent. By adhering to the payment schedule and promptly addressing any issues, you can
      ensure a seamless order experience from start to finish. Should you have any questions or
      require assistance at any stage, our dedicated customer service team is always ready to help.
    </p>

    <hr className="my-10 border-t-2 border-[#3A6802] custom-dashed" />

      <h2 className="text-2xl md:text-4xl lg:text-3xl font-bold text-[#3A6802] mb-8 text-center">
        SHIPPING INFORMATION
      </h2>

      <h3 className="text-lg font-semibold mb-2 text-[#3A6802]">SHIPPING TIMELINE</h3>
      <p className="text-md text-gray-800 mb-4">
        FOB (Free On Board): When opting for FOB shipping, the estimated readiness for shipping is
        approximately 6 - 8 weeks from the date of quotation acceptance and receipt of the initial 50%
        payment. This timeline accommodates the necessary preparations and ensures that your goods are
        ready for shipment from the designated port.
      </p>

      <h3 className="text-lg font-semibold mb-2 text-[#3A6802]">SHIPPING METHOD</h3>
      
      <p className="text-md text-gray-800 mb-4">
        FOB (Free On Board): Under the FOB shipping method, we manage all logistics up to the port
        of loading. Once the goods reach the port, all subsequent shipping costs, risks, and responsibilities
        are transferred to you, the buyer, before the goods are loaded onto the vessel. This method requires
        you to handle the transport from the port of loading to the final destination.
      </p>

      <h3 className="text-lg text-[#3A6802] font-semibold mb-2">SHIPPING COORDINATION AND DOCUMENTATION</h3>
      <p className="text-md text-gray-800 mb-4">
        Once the products are ready for shipping, coordination becomes essential. We will confirm shipping
        details and provide the final invoice for the remaining 50% payment.
      </p>
      <ul className="list-disc pl-16 text-md text-gray-800">
        <li>
          For FOB shipping, its necessary shipping documentation such as the bill of lading, packing list,
          and commercial invoice will be provided to facilitate customs clearance.
        </li>
      </ul>

      <h3 className="text-lg text-[#3A6802] font-semibold mt-6 mb-2">TRACKING AND RECEIVING THE SHIPMENT</h3>
      <p className="text-md text-gray-800">
        To keep you informed, we provide a tracking number and relevant shipping information to monitor
        the progress of your shipment. It’s essential to have a designated individual available at the
        delivery location to receive and inspect the shipment upon arrival. This step is crucial to avoid
        delays or additional costs and to ensure that any issues can be addressed promptly.
      </p>
    </div>
  );
};

export default ShippingPage;
