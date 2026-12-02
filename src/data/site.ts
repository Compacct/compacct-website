// Single source for site-wide facts and navigation.
// Text is taken from the current WordPress site (database backup of 2026-12-01).

export const site = {
  name: 'Compacct Cloud',
  tagline: 'The Cloud ERP & CRM Solution',
  url: 'https://compacct.cloud',
  company: 'Iconwizard Technologies Pvt. Ltd.',
  phones: ['9830083322', '9007716803'],
  email: 'info@compacct.cloud',
  address: 'Dongfang (DEC) Building, 5th Floor, Plot# AH-5, Action Area 1A, New Town, West Bengal 700156',
  // Footer introduction and default meta description.
  description:
    'COMPACCT is an integrated Cloud ERP & CRM solution designed to simplify multi-location business operations. Developed by Iconwizard Technologies Pvt. Ltd., it helps organisations manage their business from one connected platform.',
  social: [
    { name: 'Facebook', href: 'https://www.facebook.com/compacct/' },
    { name: 'X', href: 'https://x.com/compaccterp' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/compaccterp/' },
    { name: 'YouTube', href: 'https://www.youtube.com/channel/UCQQ5uCwiwe6S1Arb_NrJoxA' },
  ],
  demoUrl: '/book-a-demo/',
  brochureUrl: '/downloads/Compacct-E-Brochure.pdf',
  // Shared closing call to action (used by <Cta />).
  cta: 'Ready to simplify your business with COMPACCT? Speak with our team to discover the right cloud ERP, CRM, POS or HRMS solution.',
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
    name: 'COMPACCT ERP',
    short: 'ERP',
    text: 'Connect finance, purchasing, inventory, production, sales and distribution through a configurable cloud ERP platform. Give authorised teams a unified view of business information across branches, warehouses and offices. COMPACCT ERP helps reduce manual work, strengthen operational control and support informed decisions as your business grows.',
    modules: ['Customer Relationship Management', 'Financial Management', 'Material Management', 'Production Management', 'Sales & Distribution Management', 'Human Resource Management', 'After Sales Support Management', 'Assets Management'],
  },
  {
    slug: 'compacct-crm',
    name: 'COMPACCT CRM',
    short: 'CRM',
    text: 'Build stronger customer relationships with an integrated cloud CRM solution. Capture enquiries, manage leads, schedule appointments, track follow-ups and monitor sales activities from one platform. Give your teams the information they need to communicate effectively, respond promptly and deliver consistent customer service across locations.',
    modules: ['Pre-Sale Management', 'Appointment Management', 'Customer Registration', 'Sales Management', 'Package Management', 'Payment Management', 'Follow-Up Management', 'Discount Management', 'Coupon-Code Management', 'Post-Sale Management', 'Consents Form Management', 'Special Pricing Management'],
  },
  {
    slug: 'compacct-pos',
    name: 'COMPACCT POS',
    short: 'POS',
    text: 'Simplify billing, stock control and sales monitoring across retail outlets, bakeries and restaurant chains. COMPACCT POS connects counter operations with centralised reporting, helping managers track transactions, coordinate inventory and maintain consistent processes. Configure the software around your business requirements and access information across authorised devices.',
    modules: ['Billing & Order Management', 'Requisition Management', 'Inventory & Stock Management', 'Dispatch Management', 'Hand-Held Device for Billing', 'Mobile App for Area Managers', 'Franchise Management', 'Sales Monitoring & Management'],
  },
  {
    slug: 'compacct-hrms',
    name: 'COMPACCT HRMS',
    short: 'HRMS',
    text: 'Manage employee information, recruitment, attendance, leave, payroll and performance through a connected cloud HR platform. COMPACCT HRMS brings HR teams, managers and employees together with structured workflows, approvals and reporting. Reduce administrative effort and maintain greater visibility across departments, locations and the employee lifecycle.',
    modules: ['Employee Management', 'Recruitment & Onboarding', 'Attendance & Leave', 'Payroll', 'Performance Management', 'Training', 'Employee Self-Service', 'HR Reporting'],
  },
];

export type Industry = { slug: string; name: string; navName: string; text: string };
export type IndustryGroup = { title: string; bg: string; items: Industry[] };

export const industryGroups: IndustryGroup[] = [
  {
    title: 'Retail',
    bg: '#e6f0ff',
    items: [
      { slug: 'retail-industry', name: 'Retail', navName: 'Retail', text: 'Connect stores, POS billing, inventory, purchasing and sales reporting with cloud ERP software designed for multi-location retail operations.' },
      { slug: 'medicine-retail-and-wholesale', name: 'Medicine Retail & Wholesale', navName: 'Medicine Retail & Wholesale', text: 'Manage medicine stock, batches, expiry dates, suppliers, billing and distribution through one connected cloud ERP platform for pharmacy businesses.' },
      { slug: 'bakery-retail', name: 'Bakery & Restaurant Chains', navName: 'Bakery & Restaurant Chains', text: 'Coordinate bakery production, outlet requisitions, dispatch, stock, POS billing and sales reporting across multiple food outlets.' },
    ],
  },
  {
    title: 'Production & Logistics',
    bg: '#e1f4f8',
    items: [
      { slug: 'manufacturing-industry', name: 'Manufacturing', navName: 'Manufacturing', text: 'Manage raw materials, procurement, production, job work, inventory and sales with cloud ERP software designed for manufacturing operations.' },
      { slug: 'project-management', name: 'Project Management', navName: 'Project Management', text: 'Plan tasks, monitor milestones, coordinate resources and track project costs across teams with connected project management software.' },
      { slug: 'warehousing-logistics', name: 'Warehousing & Logistics', navName: 'Warehousing & Logistics', text: 'Connect inventory, warehouse dispatch, freight, purchasing, finance and reporting to improve visibility across your supply chain.' },
    ],
  },
  {
    title: 'Service & Education',
    bg: '#eef0ff',
    items: [
      { slug: 'support-and-service', name: 'Support & Services', navName: 'Support & Services', text: 'Manage support tickets, customer records, appointments, service follow-ups and billing through an integrated cloud platform.' },
      { slug: 'financial-service', name: 'Financial Services', navName: 'Financial Services', text: 'Connect client records, sales activities, follow-ups, accounting and management reporting for distributed financial services teams.' },
      { slug: 'education', name: 'Education', navName: 'Education', text: 'Streamline online applications, admissions, examinations, counselling, payments and student records with cloud ERP for institutions.' },
    ],
  },
  {
    title: 'Clinic & Medical',
    bg: '#e4f6ee',
    items: [
      { slug: 'clinic-management', name: 'Clinic Management', navName: 'Clinic Management', text: 'Manage patient registration, appointments, follow-ups, packages, payments and clinic administration across branches.' },
      { slug: 'medical-equipment-industry', name: 'Medical Equipment', navName: 'Medical Equipment', text: 'Connect material management, production, serial and batch tracking, stock, distribution and warranty management for medical equipment businesses.' },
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
  { title: 'Modern Cloud Technology', text: 'Our cloud-based solutions bring advanced business tools into an accessible, connected platform. Configure modules to match your operations and give authorised teams access to the information they need.' },
  { title: 'Experienced Development Team', text: 'Our dedicated software professionals work closely with customers to understand their workflows, configure practical solutions and support successful implementation across different business sectors.' },
  { title: 'Cost-Effective Business Solutions', text: 'Choose modules that suit your organisation, minimise unnecessary infrastructure requirements and invest in scalable software designed around your operational needs and business priorities.' },
  { title: 'Customer Service & Support', text: 'Our team supports customers throughout implementation and ongoing use, helping users resolve issues, understand features and get greater value from their COMPACCT solution.' },
  { title: 'Delivering Solutions Since 2002', text: 'Iconwizard Technologies has been developing business software since 2002, combining industry knowledge, implementation experience and evolving technology to support organisations across India.' },
  { title: 'Trusted Business Relationships', text: 'We value transparent communication, reliable service and lasting partnerships. Our approach focuses on understanding client requirements and delivering practical solutions that support long-term business objectives.' },
];

// "4" counts the HRMS solution; keep it only while the HRMS page is published.
// "Ongoing" replaces the old 24X7 claim until round-the-clock support is confirmed.
export const facts = [
  { v: '2002', l: 'Founded as Icon Wizard' },
  { v: '4', l: 'Cloud business solutions' },
  { v: '11', l: 'Industry solutions' },
  { v: 'Ongoing', l: 'Customer support' },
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
  { slug: 'what-is-small-business-erp-software-2', title: 'What Is ERP Software for Small Businesses?', date: '2025-09-20', label: 'September 20, 2025' },
  { slug: 'global-cloud-based-enterprise-resource-planning-erp', title: 'The Evolution of Cloud ERP for Businesses', date: '2025-09-19', label: 'September 19, 2025' },
  { slug: 'erp-software-in-kolkata', title: 'Choosing ERP Software in Kolkata', date: '2025-09-19', label: 'September 19, 2025' },
  { slug: 'a-step-by-step-guide-for-selecting-the-right-erp-crm', title: 'How to Choose the Right ERP & CRM Software', date: '2025-09-19', label: 'September 19, 2025' },
];
