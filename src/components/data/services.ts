import type {
  LucideIcon,
} from "lucide-react"

import {
  Banknote,
  FlaskConical,
  GraduationCap,
  Handshake,
  Lightbulb,
  PackageCheck,
  Smartphone,
} from "lucide-react"

export interface ServiceItem {
  number: string
  title: string
  description: string
  icon: LucideIcon
}

export interface ServiceApproachItem {
  number: string
  title: string
  description: string
}

export const services: ServiceItem[] = [
  {
    number: "01",

    title:
      "Agro Inputs & Farm Supplies",

    description:
      "We provide certified seeds, quality fertilizers, and effective crop-protection products that help farmers increase productivity, improve soil health, and ensure better harvests.",

    icon:
      PackageCheck,
  },

  {
    number: "02",

    title:
      "Farmer Capacity Building",

    description:
      "We deliver hands-on training and practical workshops on modern farming practices, agribusiness, and digital tools tailored for farmers, youth, and women entrepreneurs.",

    icon:
      GraduationCap,
  },

  {
    number: "03",

    title:
      "Market Linkages & Produce Sales",

    description:
      "We provide market connections that help farmers reach reliable buyers, improve pricing opportunities, reduce losses, and strengthen agricultural value chains.",

    icon:
      Handshake,
  },

  {
    number: "04",

    title:
      "Agricultural Technology & Advisory Services",

    description:
      "We provide real-time advisory, weather insights, pest and disease monitoring, and digital extension services that improve agricultural decision-making and yields.",

    icon:
      Smartphone,
  },

  {
    number: "05",

    title:
      "Agri-FinTech Solutions",

    description:
      "We support farmers through affordable financing, digital credit scoring, crop insurance, and technology-enabled financial tools that strengthen agricultural investment and growth.",

    icon:
      Banknote,
  },

  {
    number: "06",

    title:
      "Soil Testing & Crop / Animal Health Services",

    description:
      "We provide real-time agricultural advisory, weather information, pest and disease monitoring, and digital extension support to improve production decisions.",

    icon:
      FlaskConical,
  },

  {
    number: "07",

    title:
      "Innovative Agribusiness Solutions",

    description:
      "We develop scalable solutions for agribusinesses including digital supply-chain management, aggregation systems, cold-chain coordination, farm-to-market optimization, and data-driven production planning.",

    icon:
      Lightbulb,
  },
]

export const serviceApproach: ServiceApproachItem[] = [
  {
    number: "01",

    title:
      "Understand the Need",

    description:
      "We begin by understanding farmer challenges, production conditions, agricultural needs, and opportunities.",
  },

  {
    number: "02",

    title:
      "Provide Practical Support",

    description:
      "We connect farmers with the most relevant inputs, training, advisory, technology, finance, and market services.",
  },

  {
    number: "03",

    title:
      "Strengthen Capacity",

    description:
      "We build agricultural knowledge and practical skills that support stronger production and business decisions.",
  },

  {
    number: "04",

    title:
      "Create Long-Term Impact",

    description:
      "Our goal is stronger productivity, resilient livelihoods, better market participation, and sustainable agricultural growth.",
  },
]