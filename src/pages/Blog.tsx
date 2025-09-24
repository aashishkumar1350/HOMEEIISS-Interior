import React from 'react';
import { Helmet } from 'react-helmet-async';

const Blog = () => (
  <div className="min-h-screen pt-20 container mx-auto px-4">
    <Helmet>
      <title>Interior Design Blog | HOMEEIISS</title>
      <meta name="description" content="Tips and trends on interior design, modular kitchens, and home decor for Noida and NCR." />
    </Helmet>
    <h1 className="text-4xl font-bold mb-6">Blog</h1>
    <p className="text-muted-foreground">Articles coming soon.</p>
  </div>
);

export default Blog;


