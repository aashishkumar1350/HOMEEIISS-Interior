import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const SiteMapPage = () => (
  <div className="min-h-screen pt-20 container mx-auto px-4">
    <Helmet>
      <title>HTML Sitemap | HOMEEIISS</title>
      <meta name="robots" content="noindex,follow" />
    </Helmet>
    <h1 className="text-3xl font-bold mb-6">Sitemap</h1>
    <ul className="list-disc pl-6 space-y-2">
      {[ '/', '/interior-designer-in-noida  ,best interior designer in noida best interior , top interior designer in noida top interior designer in noida home interiors ,home renovation ,home interiors ,home design ,home decoration ,home improvement ,home renovation ,home design ,home decoration ,home improvement ', '/about', '/team', '/contact', '/portfolio', '/blog' ].map((p) => (
        <li key={p}>
          <Link className="text-blue-700 hover:underline" to={p}>{p}</Link>
        </li>
      ))}
    </ul>
  </div>
);

export default SiteMapPage;


