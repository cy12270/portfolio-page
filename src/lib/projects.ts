import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export type Project = {
  id: number;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: ImagePlaceholder;
  screenshots: ImagePlaceholder[];
  githubUrl?: string;
  liveUrl?: string;
};

const findImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    throw new Error(`Image with id ${id} not found`);
  }
  return image;
};

export const projects: Project[] = [
  {
    id: 1,
    slug: 'quantum-analytics',
    title: 'Quantum Analytics',
    description: 'A cutting-edge data visualization platform for enterprise users.',
    longDescription:
      'Quantum Analytics is a comprehensive data visualization tool designed for enterprise-level clients. It provides real-time data processing and interactive dashboards to help businesses make informed decisions. Built with React, D3.js, and a Node.js backend, it offers a scalable and performant solution for complex data analysis.',
    image: findImage('project-1-card'),
    screenshots: [
      findImage('project-1-ss-1'),
      findImage('project-1-ss-2'),
      findImage('project-1-ss-3'),
    ],
    githubUrl: 'https://github.com',
    liveUrl: '#',
  },
  {
    id: 2,
    slug: 'nova-ecommerce',
    title: 'Nova E-Commerce',
    description: 'A modern, responsive e-commerce site with a focus on user experience.',
    longDescription:
      'Nova E-Commerce is a full-featured online shopping platform designed for small to medium-sized businesses. It features a clean, modern design, a seamless checkout process, and a powerful admin panel for managing products and orders. The stack includes Next.js for the frontend, Stripe for payments, and a GraphQL API.',
    image: findImage('project-2-card'),
    screenshots: [
      findImage('project-2-ss-1'),
      findImage('project-2-ss-2'),
      findImage('project-2-ss-3'),
    ],
    githubUrl: 'https://github.com',
    liveUrl: '#',
  },
  {
    id: 3,
    slug: 'connect-sphere',
    title: 'ConnectSphere',
    description: 'A social networking application for creative professionals.',
    longDescription:
      'ConnectSphere is a social media platform tailored for artists, designers, and developers to showcase their work and connect with peers. Key features include portfolio hosting, project collaboration tools, and a real-time messaging system. It was developed using Vue.js, Firebase for backend services, and a mobile-first design approach.',
    image: findImage('project-3-card'),
    screenshots: [
      findImage('project-3-ss-1'),
      findImage('project-3-ss-2'),
      findImage('project-3-ss-3'),
    ],
    githubUrl: 'https://github.com',
    liveUrl: '#',
  },
];
