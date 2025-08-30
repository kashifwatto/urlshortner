import Link from 'next/link'
import React from 'react'


export default function page() {
  return (
    <>
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl w-full space-y-8">
        {/* Hero Section */}
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">About Us</h1>
          <p className="mt-4 text-lg text-gray-600">
            Learn more about our mission to simplify the web with short, shareable URLs.
          </p>
        </div>

        {/* Content Section */}
        <div className="bg-white shadow-lg rounded-lg p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-gray-600 mb-6">
            Our URL shortener was created to make sharing links easier, faster, and more reliable. Whether you're
            sharing content on social media, emails, or marketing campaigns, we provide a simple tool to create
            concise and trackable URLs.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Why Choose Us?</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Fast and reliable URL shortening.</li>
            <li>Customizable short links for branding.</li>
            <li>Analytics to track link performance.</li>
            <li>User-friendly interface with no clutter.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-6 mb-4">Our Story</h2>
          <p className="text-gray-600">
            Founded in 2025, we started with a simple goal: to make the internet more accessible by reducing the
            complexity of long URLs. Today, we serve thousands of users who trust us to simplify their online
            experience.
          </p>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Link
            href="/"
            className="inline-block bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-indigo-700 transition duration-300"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
    </>
  )
}
