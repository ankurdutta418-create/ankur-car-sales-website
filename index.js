import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Facebook } from "lucide-react";

export default function PersonalCarSalesWebsite() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Ankur Dutta</h1>
        <p className="text-lg md:text-xl mb-6">Car Sales Advisor | BPN Cars Pvt. Ltd.</p>
        <p className="max-w-2xl mx-auto mb-6">
          Helping you find the perfect Tata car with best deals, easy finance & quick delivery.
        </p>
        <Button className="rounded-2xl px-6 py-3 text-lg bg-white text-blue-600 hover:bg-gray-200">
          Book a Test Drive
        </Button>
      </section>

      {/* About Section */}
      <section className="py-12 px-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6 text-center">About Me</h2>
        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6 text-center">
            <p>
              Hi, I'm Ankur Dutta, a dedicated Car Sales Advisor at BPN Cars.
              I assist customers in choosing the right Tata vehicle according
              to their needs and budget. My goal is to provide transparent
              guidance, best offers, and smooth delivery experience.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Services Section */}
      <section className="bg-gray-100 py-12 px-6">
        <h2 className="text-2xl font-semibold mb-8 text-center">My Services</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <Card className="rounded-2xl shadow-md">
            <CardContent className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-2">New Car Booking</h3>
              <p>Complete assistance for Tata car booking & delivery.</p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-md">
            <CardContent className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-2">Finance Assistance</h3>
              <p>Best loan offers with easy EMI options.</p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-md">
            <CardContent className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-2">Test Drive Support</h3>
              <p>Quick and hassle-free test drive arrangements.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-semibold mb-6">Contact Me</h2>
        <div className="space-y-4">
          <p className="flex items-center justify-center gap-2">
            <Phone size={18} /> +91-7002647218
          </p>
          <p className="flex items-center justify-center gap-2">
            <Mail size={18} /> ankur2001dutta@gmail.com
          </p>
          <p className="flex items-center justify-center gap-2">
            <MapPin size={18} /> BPN Cars Pvt. Ltd., Nagaon
          </p>
          <p className="flex items-center justify-center gap-2">
            <Facebook size={18} /> https://www.facebook.com/share/19fjhioaJs/
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center py-6 mt-10">
        <p>© {new Date().getFullYear()} Ankur Dutta | All Rights Reserved</p>
      </footer>
    </div>
  );
}
