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
  liveHeading,
]) {
  const title = liveHeading || cardTitle;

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
    title: "PestWorld 2026 and the Data Behind Pest Control | Dream",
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
    title: "Where Dream Fits in the Best Pest Control Software Comparison",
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
    title: "Dream’s Pest Control Invoicing Software Tells You Which Jobs Got Paid",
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
    title: "The Sick-Day Test for Pest Control Software for Small Business",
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
];

const additionalPosts = [
  [
    "pest-control-business-software",
    "Pest Control Business Software",
    "2026-07-20T06:17:11+00:00",
    "2026-09-02T07:52:58+00:00",
    "Pest Control Business Software: How to Choose the Platform to Run Your Whole Operation Pest control business software is the system a company uses to run the whole operation: sales and CRM, scheduling and routing, billing and invoicing, the technician mobile app, the customer portal, and the reporting that ties it together. For a mid-market…",
    "Business software",
    "Pest Control Business Software: How to Choose the Platform to Run Your Whole Operation",
  ],
  [
    "pest-control-ai",
    "Pest Control AI",
    "2026-07-20T04:46:05+00:00",
    "2026-09-02T07:41:19+00:00",
    "Pest Control AI: What It Actually Does, Workflow by Workflow Pest control AI is software that runs specific operating workflows for a pest control company: answering the after-hours call, retrying the failed card, filling the no-show slot, flagging the account about to cancel, and identifying a pest from a photo. Each of those was a…",
    "Artificial intelligence",
    "Pest Control AI: What It Actually Does, Workflow by Workflow",
  ],
  [
    "pest-control-management-software",
    "Pest Control Management Software",
    "2026-07-10T10:40:38+00:00",
    "2026-07-29T07:07:55+00:00",
    "Pest Control Management Software: One System for Sales, Ops, and Billing Pest control management software is the system an owner runs the whole business on: it holds the customer from first call through scheduled service, billing, and renewal, and it reports across all of it in one place. Vendors stretch the label. Vendors put it…",
    "Management software",
    "Pest Control Management Software: One System for Sales, Ops, and Billing",
  ],
  [
    "pest-control-erp",
    "Pest Control ERP",
    "2026-07-10T06:08:06+00:00",
    "2026-07-30T08:52:34+00:00",
    "Pest Control ERP: What It Is, What It Runs, and Who Needs One A pest control ERP is the back-office system of record for a route-based service business. Inside it sit general ledger accounting and accounts receivable, chemical and materials inventory, job costing, payroll and technician commissions, multi-branch consolidation, and the cross-department reporting that ties…",
    "ERP",
    "Pest Control ERP: What It Is, What It Runs, and Who Needs One",
  ],
  [
    "pest-control-routing-software",
    "Pest Control Routing Software",
    "2026-07-10T03:33:45+00:00",
    "2026-07-30T09:08:15+00:00",
    "Pest Control Routing Software: Territories, Anchors, and the Recurring Route Pest control routing software is the system that builds and maintains the daily route for a recurring-service operation. It draws technician territories, turns service agreements into dated stops on their contract cadence, sequences each day around drive time and customer time windows, and re-solves the…",
    "Routing",
    "Pest Control Routing Software: Territories, Anchors, and the Recurring Route",
  ],
  [
    "pest-control-scheduling-software",
    "Pest Control Scheduling Software",
    "2026-07-07T04:08:58+00:00",
    "2026-07-07T08:09:48+00:00",
    "Pest Control Scheduling Software: Routes, Drive-Time, and Capacity Pest control scheduling software is the system that decides which technician runs which stop, in what order, on which day, and then keeps that plan intact when a route changes mid-morning. It books recurring service on its own cadence and sequences stops to cut drive time. Each…",
    "Scheduling",
    "Pest Control Scheduling Software: Routes, Drive-Time, and Capacity",
  ],
  [
    "pest-control-billing-software",
    "Pest Control Billing Software",
    "2026-07-01T07:42:58+00:00",
    "2026-09-02T07:55:16+00:00",
    "Pest Control Billing Software: Recurring Billing, Autopay, and AR Compared Pest control billing software is the system that turns finished service into collected cash: it charges recurring plans on schedule, runs payments by card and ACH, retries the cards that fail, and ties every invoice to the route and the chemical record behind it. That…",
    "Billing",
    "Pest Control Billing Software: Recurring, Autopay & AR",
  ],
  [
    "pest-control-crm",
    "Pest Control CRM",
    "2026-06-23T08:59:21+00:00",
    "2026-06-25T05:27:12+00:00",
    "Pest Control CRM: How the Tools Compare and What to Look For (2026) Pest control CRM software runs your sales side: every lead, quote, e-signature, and close, from the first call to a signed agreement. A pest control CRM owns lead source, sales stage, and the conversion math that tells you which channels and reps…",
    "CRM",
    "Pest Control CRM: How the Tools Compare and What to Look For (2026)",
  ],
  [
    "integrating-pest-control-software-with-accounting-and-billing-systems",
    "Integrating Pest Control Software with Accounting and Billing Systems",
    "2023-11-17T14:53:29+00:00",
    "2023-11-17T14:53:29+00:00",
    "In the world of pest control, efficiency and accuracy are paramount. Pest control companies deal with a wide range of tasks, from scheduling appointments and managing technicians to billing clients and keeping track of expenses. To streamline these operations and enhance overall productivity, integrating pest control software with accounting and billing systems has become increasingly…",
    "Integrations",
    "Integrating Pest Control Software with Accounting and Billing Systems",
  ],
  [
    "how-can-pest-control-crm-software-help-in-enhancing-customer-service-and-retention",
    "How Can Pest Control CRM Software Help in Enhancing Customer Service and Retention",
    "2023-09-29T13:05:54+00:00",
    "2023-09-29T13:05:54+00:00",
    "In the highly competitive pest control industry, exceptional customer service and retention are key factors for success. To meet and exceed customer expectations, pest control companies are turning to cutting-edge technology solutions like Pest Control CRM software. This blog post explores how CRM software specifically designed for the pest control industry can enhance customer service…",
    "Customer service",
    "How Can Pest Control CRM Software Help in Enhancing Customer Service and Retention",
  ],
  [
    "how-pest-control-crm-software-is-boosting-customer-satisfaction",
    "How Pest Control CRM Software Is Boosting Customer Satisfaction",
    "2023-08-31T10:01:49+00:00",
    "2023-08-31T10:01:49+00:00",
    "In the world of pest control, customer satisfaction is paramount. With increasing competition, it’s essential for pest control companies to provide exceptional service to retain customers and attract new ones. One technology that has proven to be a game-changer in this industry is Pest Control Customer Relationship Management (CRM) software. In this blog post, we…",
    "Customer service",
    "How Pest Control CRM Software Is Boosting Customer Satisfaction",
  ],
  [
    "the-advantages-of-cloud-based-pest-control-crm-software",
    "The Advantages of Cloud-Based Pest Control CRM Software",
    "2023-05-26T13:22:18+00:00",
    "2023-05-26T13:22:18+00:00",
    "In today’s digital age, the use of technology has become essential for businesses across various industries. The pest control industry is no exception. Pest control businesses are striving to streamline their operations as well as improve customer service, for which adopting the right tools becomes crucial. One of the tools that has gained significant popularity…",
    "Cloud software",
    "The Advantages of Cloud-Based Pest Control CRM Software",
  ],
  [
    "5-reasons-why-pest-control-companies-should-switch-to-crm-software",
    "5 Reasons Why Pest Control Companies Should Switch to CRM Software",
    "2023-04-17T07:32:52+00:00",
    "2023-04-17T07:37:36+00:00",
    "As a pest control company, your primary focus is to eliminate pests for your customers. However, managing a pest control business comes with a lot of administrative tasks, such as scheduling appointments, tracking sales, and managing customer information. This is where pest control CRM software can make a big difference. CRM (Customer Relationship Management) software…",
    "CRM",
    "5 Reasons Why Pest Control Companies Should Switch to CRM Software",
  ],
  [
    "how-to-generate-more-pest-control-leads-with-crm",
    "How to Generate More Pest Control Leads With CRM?",
    "2023-03-31T12:37:29+00:00",
    "2023-03-31T12:37:29+00:00",
    "If you’re in the pest control industry, chances are you’re looking for ways to generate more leads. One of the best ways to do this is by leveraging Customer Relationship Management (CRM) software. This powerful tool can help you capture leads from multiple sources, store customer information, and automate marketing campaigns. Let’s break down how…",
    "Lead generation",
    "How to Generate More Pest Control Leads With CRM?",
  ],
  [
    "the-benefits-of-scheduling-and-dispatching-software-for-pest-control-companies",
    "The Benefits of Scheduling and Dispatching Software for Pest Control Companies",
    "2023-03-09T08:12:04+00:00",
    "2023-03-09T08:12:04+00:00",
    "As a pest control business, you know how important it is to stay organized. You want to make sure that your technicians are on the job when they need to be, and that they are properly equipped with the right materials. That’s why having a scheduling and dispatching software solution is so important. Let’s take…",
    "Scheduling",
    "The Benefits of Scheduling and Dispatching Software for Pest Control Companies",
  ],
  [
    "5-important-reasons-to-get-a-termite-inspection",
    "5 Important Reasons to Get a Termite Inspection",
    "2023-01-06T08:56:37+00:00",
    "2023-01-06T09:08:49+00:00",
    "A termite inspection is an important part of home ownership in the US. Termites can cause major damage to homes, costing homeowners thousands and even tens of thousands of dollars in repairs. For protection against this, regular termite inspections can help detect and prevent infestations before they become a problem. During an inspection, a professional…",
    "Termite inspection",
    "5 Important Reasons to Get a Termite Inspection",
  ],
  [
    "6-ways-hvac-business-automates-marketing-with-crm",
    "6 Ways HVAC Business Automates Marketing with CRM",
    "2022-12-08T08:58:51+00:00",
    "2022-12-08T08:58:51+00:00",
    "In order to be successful, HVAC businesses need a good marketing strategy. But a good marketing strategy isn’t enough – you also need to be able to execute it effectively. That’s where customer relationship management (CRM) software comes in. CRM software helps HVAC businesses automate their marketing processes, so they can focus on what they…",
    "HVAC",
    "6 Ways HVAC Business Automates Marketing with CRM",
  ],
  [
    "10-best-marketing-ideas-for-your-plumbing-business",
    "10 Best Marketing Ideas For Your Plumbing Business",
    "2022-11-01T09:52:45+00:00",
    "2022-11-01T10:25:20+00:00",
    "Now that the weather is getting nicer, many homeowners are thinking about doing some repairs and renovations on their homes. If you own a plumbing business, this is the perfect time to start marketing your services. Here are a few ideas to get you started. 1. Get involved in your local community- get to know…",
    "Plumbing",
    "10 Best Marketing Ideas For Your Plumbing Business",
  ],
  [
    "7-benefits-of-cloud-based-pest-crm-system",
    "7 Benefits of Cloud-Based Pest CRM System",
    "2022-10-10T08:12:31+00:00",
    "2022-10-10T08:13:29+00:00",
    "If you own a pest control business, then you know how important it is to have a good software system in place. A good pest control business software system can make your life a lot easier and help you run your business more efficiently. But what if you could take things one step further and…",
    "Cloud software",
    "7 Benefits of Cloud-Based Pest CRM System",
  ],
  [
    "how-to-use-dream-service-crm-software-for-increased-sales",
    "How to Use Dream Service CRM Software for Increased Sales?",
    "2022-09-20T09:21:06+00:00",
    "2022-09-20T09:21:54+00:00",
    "As the pest control industry continues to grow, so does the demand for CRM software. This software helps businesses keep track of their customers, contracts, and employees. It also helps businesses manage their finances and marketing efforts. In addition, CRM software can help businesses automate their operations and improve their customer service. As the pest…",
    "CRM",
    "How to Use Dream Service CRM Software for Increased Sales?",
  ],
  [
    "its-show-time-were-exhibiting-at-pest-world-2022-event-in-boston",
    "It’s Show Time! We’re Exhibiting at Pest World 2022 Event in Boston",
    "2022-09-06T09:29:20+00:00",
    "2022-11-01T10:10:10+00:00",
    "In the pest control industry, change is the only constant. New regulations, new products, and new technologies are introduced on a regular basis, and pest management professionals must always be prepared to adapt to stay ahead of the curve. However, one thing that has remained relatively unchanged is the way in which pest control companies…",
    "Industry events",
    "It’s Show Time! We’re Exhibiting at Pest World 2022 Event in Boston",
  ],
  [
    "top-tips-from-industry-experts-to-excel-in-pest-control-business",
    "Top Tips From Industry Experts to Excel in Pest Control Business",
    "2022-08-23T10:11:46+00:00",
    "2022-08-23T10:11:46+00:00",
    "There is no one-size-fits-all solution when it comes to the pest control business. What works for some might not work for you, and vice versa. That’s why it’s important to get advice from industry experts who have been successful in this field. In this blog post, we will share seven tips from top professionals in…",
    "Business tips",
    "Top Tips From Industry Experts to Excel in Pest Control Business",
  ],
  [
    "5-essential-customer-retention-strategies-in-the-pest-industry",
    "5 Essential Customer Retention Strategies In the Pest Industry",
    "2022-08-10T11:00:00+00:00",
    "2022-08-10T11:00:00+00:00",
    "Without customers, there’s no business. While finding new customers is important, it’s just as important to keep the ones you have. When a customer is unhappy with your company, they will not only take their business elsewhere, but they may also tell everyone about their bad experience. This kind of bad publicity can be difficult…",
    "Customer retention",
    "5 Essential Customer Retention Strategies In the Pest Industry",
  ],
  [
    "5-ways-pest-crm-system-can-improve-your-bottom-line",
    "5 Ways Pest CRM System can Improve your Bottom Line",
    "2022-07-25T05:17:44+00:00",
    "2022-07-25T05:17:44+00:00",
    "No pest control or HVAC company can survive without customers. Whether you sell products or services, your customers are your lifeblood. Your long-term success depends on how well you maintain and develop relationships with them. So it’s no surprise that there is an entire industry devoted to helping businesses do just that. Industry-specific Customer relationship…",
    "CRM",
    "5 Ways Pest CRM System can Improve your Bottom Line",
  ],
  [
    "paperless-office-transformation-what-are-the-benefits",
    "Paperless Office Transformation — What Are the Benefits?",
    "2022-07-07T06:24:24+00:00",
    "2022-07-07T06:47:42+00:00",
    "The pest control industry is one that has been around for many years, and it doesn’t look like it will be going away anytime soon. In fact, the pest control industry is only going to continue to grow as more and more people become aware of the dangers of pests. However, in order for the…",
    "Paperless workflows",
    "Paperless Office Transformation — What Are the Benefits?",
  ],
  [
    "5-ideas-to-improve-your-pest-control-business",
    "5 Ideas to Improve your Pest Control Business",
    "2022-06-22T10:14:02+00:00",
    "2022-06-28T12:36:58+00:00",
    "Do you own or run your own pest control or termite company? Operating a pest control business can be highly rewarding and even stressful at times, especially in the USA. Sometimes both at the same time. Whether you have been running your pest control company for years or you’re thinking to start a new pest…",
    "Business tips",
    "5 Ideas to Improve your Pest Control Business",
  ],
  [
    "why-should-you-go-paperless-in-the-pest-control-industry",
    "Why Should You Go Paperless in the Pest Control Industry?",
    "2022-06-07T05:16:24+00:00",
    "2022-06-07T05:21:01+00:00",
    "Every vertical you look at, you will see that paperless is the way to go. This is because it comes along with an eco-friendly approach and also removes all need for paper products. Since everybody is truly going digital, the pest control industry shall also dig in. Since the Pest Control in the US Market…",
    "Paperless workflows",
    "Why Should You Go Paperless in the Pest Control Industry?",
  ],
  [
    "pros-and-cons-of-using-non-industry-specific-crm-software",
    "Pros and Cons of Using Non-Industry Specific CRM Software",
    "2022-05-24T12:53:59+00:00",
    "2022-05-24T12:53:59+00:00",
    "Even during a global covid19 pandemic and financial market uncertainty in the midst, the field service industry is growing. As of 2020, the global field service management market size was USD 2.87 billion, and the FSM market is projected to grow from USD 3.24 billion in 2021 to USD 8.06. All of this growth is…",
    "CRM",
    "Pros and Cons of Using Non-Industry Specific CRM Software",
  ],
  [
    "4-ways-to-win-repeat-customers-with-crm-solution",
    "4 Ways to Win Repeat Customers with CRM Solution",
    "2022-05-10T11:03:39+00:00",
    "2022-05-10T11:03:39+00:00",
    "A repeating customer in a business is like a gift that keeps on giving. You anticipate closing a deal with them for weeks or maybe even one or two months, and then finally they choose to work with you. Then, it turns out that they are satisfied with your services or products that they continue…",
    "Customer retention",
    "4 Ways to Win Repeat Customers with CRM Solution",
  ],
  [
    "pest-control-software-buying-guide",
    "Pest Control Software Buying Guide",
    "2022-04-26T07:11:09+00:00",
    "2022-04-27T08:44:40+00:00",
    "The right CRM software for pest control business can not only help run your business efficiently but pest control management software can also help you work smarter. Choosing the right software application might be challenging for some pest control companies-especially when there are so many CRM solutions to choose from on the Internet. That’s why…",
    "Software selection",
    "Pest Control Software Buying Guide",
  ],
  [
    "top-5-benefits-of-using-dream-service-as-your-pest-control-crm-software",
    "Top 5 Benefits of Using Dream Service As your Pest Control CRM Software",
    "2022-04-12T09:23:28+00:00",
    "2022-04-12T09:24:05+00:00",
    "Pest control professionals that are looking for an edge in the company need to ensure they provide superior service every step of the way- from acquiring new leads to scheduling customers’ appointments, managing the routes of their technicians, documenting work performed, and seamlessly invoicing and engaging with their customers. In addition to having the certifications,…",
    "CRM",
    "Top 5 Benefits of Using Dream Service As your Pest Control CRM Software",
  ],
  [
    "hvac-companies-marketing-strategies-for-2022",
    "HVAC Companies Marketing Strategies for 2022",
    "2022-04-01T04:56:08+00:00",
    "2022-04-01T05:42:13+00:00",
    "Homeowner needs are changing every day and the HVAC companies need to adopt an effective marketing strategy to meet their demands that generate more calls, more leads, and more booked jobs. At the current time, your HVAC marketing plan needs to target homeowners throughout their customer journey, starting at the moment they begin searching on…",
    "HVAC",
    "HVAC Companies Marketing Strategies for 2022",
  ],
  [
    "how-pest-control-companies-can-generate-leads-through-online-advertising",
    "How Pest Control Companies Can Generate Leads through Online Advertising",
    "2022-03-21T08:40:23+00:00",
    "2022-04-01T06:43:33+00:00",
    "In this new era of online advertising and marketing that we have entered in 2021, there are new opportunities for field service companies like pest control to take advantage of. Through this blog, we are discussing how to focus on paid advertising and social media promotion for your pest control business growth. So, how do…",
    "Lead generation",
    "How Pest Control Companies Can Generate Leads through Online Advertising",
  ],
  [
    "how-to-increase-revenue-with-pest-control-software",
    "How to Increase Revenue with Pest Control Software",
    "2022-03-08T13:33:31+00:00",
    "2022-03-23T05:49:59+00:00",
    "The status quo is no longer an option in the current business environment. Even if your company is doing well, complacency is a crucial danger. Changes in the fast-changing business environment will soon need new investment, and pest control companies will have to invest in advanced tools and techniques. Innovative businesses remain agile and always…",
    "Business performance",
    "How to Increase Revenue with Pest Control Software",
  ],
];

export const blogPosts = [
  ...featuredPosts,
  ...additionalPosts.map(createArchivePost),
].map((post) => ({
  ...post,
  imageName: "blog-hero",
  imageAlt: `${post.cardTitle} featured image`,
  openGraphImage:
    post.slug === "pestworld-2026-recap"
      ? "https://dreamservicesoftware.com/images/pestworld-2026-dream-booth-crowd.jpg"
      : sharedImage,
  author: post.slug === "pest-control-crm" ? "Nitesh Jain" : "dream",
  ...(post.slug === "pest-control-crm"
    ? {
        title: "Pest Control CRM: How the Tools Compare and What to Look For (2026)",
        description:
          "Pest control CRM software runs your sales side: every lead, quote, e-signature, and close, from the first call to a signed agreement.",
      }
    : {}),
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
