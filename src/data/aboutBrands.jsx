import React from 'react';
import { Shield, Camera, Lock, Wifi, Video, Smartphone, Building2, Server } from 'lucide-react';

export const brandPartnersData = [
  {
    id: 1,
    title: "Prama",
    subtitle: "CCTV & Surveillance",
    image: "/brands/prama.png",
    icon: <Camera size={20} />
  },
  {
    id: 2,
    title: "Trueview",
    subtitle: "Security Solutions",
    image: "/brands/Trueview.png",
    icon: <Shield size={20} />
  },
  {
    id: 3,
    title: "CP PLUS",
    subtitle: "Security Solutions",
    image: "/brands/cpplus.png",
    icon: <Camera size={20} />
  },
  {
    id: 4,
    title: "Hikvision",
    subtitle: "CCTV & Surveillance",
    image: "/brands/Hikvision.png",
    icon: <Video size={20} />
  },
  {
    id: 5,
    title: "Cisco",
    subtitle: "Networking & IT",
    image: "/brands/cisco.png",
    icon: <Wifi size={20} />
  },
  {
    id: 6,
    title: "TP-Link",
    subtitle: "Networking Solutions",
    image: "/brands/tplink.png",
    icon: <Wifi size={20} />
  },
  {
    id: 7,
    title: "D-Link",
    subtitle: "Networking Solutions",
    image: "/brands/d-link.png",
    icon: <Wifi size={20} />
  },
  {
    id: 8,
    title: "eSSL",
    subtitle: "Access Control & Biometrics",
    image: "/brands/essl.jpg",
    icon: <Lock size={20} />
  },
  {
    id: 9,
    title: "Matrix",
    subtitle: "Access Control & Telecom",
    image: "/brands/matrix.png",
    icon: <Lock size={20} />
  },
  {
    id: 10,
    title: "Panasonic",
    subtitle: "Video Intercom & CCTV",
    image: "/brands/panasonic.jpeg",
    icon: <Video size={20} />
  },
  {
    id: 11,
    title: "BenQ",
    subtitle: "Display & Projectors",
    image: "/brands/benq.png",
    icon: <Building2 size={20} />
  },
  {
    id: 12,
    title: "Tenda",
    subtitle: "Networking Devices",
    image: "/brands/tenda.png",
    icon: <Wifi size={20} />
  },
  {
    id: 13,
    title: "Epson",
    subtitle: "Infrastructure Systems",
    image: "/brands/epson.png",
    icon: <Server size={20} />
  },
  {
    id: 14,
    title: "Godrej",
    subtitle: "Smart Security & Locks",
    image: "/brands/godrej.webp",
    icon: <Shield size={20} />
  },
  {
    id: 15,
    title: "Hawkvision",
    subtitle: "Thermal & CCTV",
    image: "/brands/hawkvision.jpeg",
    icon: <Camera size={20} />
  },
  {
    id: 16,
    title: "Molex",
    subtitle: "Structured Cabling",
    image: "/brands/molex.png",
    icon: <Server size={20} />
  },
  {
    id: 17,
    title: "NEC",
    subtitle: "Unified Communications",
    image: "/brands/nec.png",
    icon: <Smartphone size={20} />
  },
  {
    id: 18,
    title: "Realtime",
    subtitle: "Biometrics",
    image: "/brands/realtime.png",
    icon: <Lock size={20} />
  },
  {
    id: 19,
    title: "Secureye",
    subtitle: "Security Solutions",
    image: "/brands/secureye.jpeg",
    icon: <Shield size={20} />
  },
  {
    id: 20,
    title: "Tricom",
    subtitle: "Networking & Telecom",
    image: "/brands/tricom.png",
    icon: <Wifi size={20} />
  },
  {
    id: 21,
    title: "Dynamic",
    subtitle: "CCTV Systems",
    image: "/brands/dynamic.png",
    icon: <Video size={20} />
  }
];

export const brandGridImages = brandPartnersData.map(b => b.image);
