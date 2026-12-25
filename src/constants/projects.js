import { Users, ChartNoAxesCombined, Bot, ShoppingBag, LockKeyhole } from 'lucide-react'

// Only set github and demo after verifying the project-specific URL.
export const projects = [
  {
    id: 'connect', name: 'ConnectSphere', subtitle: 'Social Networking Platform', icon: Users,
    description: 'A full-stack social networking application that allows users to create profiles, share posts, interact through likes and comments, and communicate through real-time messaging. Includes secure authentication and database management.',
    stack: ['Java', 'Spring Boot', 'Spring Security', 'Hibernate', 'MySQL', 'Thymeleaf', 'WebSocket'],
    github: 'https://github.com/kammampatisaikumar30-dotcom/ConnectSphere', demo: null,
  },
  {
    id: 'billing', name: 'Subscriptly', subtitle: 'SaaS Subscription Management Platform', icon: ChartNoAxesCombined,
    description: 'A multi-tenant SaaS subscription management platform designed to simplify subscription billing, payment processing, invoice generation, and business analytics. Includes role-based access for Owners, Admins, and Members.',
    stack: ['Next.js', 'React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Prisma', 'Redis', 'Razorpay'],
    github: 'https://github.com/kammampatisaikumar30-dotcom/Subscriptly', demo: null,
  },
  {
    id: 'chat', name: 'IntelliBot', subtitle: 'AI-Powered Conversational Chatbot', icon: Bot,
    description: 'An AI-powered conversational chatbot developed using Python and NLP to understand user queries and generate intelligent responses through an interactive web interface.',
    stack: ['Python', 'NLP', 'Flask', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/kammampatisaikumar30-dotcom/IntelliBot', demo: null,
  },
  {
    id: 'store', name: 'E-Commerce Management System', icon: ShoppingBag,
    description: 'A backend-focused e-commerce management application that handles product management, customer operations, and essential e-commerce workflows through a structured web application.',
    stack: ['Python', 'Django', 'Django REST Framework', 'SQL', 'REST APIs'],
    github: 'https://github.com/kammampatisaikumar30-dotcom/BuyNest', demo: null,
  },
  {
    id: 'vault', name: 'StegoVault', subtitle: 'Digital Image Steganography System', icon: LockKeyhole,
    description: 'A secure digital image steganography application that enables users to hide and extract confidential information within images, incorporating encryption to improve data security.',
    stack: ['Core Java', 'JavaFX', 'MySQL', 'JDBC', 'Java Image I/O', 'AES-256-GCM'],
    github: 'https://github.com/kammampatisaikumar30-dotcom/StegoVault', demo: null,
  },
]
