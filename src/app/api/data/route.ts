import { CourseType } from '@/app/types/course'
import { FooterLinkType } from '@/app/types/footerlink'
import { MentorType } from '@/app/types/mentor'
import { HeaderType } from '@/app/types/menu'
import { TestimonialType } from '@/app/types/testimonial'
import { PlansType } from '@/app/types/plans'
import { workdata } from '@/app/types/workdata'
import { featureddata } from '@/app/types/featureddata'
import { NextResponse } from 'next/server'

const HeaderData: HeaderType[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/#courses  ' },
  { label: 'Plans', href: '/#pricing-section' },
  { label: 'Featured Works', href: '/#featured-works' },
  /* { label: 'FAQ', href: '/#FAQ' }, */
  { label: 'Contact Us', href: '/#contact' },
 
]

const TechGaintsData: { imgSrc: string }[] = [
  {
    imgSrc: '/images/companies/airbnb.svg',
  },
  {
    imgSrc: '/images/companies/fedex.svg',
  },
  {
    imgSrc: '/images/companies/google.svg',
  },
  {
    imgSrc: '/images/companies/hubspot.svg',
  },
  {
    imgSrc: '/images/companies/microsoft.svg',
  },
  {
    imgSrc: '/images/companies/walmart.svg',
  },
  {
    imgSrc: '/images/companies/airbnb.svg',
  },
  {
    imgSrc: '/images/companies/fedex.svg',
  },
]

const CourseData: CourseType[] = [
  {
    heading: 'Thunderbird',
    subtitle: 'Open-source, secure, and customizable email client for teams.',
    name: 'Mozilla',
    imgSrc: '/images/services/srv1.jpg',
    students: 0,
    classes: 0,
    price: 0,
    rating: 4.6,
    tag: 'Featured',
    detail1: '📧 Unified inbox & encryption',
    detail2: '🔄 Cross-platform sync',
    ctaText: 'Free',
  },
  {
    heading: 'Frappe Framework',
    subtitle: 'Build and deploy apps rapidly using a powerful low-code platform.',
    name: 'Frappe Technologies',
    imgSrc: '/images/services/srv2.jpg',
    students: 0,
    classes: 0,
    price: 0,
    rating: 4.7,
    tag: 'Best for Devs',
    detail1: '🛠 App Builder',
    detail2: '🔌 API & Custom Modules & Private Servers',
    ctaText: 'Free',
  },
  {
    heading: 'Anytype',
    subtitle: 'All-in-one tool to manage knowledge, tasks, notes, and ideas privately.',
    name: 'Anytype.io',
    imgSrc: '/images/services/srv3.jpg',
    students: 0,
    classes: 0,
    price: 0,
    rating: 5.0,
    tag: 'Private & Secure',
    detail1: '🧠 Offline-first architecture',
    detail2: '🔐 End-to-end encryption',
    ctaText: 'Free',
  },
  {
    heading: 'Coming Soon',
    subtitle: 'All-in-one tool to manage knowledge, tasks, notes, and ideas privately.',
    name: 'Workspace Hub',
    imgSrc: '/images/services/srv5.jpg',
    students: 0,
    classes: 0,
    price: 0,
    rating: 0,
    tag: 'Coming Soon',
    detail1: '🚀 Revolutionary Features',
    detail2: '📈 Enhanced Productivity',
    ctaText: 'Notify Me',
  },
]

const PlansData: PlansType[] = [
  {
    heading: 'Startup',
    price: {
      monthly: 19,
      yearly: 190,
    },
    user: 'per user',
    features: {
      profiles: '5 Social Profiles',
      posts: '5 Scheduled Posts Per Profile',
      templates: '400+ Templated',
      view: 'Calendar View',
      support: '24/7 Support',
    },
  },
  {
    heading: 'Business',
    price: {
      monthly: 29,
      yearly: 290,
    },
    user: 'per user',
    features: {
      profiles: '10 Social Profiles',
      posts: '5 Scheduled Posts Per Profile',
      templates: '600+ Templated',
      view: 'Calendar View',
      support: '24/7 VIP Support',
    },
  },
  {
    heading: 'Agency',
    price: {
      monthly: 59,
      yearly: 590,
    },
    user: 'per user',
    features: {
      profiles: '100 Social Profiles',
      posts: '100 Scheduled Posts Per Profile',
      templates: '800+ Templated',
      view: 'Calendar View',
      support: '24/7 VIP Support',
    },
  },
]

const WorkData: workdata[] = [
  {
    profession: 'Co-founder',
    name: 'John Doe',
    imgSrc: '/images/wework/avatar.svg',
  },
  {
    profession: 'Co-founder',
    name: 'John Doe',
    imgSrc: '/images/wework/avatar3.svg',
  },
  {
    profession: 'Co-founder',
    name: 'John Doe',
    imgSrc: '/images/wework/avatar4.svg',
  },
  {
    profession: 'Co-founder',
    name: 'John Doe',
    imgSrc: '/images/wework/avatar.svg',
  },
  {
    profession: 'Co-founder',
    name: 'John Doe',
    imgSrc: '/images/wework/avatar3.svg',
  },
  {
    profession: 'Co-founder',
    name: 'John Doe',
    imgSrc: '/images/wework/avatar4.svg',
  },
]

const FeaturedData: featureddata[] = [
  {
    heading: 'Brand design for a computer brand.',
    imgSrc: '/images/featured/feat1.jpg',
  },
  {
    heading: 'Mobile app 3d wallpaper.',
    imgSrc: '/images/featured/feat2.jpg',
  },
  {
    heading: 'Brand design for a computer brand.',
    imgSrc: '/images/featured/feat1.jpg',
  },
  {
    heading: 'Mobile app 3d wallpaper.',
    imgSrc: '/images/featured/feat2.jpg',
  },
]

const MentorData: MentorType[] = [
  {
    profession: 'Senior UX Designer',
    name: 'Shoo Thar Mien',
    imgSrc: '/images/mentor/user1.webp',
  },
  {
    profession: 'Product Design Lead',
    name: 'Lina Carter',
    imgSrc: '/images/mentor/user2.webp',
  },
  {
    profession: 'UI/UX Strategy Consultant',
    name: 'Ethan Nakamura',
    imgSrc: '/images/mentor/user3.webp',
  },
]

const TestimonialData: TestimonialType[] = [
  {
    name: 'Michelle Bennett',
    profession: 'CEO, Parkview International Ltd',
    comment:
      'The courses transformed my career! The practical approach and expert mentorship made all the difference.',
    imgSrc: '/images/testimonial/user1.webp',
    rating: 5,
  },
  {
    name: 'Leslie Alexander',
    profession: 'Founder, TechWave Solutions',
    comment:
      'Engaging content and flexible learning schedules helped me upskill without disrupting my work.',
    imgSrc: '/images/testimonial/user2.webp',
    rating: 5,
  },
  {
    name: 'Cody Fisher',
    profession: 'Product Manager, InnovateX',
    comment:
      'Highly recommend! The hands-on projects and supportive community boosted my confidence and skills.',
    imgSrc: '/images/testimonial/user3.webp',
    rating: 5,
  },
]

const FooterLinkData: FooterLinkType[] = [
  {
    section: 'Sitemap',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Services', href: '/#courses' },
      { label: 'Plans', href: '/#pricing-section' },
      { label: 'Featured Works', href: '/#featured-works' },
      { label: 'FAQ', href: '/#FAQ' },
      { label: 'Contact Us', href: '/#contact' },
    ],
  },
  {
    section: 'Company',
    links: [
      { label: 'Our Team', href: '/' },
      { label: 'career', href: '/' },
      { label: 'Services', href: '/' },
      { label: 'Affiliates', href: '/' },
    ],
  },
]

export const GET = () => {
  return NextResponse.json({
    HeaderData,
    TechGaintsData,
    CourseData,
    PlansData,
    WorkData,
    FeaturedData,
    MentorData,
    TestimonialData,
    FooterLinkData,
  })
}
