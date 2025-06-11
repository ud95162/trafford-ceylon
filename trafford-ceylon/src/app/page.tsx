import React from 'react'
import HeroSection from './components/Hero'
import TeaWholesaleComponent from './components/WholeSale'
import OfferSection from './components/WhatWeOffer'
import WhyChooseUs from './components/WhyChooseUs'
import InquireSection from './components/MakeAnInquire'
import CeylonBlackTeaSection from './components/HealthBenefit'

const page = () => {
  return (
    <>
    <HeroSection />
    <TeaWholesaleComponent />
    <OfferSection />
    <WhyChooseUs />
    <InquireSection />
    <CeylonBlackTeaSection />
    </>
  )
}

export default page