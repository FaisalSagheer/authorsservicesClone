"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  return (
    <section className="w-full bg-[#000814] text-white py-12 px-6 flex flex-col items-center">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
        Let's Create Something Amazing
      </h2>

      {/* Description */}
      <p className="text-lg text-blue-100 mb-12 text-center max-w-2xl">
        Ready to bring your project to life? Get in touch and let's discuss how
        my voice can elevate your brand.
      </p>

      {/* Contact Form */}
      <form
        action="#"
        className="bg-[#001d3d] w-full max-w-7xl rounded-2xl p-10 shadow-lg"
      >
        {/* First & Last Name */}
        <div className="flex flex-col md:flex-row gap-6 mb-6">
          <div className="flex-1 text-gray-200">
            <label className="block text-sm font-medium mb-2">First Name</label>
            <Input
              type="text"
              placeholder="John"
              className="bg-[#0d1b2a] text-xl text-white placeholder:text-gray-300 focus-visible:ring-yellow-400 h-12 h-12"
            />
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium mb-2">Last Name</label>
            <Input
              type="text"
              placeholder="Doe"
              className="bg-[#0d1b2a] text-white placeholder:text-gray-300 focus-visible:ring-yellow-400 h-12"
            />
          </div>
        </div>

        {/* Email */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Email</label>
          <Input
            type="email"
            placeholder="you@example.com"
            className="bg-[#0d1b2a] text-white  placeholder:text-gray-300 focus-visible:ring-yellow-400 h-12"
          />
        </div>

        {/* Message */}
        <div className="mb-8">
          <label className="block text-sm font-medium mb-2">Message</label>
          <Textarea
            rows={5}
            placeholder="Your message..."
            className="bg-[#0d1b2a] text-white placeholder:text-gray-300 focus-visible:ring-yellow-400 resize-none"
          />
        </div>

        {/* Send Button */}
        <Button
          type="submit"
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold text-lg py-6 rounded-xl transition"
        >
          Send a Message
        </Button>
      </form>
    </section>
  );
}
