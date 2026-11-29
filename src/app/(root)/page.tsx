"use client";

import Banner from "@/components/shared/Banner";
import FeaturedServices from "@/components/home/FeaturedServices";
import ServiceCategories from "@/components/home/ServiceCategories";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import HowItWorks from "@/components/home/HowItWorks";
import MotionProvider from "@/components/home/MotionProvider";

export default function Home() {
  return (
    <MotionProvider>
      <Banner />
      <FeaturedServices />
      <ServiceCategories />
      <WhyChooseUs />
      <HowItWorks />
    </MotionProvider>
  );
}
