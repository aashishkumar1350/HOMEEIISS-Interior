import React from 'react';
import { Helmet } from 'react-helmet-async';

const Privacy = () => (
  <div className="min-h-screen pt-20 container mx-auto px-4 max-w-3xl">
    <Helmet>
      <title>Privacy Policy | HOMEEIISS</title>
      <meta name="robots" content="index,follow" />
    </Helmet>
    <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
    <p className="text-muted-foreground mb-6">Last updated: September 12, 2025</p>

    <p className="mb-4">
      This Privacy Policy describes how <strong>HOMEEIISS</strong> ("we", "us", or "our") collects,
      uses, discloses, and safeguards your information when you visit our website or use our
      services. By using our site, you agree to the collection and use of information in
      accordance with this policy.
    </p>

    <h2 className="text-2xl font-semibold mt-8 mb-3">Information We Collect</h2>
    <ul className="list-disc pl-6 space-y-2">
      <li>
        <strong>Personal Information</strong>: name, email address, phone number, and other details you
        submit via forms (e.g., contact, quotation/estimation forms).
      </li>
      <li>
        <strong>Usage Data</strong>: pages visited, time spent, referring pages, and other analytics
        information collected via cookies or similar technologies.
      </li>
      <li>
        <strong>Device Data</strong>: IP address, browser type, and operating system.
      </li>
    </ul>

    <h2 className="text-2xl font-semibold mt-8 mb-3">How We Use Your Information</h2>
    <ul className="list-disc pl-6 space-y-2">
      <li>To provide, maintain, and improve our services and website experience</li>
      <li>To respond to your inquiries and provide customer support</li>
      <li>To send updates, marketing, and promotional communications (you can opt out anytime)</li>
      <li>To analyze usage and enhance site performance and security</li>
    </ul>

    <h2 className="text-2xl font-semibold mt-8 mb-3">Cookies and Tracking</h2>
    <p className="mb-4">
      We use cookies and similar tracking technologies to monitor activity on our website and hold
      certain information. You can instruct your browser to refuse cookies, but some parts of the
      site may not function properly without them.
    </p>

    <h2 className="text-2xl font-semibold mt-8 mb-3">Data Sharing</h2>
    <p className="mb-4">
      We may share information with trusted service providers who assist in operating our website
      and conducting our business, provided they agree to keep your information confidential. We do
      not sell your personal information.
    </p>

    <h2 className="text-2xl font-semibold mt-8 mb-3">Data Security</h2>
    <p className="mb-4">
      We implement reasonable security measures to protect your personal information. However, no
      method of transmission over the internet or electronic storage is 100% secure.
    </p>

    <h2 className="text-2xl font-semibold mt-8 mb-3">Your Rights</h2>
    <ul className="list-disc pl-6 space-y-2">
      <li>Access, update, or delete the personal information we hold about you</li>
      <li>Opt out of marketing communications</li>
      <li>Withdraw consent where processing is based on consent</li>
    </ul>

    <h2 className="text-2xl font-semibold mt-8 mb-3">Third-Party Links</h2>
    <p className="mb-4">
      Our website may contain links to third-party sites. We are not responsible for the content or
      privacy practices of those sites.
    </p>

    <h2 className="text-2xl font-semibold mt-8 mb-3">Changes to This Policy</h2>
    <p className="mb-4">
      We may update our Privacy Policy from time to time. Changes will be posted on this page with
      the updated date.
    </p>

    <h2 className="text-2xl font-semibold mt-8 mb-3">Contact Us</h2>
    <p className="mb-12">
      If you have questions about this Privacy Policy, contact us at
      <a className="text-blue-600 hover:underline ml-1" href="mailto:support@ihomemaster.com">support@ihomemaster.com</a>.
    </p>
  </div>
);

export default Privacy;

