// Single source for site-wide facts and navigation.
// Text is taken from the current WordPress site (database backup of 2026-12-01).

export const site = {
  name: 'Compacct Cloud',
  tagline: 'The Cloud ERP & CRM',
  url: 'https://compacct.cloud',
  company: 'Iconwizard Technologies Pvt. Ltd.',
  phones: ['9830083322', '9007716803'],
  email: 'info@compacct.cloud',
  address: 'Dongfang (DEC) Building, 5th Floor, Plot# AH-5, Action Area 1A, New Town, West Bengal 700156',
  description:
    '“COMPACCT” is cloud based software developed for decreasing the humongous efforts required to manage multi-location businesses. COMPACCT is developed by Iconwizard Technologies, a reputed software development company in Kolkata.',
  social: [
    { name: 'Facebook', href: 'https://www.facebook.com/compacct/' },
    { name: 'X', href: 'https://x.com/compaccterp' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/compaccterp/' },
    { name: 'YouTube', href: 'https://www.youtube.com/channel/UCQQ5uCwiwe6S1Arb_NrJoxA' },
  ],
  demoUrl: '/book-a-demo/',
};

export type Product = {
  slug: string;
  name: string;
  short: string;
  text: string;
  modules: string[];
};

export const products: Product[] = [
  {
    slug: 'compacct-erp',
    name: 'Compacct ERP',
    short: 'ERP',
    text: 'We have developed a modern-age and technologically advanced ERP system that is entirely based on the cloud. It can be accessed through any of your preferred devices, from any of your preferred locations. This amazing software is ideal for all kinds of businesses looking for customizable software solutions and thinking about introducing a splash of technology in their operational environment.',
    modules: ['Customer Relationship Management', 'Financial Management', 'Material Management', 'Production Management', 'Sales & Distribution Management', 'Human Resource Management', 'After Sales Support Management', 'Assets Management'],
  },
  {
    slug: 'compacct-crm',
    name: 'Compacct CRM',
    short: 'CRM',
    text: 'The power of communication can never be denied in case of businesses that are customer driven. Therefore, the Customer Relationship Management system is one of the main forces of great business in the modern age. Our cloud based Compacct CRM software makes client communication easier, faster and more convenient. Compacct CRM is a significant part of the main ERP system as well.',
    modules: ['Pre-Sale Management', 'Appointment Management', 'Customer Registration', 'Sales Management', 'Package Management', 'Payment Management', 'Follow-Up Management', 'Discount Management', 'Coupon-Code Management', 'Post-Sale Management', 'Consents Form Management', 'Special Pricing Management'],
  },
  {
    slug: 'compacct-pos',
    name: 'Compacct POS',
    short: 'POS',
    text: 'Technology and ease comes together to give shape to this one of its kind software, known as the Compacct POS. This Point-Of-Sale software is different in approach than most traditional on-site software because it is based out of the cloud. It can change its shape, size and design according to the requirements of the organization. Also, you can use any device to access it.',
    modules: ['Billing & Order Management', 'Requisition Management', 'Inventory & Stock Management', 'Dispatch Management', 'Hand-Held Device for Billing', 'Mobile App for Area Managers', 'Franchise Management', 'Sales Monitoring & Management'],
  },
];

export type Industry = { slug: string; name: string; navName: string; text: string };
export type IndustryGroup = { title: string; bg: string; items: Industry[] };

export const industryGroups: IndustryGroup[] = [
  {
    title: 'Retail',
    bg: '#e6f0ff',
    items: [
      { slug: 'retail-industry', name: 'Retail Industry', navName: 'Retail Industry', text: 'Cloud based Compacct ERP solutions can become your ultimate guiding light in the matters of multi-location or multi-store ERP system access, stock valuation, sale and distribution management, and the likes.' },
      { slug: 'medicine-retail-and-wholesale', name: 'Medicine Retail & Wholesale', navName: 'Medicine Retail And Wholesale', text: 'Necessary regular activities like financial management, vendor management, chain supply management, and other similar tasks can be thoroughly maintained with the help of cloud ERP systems.' },
      { slug: 'bakery-retail', name: 'Bakery & Restaurant Chain', navName: 'Bakery Retail', text: 'Compacct ERP Software, being based out of the cloud, helps you to keep an eye over your multiple restaurants, food outlets or bakery chain business even when you are not physically present on the spot.' },
    ],
  },
  {
    title: 'Production & Logistics',
    bg: '#e1f4f8',
    items: [
      { slug: 'manufacturing-industry', name: 'Manufacturing Industry', navName: 'Manufacturing Industry', text: 'Manage and regulate every necessary task related to your manufacturing business, like inventory management, raw material management, production management, and so forth, through our advanced cloud ERP solutions.' },
      { slug: 'project-management', name: 'Project Management', navName: 'Project Management', text: 'COMPACCT is one of those hybrid project management software, based in Kolkata that function as a team collaboration platform as well as a task management system.' },
      { slug: 'warehousing-logistics', name: 'Warehousing & Logistics', navName: 'Warehousing & Logistics', text: 'Ensure a faster communication and make finance, accounting, sales and distribution related activities easier than they used to be with the help of highly modern cloud based ERP software known as Compacct ERP.' },
    ],
  },
  {
    title: 'Service & Education',
    bg: '#eef0ff',
    items: [
      { slug: 'support-and-service', name: 'Support & Service Sector', navName: 'Support & Service', text: 'Modernize your working environment with the latest features of our Compacct ERP system that can easily help you in information handling, tracking of data from any location, customer relationship management, etc.' },
      { slug: 'financial-service', name: 'Financial Service', navName: 'Financial Service', text: 'Prioritize your work and ensure proper maintenance of data driven procedure related to portfolio management as well as sales management for your financial service with the help of the cloud driven Compacct ERP software.' },
      { slug: 'education', name: 'Education Sector', navName: 'Education', text: 'Compacct software can take care of entire examination sessions, online counselling, online/offline exams, admission or examination form fill-up, issue of admission cards, and other similar education sector related activities.' },
    ],
  },
  {
    title: 'Clinic & Medical',
    bg: '#e4f6ee',
    items: [
      { slug: 'clinic-management', name: 'Clinic Management', navName: 'Clinic Management', text: 'Clinic management activities like appointment management, rescheduling, accounting, renewal management, following-up tracking, etc. have ultimately become simpler with cloud based Compacct ERP solutions.' },
      { slug: 'medical-equipment-industry', name: 'Medical Equipment Industry', navName: 'Medical Equipment Industry', text: 'Compacct ERP system can help the medical tools or equipment related small, medium and big businesses immensely with its important features like inventory management, equipment batch and serial number tracking, etc.' },
    ],
  },
];

export const mainNav = [
  { label: 'Home', href: '/' },
  { label: 'Solutions', href: '/compacct-erp/', menu: 'solutions' as const },
  { label: 'Industries', href: '/retail-industry/', menu: 'industries' as const },
  { label: 'Our Story', href: '/about-us/', menu: 'story' as const },
  { label: 'Blogs', href: '/blogs/' },
  { label: 'Career', href: '/career/' },
  { label: 'Contact Us', href: '/contact-us/' },
];

export const storyLinks = [
  { label: 'About Us', href: '/about-us/', desc: 'Who we are and what drives us', icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0' },
  { label: 'Our Partner', href: '/our-partner/', desc: 'Microsoft and technology partners', icon: 'M8 12h8M5 8a4 4 0 0 1 4-4h2M19 16a4 4 0 0 1-4 4h-2M5 8l-2 4 2 4M19 8l2 4-2 4' },
  { label: 'Our Methodology', href: '/methodology/', desc: 'How we plan, build and deliver', icon: 'M4 6h16M4 12h10M4 18h6' },
  { label: 'Tech We Use', href: '/tech-we-use/', desc: 'The cloud stack behind Compacct', icon: 'M8 8l-4 4 4 4M16 8l4 4-4 4M13 5l-2 14' },
  { label: 'Case Studies', href: '/case-studies/', desc: 'Real results from our clients', icon: 'M5 19V9M12 19V5M19 19v-7' },
];

export const reasons = [
  { title: 'Implementation of Latest Technology', text: 'We make sure that your business gets the best possible treatment and we use the latest technology to meet this end. Our all three software are highly advanced yet very easy to use.' },
  { title: 'Highly Skilled Team of Software Developers', text: 'We have a small yet dedicated team of highly skilled software developers who work hard day-in and day-out to cater to the needs and requirements of all our valuable clients.' },
  { title: 'Cost-Effective Software Solutions', text: 'We know that all businesses have a lot of other areas to invest in. Our Compacct ERP, CRM and POS software are highly cost-effective and never become a burden on your bank balance.' },
  { title: '24X7 Customer Service & Support', text: 'We are well-known among most of our clients for the proficient 24X7 customer support that we provide during and after the implementation of our software in their organizations.' },
  { title: 'Delivering Quality Services Since 2002', text: "Iconwizard Technologies, formerly known as 'Icon Wizard', has been successfully delivering high-quality software solutions and services to many names and brands since the year 2002." },
  { title: 'Trustworthy & Reliable', text: 'Our honesty and reliability have fetched us a host of loyal clients in a short span of time. We believe in fair business policies and building a strong relationship with our esteemed clients.' },
];

export const facts = [
  { v: '2002', l: 'Founded as Icon Wizard' },
  { v: '3', l: 'Cloud software systems' },
  { v: '11', l: 'Industry solutions' },
  { v: '24X7', l: 'Customer service & support' },
];

// To add a customer story: add one object here and put the client's logo at public/clients/<slug>.webp.
// `slug` must match the case-study page at /works/<slug>/. The home section grows automatically.
export type Story = {
  slug: string;
  name: string;
  since: string;
  quote: string;
  modules: string[];
  metrics: { v: string; l: string }[];
};

// Quotes are the clients' own words and are kept exactly as published.
export const stories: Story[] = [
  {
    slug: 'hearing-plus', name: 'Hearing Plus', since: 'Client, Since 2014',
    quote: "Iconwizard Technologies has been an excellent company to work with and their software 'COMPACT' has been extremely effective for our organization. COMPACT ERP has been implemented since 2014 and it has helped us immensely to automate our operations. Our work has become almost effortless. The people at Iconwizard Technologies are truly helpful and whenever we have any queries or issues, they are ready to answer it right away. Their services are highly appreciated.",
    modules: ['Clinic Management', 'Material Management', 'Accounting & Finance Management', 'After-Sales Support', 'Human Resource Management'],
    metrics: [{ v: '50', l: 'branches use Compacct ERP' }, { v: '600+', l: 'employees across branches' }, { v: '200,000+', l: 'customers handled' }],
  },
  {
    slug: 'diagraph-impex', name: 'Diagraph Impex', since: 'Client, Since 2017',
    quote: 'It goes without saying that our company is very happy with the COMPACT ERP software. It runs smoothly and helps us manage our tasks. Also, the people at Iconwizard Technologies are genuinely professional and they are always willing to answer all questions. They taught us in details how the software can be successfully implemented and how we can use it properly to gain most benefits out of it. Their responsiveness has impressed us greatly.',
    modules: ['Customer Relationship Management', 'Sales & Distribution Management', 'Material Management', 'Financial Management', 'After-Sales Support', 'Human Resource Management'],
    metrics: [{ v: '2017', l: 'Compacct ERP with integrated CRM implemented' }, { v: '1997', l: 'year the company was founded in Kolkata' }, { v: 'ISO 9001', l: 'certified organization' }],
  },
  {
    slug: 'mandke-hearing-services', name: 'Mandke Hearing Services', since: 'Client, Since 2019',
    quote: 'We will definitely give 5 stars to the efforts of the directors of Iconwizard Technologies as well as to the software that they have developed. The COMPACT ERP software is implemented in our head office in Pune as well as other branch offices to manage our operations. The COMPACT ERP software has never failed to meet our expectations till date. We are already recommending this software to our friends who handle multi-location businesses.',
    modules: ['Clinic & Patient Management', 'Material Management', 'Sales & Distribution Management', 'Financial Management', 'After-Sales Support'],
    metrics: [{ v: '2019', l: 'Compacct ERP implemented' }, { v: '50,000+', l: 'happy customers across India' }, { v: '25+', l: 'years in hearing care' }],
  },
];

export const partners = ['AWS Public Sector', 'Microsoft Azure', 'Route Mobile', 'Masters India', 'Razorpay', 'Matrix Telecom', 'Pine Labs'];

export const blogs = [
  { slug: 'what-is-small-business-erp-software-2', title: 'What is Small Business ERP Software?', date: '2025-09-20', label: 'September 20, 2025' },
  { slug: 'global-cloud-based-enterprise-resource-planning-erp', title: 'Global Cloud-based Enterprise Resource Planning (ERP)', date: '2025-09-19', label: 'September 19, 2025' },
  { slug: 'erp-software-in-kolkata', title: 'ERP software in Kolkata', date: '2025-09-19', label: 'September 19, 2025' },
  { slug: 'a-step-by-step-guide-for-selecting-the-right-erp-crm', title: 'A step by step guide for selecting the right ERP / CRM', date: '2025-09-19', label: 'September 19, 2025' },
];
