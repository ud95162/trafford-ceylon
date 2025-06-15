import React from "react";

const ReturnPolicySection = () => {
  return (
    <div className="w-11/12 md:w-4/5 mx-auto py-18 pr-5  leading-relaxed text-justify">
      <h3 className="text-2xl font-semibold text-[#3A6802] mb-3">Return and Exchange Policy</h3>
      <p className="mb-8 pl-8">
        We vouch for all Trafford Tea products. Due to the fact that tea is consumable and also, adhering to the Health Code Regulations, we are unable to accept returns and exchanges.
      </p>

      <h4 className="text-2xl font-semibold mb-2 text-[#3A6802]">Damaged or Wrong Item Sent</h4>
      <p className="mb-8 pl-8">
        In the event, your order was damaged in transit or you have received the wrong order, please email us at{" "}
        <a href="mailto:info@traffordceylon.com" className="text-blue-600 underline">
          info@traffordceylon.com
        </a>{" "}
        or send a message on live chat within 30 days of purchase for us to make it right.
      </p>

      <h4 className="text-2xl font-semibold mb-2 text-[#3A6802]">Need help?</h4>
      <p className="pl-8">
        Contact us at{" "}
        <a href="mailto:info@traffordceylon.com" className="text-blue-600 underline">
          info@traffordceylon.com
        </a>{" "}
        for questions related to refunds.
      </p>
    </div>
  );
};

export default ReturnPolicySection;
