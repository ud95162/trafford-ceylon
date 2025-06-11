import React from 'react'
import HeroSection from './components/Hero'
import TeaWholesaleComponent from './components/WholeSale'
import OfferSection from './components/WhatWeOffer'
import WhyChooseUs from './components/WhyChooseUs'

const page = () => {
  return (
    <>
    <HeroSection />
    <TeaWholesaleComponent />
    <OfferSection />
    <WhyChooseUs />
    </>
  )
}

export default page