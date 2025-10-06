"use client"
import { useState, useEffect } from "react"
import HeaderSection from "@/components/landing/HeaderSection"
import HeroSection from "@/components/landing/HeroSection"
import StatsSection from "@/components/landing/StatsSection"
import BatchesSection from "@/components/landing/BatchesSection"
import JoinFormSection from "@/components/landing/JoinFormSection"
import FooterSection from "@/components/landing/FooterSection"
import TestimonialsSection from "@/components/landing/TestimonialsSection"
import TrainerSection from "@/components/landing/TrainerSection"
import ImageCarousel from "@/components/landing/ImageCarousel"
import Benefits from "@/components/landing/Benefits"
import Features from "@/components/landing/Features"
import JoinNow from "@/components/landing/JoinNow"

export default function FitnessLanding() {
  

  return (
     
    
    
    <div className="min-h-screen bg-white">
      <div
        className="relative parallax-bg"
        style={{
          background:
            "linear-gradient(180deg, #C3F7EF 0%, #CBFAF1 11.63%, #D7FAF4 23.25%, #DCFBF5 31.56%, #E1FBF7 39.87%, #E6FCF8 55.48%, #EBFCFA 71.08%, #F0FDFB 85.54%, #F5FEFC 92.77%, #FFFFFF 100%)",
          transform: `translateY(${scrollY * 0.1}px)`,
        }}
      >
        <HeaderSection />
        <HeroSection />
        <JoinNow />
        
        
      </div>
      
      

      <div className="bg-white">
        <div className="mt-16 stagger-animation">
           
          <StatsSection />
        </div>
        <div className="stagger-animation">
          <BatchesSection />
        </div>
        <div className="stagger-animation">
          <JoinFormSection />
        </div>
        <div className="stagger-animation">
          <TrainerSection />
        </div>
        <div className="stagger-animation">
          <ImageCarousel />
        </div>
        <div className="stagger-animation">
          <Benefits />
        </div>
        <div className="stagger-animation">
          <TestimonialsSection />
        </div>
        <div className="stagger-animation">
          <Features />
        </div>
        <FooterSection />
      </div>
    </div>
    
  )
}
