const sharedImage =
  "https://dreamservicesoftware.com/wp-content/uploads/2026/06/Custom-Size-%E2%80%93-3-1568x627-1.jpg";

export const BLOGS_PER_PAGE = 6;

function createArchivePost([
  slug,
  cardTitle,
  publishedTime,
  modifiedTime,
  excerpt,
  category,
]) {
  const title = `${cardTitle} | Dream`;

  return {
    slug,
    cardTitle,
    title,
    description: excerpt,
    excerpt,
    publishedTime,
    modifiedTime,
    readingTime: "5 minutes",
    imageName: `blog-${slug}`,
    imageAlt: `${cardTitle} article image`,
    categories: [category, "Pest control operations"],
    sections: [
      {
        heading: "What to consider",
        paragraphs: [
          excerpt,
          `When evaluating ${cardTitle.toLowerCase()}, start with the needs of your customers and the day-to-day work your team manages.`,
        ],
      },
      {
        heading: "Putting it into practice",
        paragraphs: [
          "Map the current process, identify where information or tasks get delayed, and agree on what a better outcome would look like.",
          "Use those observations to compare options and choose next steps that fit your operation.",
        ],
      },
    ],
  };
}

const featuredPosts = [
  {
    slug: "pestworld-2026-recap",
    cardTitle: "Pestworld 2026 Recap",
    title: "PestWorld 2026 and the Data Behind Pest Control",
    description:
      "What hundreds of conversations at PestWorld 2026 told the Dream team about leads, separate systems and timing a software switch.",
    excerpt:
      "A look at the operational themes behind this year’s conversations: better lead visibility, connected records and knowing when a software change makes sense.",
    publishedTime: "2026-10-27T05:05:10+00:00",
    modifiedTime: "2026-10-27T07:49:33+00:00",
    readingTime: "5 minutes",
    imageName: "blog-pestworld-2026",
    imageAlt: "PestWorld 2026 recap article feature image",
    categories: ["Industry insights", "Pest control operations"],
    sections: [
      {
        heading: "The questions operators are asking",
        paragraphs: [
          "Industry events give operators a chance to compare how their teams handle leads, service work and customer information. The conversations often point to the same practical goal: make important details easier to find and act on.",
          "When information is spread across separate tools, staff spend time checking and reconciling records instead of helping customers.",
        ],
      },
      {
        heading: "Making a software change thoughtfully",
        paragraphs: [
          "A technology change is easier to evaluate when a team first maps its current process, identifies recurring handoffs and agrees on what a better day-to-day workflow should look like.",
          "That preparation gives operators a clearer way to compare options and plan a transition around their actual business needs.",
        ],
      },
    ],
  },
  {
    slug: "best-pest-control-software",
    cardTitle: "Best Pest Control Software",
    title: "Where Dream Fits in the Best Pest Control Software List",
    description:
      "Dream goes head to head with PestPac, FieldRoutes, Evolve, Briostack, and ServSuite on the test that decides mid-market platforms: one record, or two.",
    excerpt:
      "A practical framework for comparing pest control software: look beyond feature lists and examine how sales, service and office workflows fit together.",
    publishedTime: "2026-08-18T05:30:17+00:00",
    modifiedTime: "2026-08-18T05:53:06+00:00",
    readingTime: "10 minutes",
    imageName: "blog-best-pest-control-software",
    imageAlt: "Best pest control software comparison article feature image",
    categories: ["Software selection", "Pest control operations"],
    sections: [
      {
        heading: "Compare workflows, not just feature lists",
        paragraphs: [
          "A useful software comparison starts with the work your team does every day. Consider how a new lead becomes a customer, how service work is scheduled and how the office can answer questions about an account.",
          "Then check whether those steps share information cleanly or require people to repeat the same updates in several places.",
        ],
      },
      {
        heading: "Match the platform to the operation",
        paragraphs: [
          "The right choice depends on the size and complexity of your business, the tools you already rely on and the processes you want to improve.",
          "Use a short list of real scenarios from your team to evaluate options consistently before making a decision.",
        ],
      },
    ],
  },
  {
    slug: "pest-control-invoicing-software",
    cardTitle: "Pest Control Invoicing Software",
    title: "Dream's Invoicing Software Tells You Which Jobs Got Paid",
    description:
      "Dream keeps pest control invoicing on the job record itself. Did we get paid for that visit becomes a one-lookup answer, for any job, any time.",
    excerpt:
      "Explore how connecting service completion and payment records can help an office answer job-level billing questions with less manual reconciliation.",
    publishedTime: "2026-08-18T05:18:10+00:00",
    modifiedTime: "2026-08-18T06:20:07+00:00",
    readingTime: "12 minutes",
    imageName: "blog-pest-control-invoicing",
    imageAlt: "Pest control invoicing article feature image",
    categories: ["Billing", "Pest control operations"],
    sections: [
      {
        heading: "Connect the service visit to its invoice",
        paragraphs: [
          "A clear billing process makes it easier for staff to trace an invoice back to the work that produced it. Keeping service and payment details easy to find can reduce the time spent looking across multiple records.",
          "That context is useful when a customer asks about a charge or an office manager reviews recent work.",
        ],
      },
      {
        heading: "Make payment status easier to review",
        paragraphs: [
          "Teams benefit when they can see which work is complete, what has been billed and whether payment has been recorded.",
          "Consistent records support follow-up and help the office spot items that need attention without rebuilding the history by hand.",
        ],
      },
    ],
  },
  {
    slug: "pest-control-software-platform",
    cardTitle: "Pest Control Software Platform",
    title: "Dream Is the Pest Control Software Operators Helped Build",
    description:
      "Dream pairs a pest control CRM and ERP on one record, built alongside real operations since 2012. One platform for sales, service, and the back office.",
    excerpt:
      "What to consider when choosing a platform that supports the connected work of sales, service delivery and back-office teams.",
    publishedTime: "2026-08-18T04:53:14+00:00",
    modifiedTime: "2026-08-18T05:29:10+00:00",
    readingTime: "7 minutes",
    imageName: "blog-pest-control-platform",
    imageAlt: "Pest control software platform article feature image",
    categories: ["Software", "Pest control operations"],
    sections: [
      {
        heading: "Think about the whole customer journey",
        paragraphs: [
          "A pest control business handles many connected steps, from the first customer inquiry through scheduled service and ongoing account care.",
          "A platform evaluation should include the people who work across those steps, so the final choice reflects how information moves through the operation.",
        ],
      },
      {
        heading: "Build around real operating needs",
        paragraphs: [
          "Operator feedback helps teams focus on practical workflows rather than features that look impressive but do not address day-to-day friction.",
          "Start with the problems your staff encounter most often, then evaluate how each option supports those processes.",
        ],
      },
    ],
  },
  {
    slug: "pest-control-software-for-small-business",
    cardTitle: "Pest Control Software for Small Business",
    title: "The Sick-Day Test for Small-Business Pest Software",
    description:
      "A tech calling in sick during peak season is the fastest test of pest control software for small business. Dream is built for the operator outgrowing round one.",
    excerpt:
      "A small team can test its processes by asking whether work stays visible and manageable when someone is unexpectedly unavailable.",
    publishedTime: "2026-08-06T05:59:36+00:00",
    modifiedTime: "2026-08-18T05:00:08+00:00",
    readingTime: "9 minutes",
    imageName: "blog-pest-control-small-business",
    imageAlt: "Small pest control business software article feature image",
    categories: ["Small business", "Pest control operations"],
    sections: [
      {
        heading: "Test the process when plans change",
        paragraphs: [
          "Unexpected absences are a useful way to examine whether a team's schedule, customer details and next steps are easy for other staff to access.",
          "If a small number of people hold essential information in separate places, routine changes can quickly become difficult to coordinate.",
        ],
      },
      {
        heading: "Choose tools that can grow with the team",
        paragraphs: [
          "A small business does not need to adopt every process used by a much larger company. It does need a clear view of the work it handles today and the changes it expects as it grows.",
          "Use those needs to compare options and decide which capabilities will provide value now and later.",
        ],
      },
    ],
  },
  {
    slug: "pest-control-compliance-software",
    cardTitle: "Pest Control Compliance Software",
    title: "Dream's Pest Control Compliance Software Holds Up",
    description:
      "Pest control compliance software gets tested at closings and state audits, sometimes a year after filing. Dream's E-Logbook keeps the record ready.",
    publishedTime: "2026-08-05T08:00:11+00:00",
    modifiedTime: "2026-08-18T05:05:15+00:00",
    readingTime: "10 minutes",
    imageName: "blog-pest-control-compliance",
    imageAlt: "Pest control compliance article feature image",
    categories: ["Compliance", "Pest control operations"],
    excerpt:
      "Consider how service documentation is stored, organized and retrieved when a customer, lender or auditor needs to review a past job.",
    sections: [
      {
        heading: "Keep service records easy to retrieve",
        paragraphs: [
          "Compliance information is most useful when staff can find the relevant record and understand its history without piecing together documents from different locations.",
          "A consistent filing process helps the office respond when questions arrive well after a service visit is complete.",
        ],
      },
      {
        heading: "Make documentation part of the workflow",
        paragraphs: [
          "When record keeping is built into normal service processes, teams have a clearer way to capture and review the information they need.",
          "Review your current documentation steps and identify where a more consistent process could reduce uncertainty for the office and field staff.",
        ],
      },
    ],
  },
];

const additionalPosts = [
  [
    "pest-control-business-software",
    "Pest Control Business Software",
    "2026-07-20T06:17:11+00:00",
    "2026-09-02T07:52:58+00:00",
    "Compare business software by how well it connects sales, scheduling, billing, field work and reporting across one pest control operation.",
    "Business software",
  ],
  [
    "pest-control-ai",
    "Pest Control AI",
    "2026-07-20T04:46:05+00:00",
    "2026-09-02T07:41:19+00:00",
    "Explore where AI may support everyday pest control workflows, from customer communication to service and payment follow-up.",
    "Artificial intelligence",
  ],
  [
    "pest-control-management-software",
    "Pest Control Management Software",
    "2026-07-10T10:40:38+00:00",
    "2026-07-29T07:07:55+00:00",
    "A guide to evaluating software that coordinates customers, service work, billing and visibility for pest control operators.",
    "Management software",
  ],
  [
    "pest-control-erp",
    "Pest Control ERP",
    "2026-07-10T06:08:06+00:00",
    "2026-07-30T08:52:34+00:00",
    "Understand the role an ERP can play in bringing accounting, inventory, job costing and operational reporting together.",
    "ERP",
  ],
  [
    "pest-control-routing-software",
    "Pest Control Routing Software",
    "2026-07-10T03:33:45+00:00",
    "2026-07-30T09:08:15+00:00",
    "Review how territory boundaries, recurring stops and drive-time priorities shape a practical pest control routing process.",
    "Routing",
  ],
  [
    "pest-control-scheduling-software",
    "Pest Control Scheduling Software",
    "2026-07-07T04:08:58+00:00",
    "2026-07-07T08:09:48+00:00",
    "Learn what to assess in scheduling software, including technician availability, recurring work, travel time and capacity.",
    "Scheduling",
  ],
  [
    "pest-control-billing-software",
    "Pest Control Billing Software",
    "2026-07-01T07:42:58+00:00",
    "2026-09-02T07:55:16+00:00",
    "Compare recurring billing, payment collection and accounts receivable workflows for a route-based pest control business.",
    "Billing",
  ],
  [
    "pest-control-crm",
    "Pest Control CRM",
    "2026-06-23T08:59:21+00:00",
    "2026-06-25T05:27:12+00:00",
    "A practical overview of how a pest control CRM can organize leads, quotes, follow-up and sales performance.",
    "CRM",
  ],
  [
    "integrating-pest-control-software-with-accounting-and-billing-systems",
    "Integrating Pest Control Software with Accounting and Billing Systems",
    "2023-11-17T14:53:29+00:00",
    "2023-11-17T14:53:29+00:00",
    "Consider how connecting service software with accounting and billing tools can reduce repetitive entry and help teams keep records aligned.",
    "Integrations",
  ],
  [
    "how-can-pest-control-crm-software-help-in-enhancing-customer-service-and-retention",
    "How Can Pest Control CRM Software Help in Enhancing Customer Service and Retention",
    "2023-09-29T13:05:54+00:00",
    "2023-09-29T13:05:54+00:00",
    "See how customer history, timely follow-up and clear communication can support a more consistent service experience.",
    "Customer service",
  ],
  [
    "how-pest-control-crm-software-is-boosting-customer-satisfaction",
    "How Pest Control CRM Software Is Boosting Customer Satisfaction",
    "2023-08-31T10:01:49+00:00",
    "2023-08-31T10:01:49+00:00",
    "Explore ways a CRM can help pest control teams keep customer information organized and respond more consistently.",
    "Customer service",
  ],
  [
    "the-advantages-of-cloud-based-pest-control-crm-software",
    "The Advantages of Cloud-Based Pest Control CRM Software",
    "2023-05-26T13:22:18+00:00",
    "2023-05-26T13:22:18+00:00",
    "Review practical questions about access, collaboration and maintenance when considering a cloud-based CRM.",
    "Cloud software",
  ],
  [
    "5-reasons-why-pest-control-companies-should-switch-to-crm-software",
    "5 Reasons Why Pest Control Companies Should Switch to CRM Software",
    "2023-04-17T07:32:52+00:00",
    "2023-04-17T07:37:36+00:00",
    "Five considerations for teams deciding whether a CRM can simplify customer records, sales follow-up and daily administration.",
    "CRM",
  ],
  [
    "how-to-generate-more-pest-control-leads-with-crm",
    "How to Generate More Pest Control Leads With CRM?",
    "2023-03-31T12:37:29+00:00",
    "2023-03-31T12:37:29+00:00",
    "Explore how lead sources, organized contact details and consistent follow-up can help a team manage its sales pipeline.",
    "Lead generation",
  ],
  [
    "the-benefits-of-scheduling-and-dispatching-software-for-pest-control-companies",
    "The Benefits of Scheduling and Dispatching Software for Pest Control Companies",
    "2023-03-09T08:12:04+00:00",
    "2023-03-09T08:12:04+00:00",
    "A look at how shared schedules and clear assignments help coordinate technicians, appointments and daily service work.",
    "Scheduling",
  ],
  [
    "5-important-reasons-to-get-a-termite-inspection",
    "5 Important Reasons to Get a Termite Inspection",
    "2023-01-06T08:56:37+00:00",
    "2023-01-06T09:08:49+00:00",
    "Learn why a professional termite inspection can help property owners understand potential activity and decide what to do next.",
    "Termite inspection",
  ],
  [
    "6-ways-hvac-business-automates-marketing-with-crm",
    "6 Ways HVAC Business Automates Marketing with CRM",
    "2022-12-08T08:58:51+00:00",
    "2022-12-08T08:58:51+00:00",
    "Six ways an HVAC business can use CRM workflows to organize its marketing activity and keep customer follow-up on track.",
    "HVAC",
  ],
  [
    "10-best-marketing-ideas-for-your-plumbing-business",
    "10 Best Marketing Ideas For Your Plumbing Business",
    "2022-11-01T09:52:45+00:00",
    "2022-11-01T10:25:20+00:00",
    "A set of practical marketing prompts for plumbing businesses looking to reach local customers and build repeat work.",
    "Plumbing",
  ],
  [
    "7-benefits-of-cloud-based-pest-crm-system",
    "7 Benefits of Cloud-Based Pest CRM System",
    "2022-10-10T08:12:31+00:00",
    "2022-10-10T08:13:29+00:00",
    "Seven points to consider when weighing the accessibility and collaboration benefits of a cloud-based pest CRM.",
    "Cloud software",
  ],
  [
    "how-to-use-dream-service-crm-software-for-increased-sales",
    "How to Use Dream Service CRM Software for Increased Sales?",
    "2022-09-20T09:21:06+00:00",
    "2022-09-20T09:21:54+00:00",
    "An introduction to using CRM workflows to organize customer details, contracts, sales activity and follow-up.",
    "CRM",
  ],
  [
    "its-show-time-were-exhibiting-at-pest-world-2022-event-in-boston",
    "It’s Show Time! We’re Exhibiting at Pest World 2022 Event in Boston",
    "2022-09-06T09:29:20+00:00",
    "2022-11-01T10:10:10+00:00",
    "A look back at Dream’s participation in PestWorld 2022 and the opportunity to meet pest management professionals.",
    "Industry events",
  ],
  [
    "top-tips-from-industry-experts-to-excel-in-pest-control-business",
    "Top Tips From Industry Experts to Excel in Pest Control Business",
    "2022-08-23T10:11:46+00:00",
    "2022-08-23T10:11:46+00:00",
    "Ideas for pest control operators to review their service, customer communication and business processes.",
    "Business tips",
  ],
  [
    "5-essential-customer-retention-strategies-in-the-pest-industry",
    "5 Essential Customer Retention Strategies In the Pest Industry",
    "2022-08-10T11:00:00+00:00",
    "2022-08-10T11:00:00+00:00",
    "Five approaches pest control teams can consider to strengthen customer communication and ongoing service relationships.",
    "Customer retention",
  ],
  [
    "5-ways-pest-crm-system-can-improve-your-bottom-line",
    "5 Ways Pest CRM System can Improve your Bottom Line",
    "2022-07-25T05:17:44+00:00",
    "2022-07-25T05:17:44+00:00",
    "Five operational areas to examine when considering how CRM processes may support business performance.",
    "CRM",
  ],
  [
    "paperless-office-transformation-what-are-the-benefits",
    "Paperless Office Transformation — What Are the Benefits?",
    "2022-07-07T06:24:24+00:00",
    "2022-07-07T06:47:42+00:00",
    "Explore how shifting office records into digital workflows can change access, organization and document handling.",
    "Paperless workflows",
  ],
  [
    "5-ideas-to-improve-your-pest-control-business",
    "5 Ideas to Improve your Pest Control Business",
    "2022-06-22T10:14:02+00:00",
    "2022-06-28T12:36:58+00:00",
    "Five areas owners can review when looking for practical ways to improve a pest control operation.",
    "Business tips",
  ],
  [
    "why-should-you-go-paperless-in-the-pest-control-industry",
    "Why Should You Go Paperless in the Pest Control Industry?",
    "2022-06-07T05:16:24+00:00",
    "2022-06-07T05:21:01+00:00",
    "Consider how digital records may change the way a pest control team stores, finds and shares service information.",
    "Paperless workflows",
  ],
  [
    "pros-and-cons-of-using-non-industry-specific-crm-software",
    "Pros and Cons of Using Non-Industry Specific CRM Software",
    "2022-05-24T12:53:59+00:00",
    "2022-05-24T12:53:59+00:00",
    "A comparison framework for evaluating general-purpose CRM tools against the needs of pest control and field service teams.",
    "CRM",
  ],
  [
    "4-ways-to-win-repeat-customers-with-crm-solution",
    "4 Ways to Win Repeat Customers with CRM Solution",
    "2022-05-10T11:03:39+00:00",
    "2022-05-10T11:03:39+00:00",
    "Four CRM-supported habits to consider when nurturing customer relationships and encouraging repeat service.",
    "Customer retention",
  ],
  [
    "pest-control-software-buying-guide",
    "Pest Control Software Buying Guide",
    "2022-04-26T07:11:09+00:00",
    "2022-04-27T08:44:40+00:00",
    "A buying guide for identifying business needs, comparing software options and planning a practical selection process.",
    "Software selection",
  ],
  [
    "top-5-benefits-of-using-dream-service-as-your-pest-control-crm-software",
    "Top 5 Benefits of Using Dream Service As your Pest Control CRM Software",
    "2022-04-12T09:23:28+00:00",
    "2022-04-12T09:24:05+00:00",
    "Five aspects to review when assessing how a CRM can support customer records, lead follow-up and service coordination.",
    "CRM",
  ],
  [
    "hvac-companies-marketing-strategies-for-2022",
    "HVAC Companies Marketing Strategies for 2022",
    "2022-04-01T04:56:08+00:00",
    "2022-04-01T05:42:13+00:00",
    "Ideas for HVAC businesses to review their marketing channels, customer outreach and lead follow-up.",
    "HVAC",
  ],
  [
    "how-pest-control-companies-can-generate-leads-through-online-advertising",
    "How Pest Control Companies Can Generate Leads through Online Advertising",
    "2022-03-21T08:40:23+00:00",
    "2022-04-01T06:43:33+00:00",
    "Consider how online advertising can fit into a pest control company's broader lead-generation and customer communication process.",
    "Lead generation",
  ],
  [
    "how-to-increase-revenue-with-pest-control-software",
    "How to Increase Revenue with Pest Control Software",
    "2022-03-08T13:33:31+00:00",
    "2022-03-23T05:49:59+00:00",
    "Explore how software-supported workflows can help teams review sales activity, service delivery and customer relationships.",
    "Business performance",
  ],
];

export const blogPosts = [
  ...featuredPosts,
  ...additionalPosts.map(createArchivePost),
].map((post) => ({
  ...post,
  imageName: "blog-hero",
  imageAlt: `${post.cardTitle} featured image`,
  openGraphImage: sharedImage,
  author: "dream",
}));

export const blogArchiveMetadata = {
  title: "Dream Service CRM | Blogs",
  description:
    "Checkout our latest blog posts to gain knowledge about pest control software along with tips and ideas.",
  canonical: "https://dreamservicesoftware.com/blogs/",
  modifiedTime: "2026-05-25T09:08:15+00:00",
  openGraphImage: "https://dreamservicesoftware.com/wp-content/uploads/2023/11/DSS-Blog.jpg",
  twitterReadingTime: "3 minutes",
};
