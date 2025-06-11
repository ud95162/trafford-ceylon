import React from 'react'
import HeroSection from './components/Hero'
import TeaWholesaleComponent from './components/WholeSale'
import OfferSection from './components/WhatWeOffer'
import WhyChooseUs from './components/WhyChooseUs'
import InquireSection from './components/MakeAnInquire'

const page = () => {
  return (
    <>
    <HeroSection />
    <TeaWholesaleComponent />
    <OfferSection />
    <WhyChooseUs />
    <InquireSection />
    </>
  )
}

export default page