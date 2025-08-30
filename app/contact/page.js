"use client"
import Link from 'next/link'


import React, { useState } from 'react'


export default function page() {
  const [name, setname] = useState('');
  const [email, setemail] = useState('');
  const [message, setmessage] = useState('');
  const [contact, contacted] = useState(false);
  const sendmessage = (e) => {
    e.preventDefault();
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      "name": name,
      "email": email,
      "message": message
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    fetch("/api/contact", requestOptions)
      .then((response) => response.text())
      .then((result) => {
        setname("")
        setemail("")
        setmessage("")
        contacted(true)

      })
      .catch((error) => console.error(error));

  }
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl w-full space-y-8">
        {/* Hero Section */}
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">Contact Us</h1>
          <p className="mt-4 text-lg text-gray-600">
            Have questions or feedback? Reach out to us, and we'll get back to you as soon as possible.
          </p>
        </div>

        {/* Contact Form */}
        <form  onSubmit={sendmessage}>
          <div className="bg-white shadow-lg rounded-lg p-6 sm:p-8 flex gap-3 flex-col" >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Your Name"
                required
                value={name}
                onChange={e => { setname(e.target.value) }}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Your Email"
                required
                value={email}
                onChange={e => { setemail(e.target.value) }}
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Your Message"
                required
                value={message}
                onChange={e => { setmessage(e.target.value) }}
              ></textarea>
            </div>
            <div>
              <button
                type="submit"
                className="w-full cursor-pointer bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-indigo-700 transition duration-300"
               
              >
                Send Message
              </button>
            </div>
            <div>
              {contact ? <code>
                Thanks for contacting us
                
              </code> : ''}
            </div>

          </div>
        </form>

        {/* Contact Information */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Other Ways to Reach Us</h2>
          <p className="text-gray-600 mb-2">Email: <a href="mailto:support@yourapp.com" className="text-indigo-600 hover:underline">support@yourapp.com</a></p>
          <p className="text-gray-600">Follow us on <a href="https://x.com/yourapp" className="text-indigo-600 hover:underline">X</a></p>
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
  )
}
