import React from 'react';
import { Shield, Camera, Lock, Wifi, Flame, Server, Video, Smartphone, TrafficCone, Building2 } from 'lucide-react';

export const brandPartnersData = [
  {
    id: 1,
    title: "Prama",
    subtitle: "CCTV & Surveillance",
    description: "Brand Placeholder 01",
    image: "/placeholders/brand-placeholder.jpg",
    icon: <Camera size={20} />
  },
  {
    id: 2,
    title: "Trueview",
    subtitle: "Security Solutions",
    description: "Brand Placeholder 02",
    image: "/placeholders/brand-placeholder.jpg",
    icon: <Shield size={20} />
  },
  {
    id: 3,
    title: "Brand Placeholder 03",
    subtitle: "Access Control",
    description: "Brand Placeholder 03",
    image: "/placeholders/brand-placeholder.jpg",
    icon: <Lock size={20} />
  },
  {
    id: 4,
    title: "Brand Placeholder 04",
    subtitle: "Networking",
    description: "Brand Placeholder 04",
    image: "/placeholders/brand-placeholder.jpg",
    icon: <Wifi size={20} />
  },
  {
    id: 5,
    title: "Brand Placeholder 05",
    subtitle: "Fire Safety",
    description: "Brand Placeholder 05",
    image: "/placeholders/brand-placeholder.jpg",
    icon: <Flame size={20} />
  },
  {
    id: 6,
    title: "Brand Placeholder 06",
    subtitle: "Infrastructure",
    description: "Brand Placeholder 06",
    image: "/placeholders/brand-placeholder.jpg",
    icon: <Server size={20} />
  },
  {
    id: 7,
    title: "Brand Placeholder 07",
    subtitle: "Video Intercom",
    description: "Brand Placeholder 07",
    image: "/placeholders/brand-placeholder.jpg",
    icon: <Video size={20} />
  },
  {
    id: 8,
    title: "Brand Placeholder 08",
    subtitle: "Smart Security",
    description: "Brand Placeholder 08",
    image: "/placeholders/brand-placeholder.jpg",
    icon: <Smartphone size={20} />
  },
  {
    id: 9,
    title: "Brand Placeholder 09",
    subtitle: "Traffic Management",
    description: "Brand Placeholder 09",
    image: "/placeholders/brand-placeholder.jpg",
    icon: <TrafficCone size={20} />
  },
  {
    id: 10,
    title: "Brand Placeholder 10",
    subtitle: "Enterprise Solutions",
    description: "Brand Placeholder 10",
    image: "/placeholders/brand-placeholder.jpg",
    icon: <Building2 size={20} />
  }
];

// Provide an array of pure image paths for the grid background tiles
export const brandGridImages = Array(20).fill("/placeholders/brand-placeholder.jpg");
