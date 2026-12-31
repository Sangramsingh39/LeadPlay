/* ==========================================================================
   LEADPLAY — Centralized Client-Approved Content & Narration Scripts (content.js)
   Preserves accurate business positioning without invented claims, fake stats,
   fake client logos, fake testimonials, or unapproved pricing.
   ========================================================================== */

window.LEADPLAY_CONTENT = {
  /* ------------------------------------------------------------------------
     10 Homepage Cinematic Presentation Scenes
     ------------------------------------------------------------------------ */
  scenes: [
    {
      id: 'scene-01',
      num: '01',
      label: 'Introduction',
      headline: 'Meaningful Leads. Meaningful Conversations. Measurable Opportunities.',
      headlineLines: ['Meaningful Leads', 'Meaningful Conversations.', 'Measurable Opportunities.'],
      sub: 'Connecting the right businesses with the right decision-makers through research-driven B2B engagement.',
      ctaPrimary: { text: "Let's Start a Conversation", href: 'contact.html' },
      ctaSecondary: { text: 'Explore Our Approach', href: '#approach' },
      narration: 'At LEADPLAY, we believe great business relationships begin with the right conversation. We help startups, SMEs and established enterprises connect with relevant decision-makers through research-driven lead generation, demand generation and purposeful business engagement.'
    },
    {
      id: 'scene-02',
      num: '02',
      label: 'Our Philosophy',
      headline: "We Don't Just Generate Leads. We Create Opportunities.",
      sub: 'Moving from disconnected outreach activity to researched, purposeful business engagement.',
      ctaPrimary: { text: 'Explore B2B Solutions', href: 'solutions.html' },
      image: 'assets/images/photos/philosophy.jpg',
      sequence: ['Scattered Signals', 'Research Filter', 'Verified Relevance', 'Genuine Opportunity'],
      narration: 'We do not believe in disconnected outreach. Meaningful conversations with the right stakeholders create far more value than chasing volume. Every interaction starts with research and genuine relevance.'
    },
    {
      id: 'scene-03',
      num: '03',
      label: 'Demand Generation',
      headline: 'Create Awareness. Generate Interest.',
      sub: 'Targeted campaigns and relevant content that introduce your solution to researched audiences.',
      ctaPrimary: { text: 'View Demand Generation', href: 'solutions.html#demand-generation' },
      image: 'assets/images/photos/demand-gen.jpg',
      sequence: ['Business Solution', 'Targeted Content', 'Researched Audience', 'Growing Interest'],
      narration: 'Our demand generation approach places your solution in front of relevant technology buyers using targeted campaigns and thoughtful content, turning awareness into genuine commercial interest.'
    },
    {
      id: 'scene-04',
      num: '04',
      label: 'B2B Lead Generation',
      headline: 'Connect With the Right People.',
      sub: 'Identifying relevant organisations and decision-makers to build qualified business enquiries.',
      ctaPrimary: { text: 'View Lead Generation', href: 'solutions.html#lead-generation' },
      image: 'assets/images/photos/lead-gen.jpg',
      sequence: ['Market Mapping', 'Decision-Makers', 'Informed Outreach', 'Qualified Enquiry'],
      narration: 'We identify relevant businesses and decision-makers within your target markets, engaging them professionally to generate genuine enquiries and structured opportunities for your sales team.'
    },
    {
      id: 'scene-05',
      num: '05',
      label: 'Account Intelligence',
      headline: 'Intelligence Before Engagement.',
      sub: 'Understanding organisational structures, stakeholders, and business context before reaching out.',
      ctaPrimary: { text: 'View Intelligence', href: 'solutions.html#account-intelligence' },
      image: 'assets/images/photos/market-intel.jpg',
      sequence: ['Account Profiling', 'Org Mapping', 'Stakeholder Signals', 'Context Ready'],
      narration: 'Effective outreach begins with preparation. We research target accounts, organisational structures, key stakeholders and potential business requirements before initiating a single conversation.'
    },
    {
      id: 'scene-06',
      num: '06',
      label: 'BD & Outreach',
      headline: 'Your Extended Business Development Team.',
      sub: 'Personalised, informed outreach working seamlessly alongside your internal commercial team.',
      ctaPrimary: { text: 'View Outreach', href: 'solutions.html#business-development' },
      image: 'assets/images/photos/bd-outreach.jpg',
      sequence: ['Your Expertise', 'Research Alignment', 'Personalised Outreach', 'Shared Momentum'],
      narration: 'LEADPLAY operates as an extension of your business development function. We align closely with your offerings and represent your value thoughtfully during every prospect conversation.'
    },
    {
      id: 'scene-07',
      num: '07',
      label: 'Lead Qualification',
      headline: 'Understand the Opportunity.',
      sub: 'Evaluating context thoughtfully using Budget, Authority, Need, and Timeline considerations.',
      ctaPrimary: { text: 'View Qualification', href: 'solutions.html#lead-qualification' },
      image: 'assets/images/photos/qualification.jpg',
      bant: true,
      sequence: ['Budget', 'Authority', 'Need', 'Timeline'],
      narration: 'We explore business requirements, challenges, decision-making context, timelines and budget considerations. BANT serves as a structured reference framework, tailored naturally to each conversation rather than applied rigidly.'
    },
    {
      id: 'scene-08',
      num: '08',
      label: 'Appointment Setting',
      headline: 'Turn Meaningful Conversations Into Meetings.',
      sub: 'Facilitating focused meetings between your team and prospects where there is a genuine reason to connect.',
      ctaPrimary: { text: 'View Appointment Setting', href: 'solutions.html#appointment-setting' },
      image: 'assets/images/photos/appointment.jpg',
      sequence: ['Prospect Identified', 'Conversation Started', 'Need Understood', 'Calendar Scheduled', 'Meeting Confirmed'],
      narration: 'We facilitate relevant business conversations between your team and prospective customers. Our focus is on understanding business requirements and creating meetings where there is a genuine reason to connect.'
    },
    {
      id: 'scene-09',
      num: '09',
      label: 'Webinars & Research',
      headline: 'Engage Audiences. Discover Insights.',
      sub: 'Targeted webinar attendee generation and structured B2B survey campaigns in one research-driven capability.',
      ctaPrimary: { text: 'Explore Programmes', href: 'solutions.html#webinar-programme' },
      dual: [
        {
          id: 'webinar',
          label: 'Webinar Programme',
          image: 'assets/images/photos/webinar.jpg',
          sequence: ['Audience Research', 'Targeted Invites', 'Registrations', 'Event Reminders']
        },
        {
          id: 'survey',
          label: 'B2B Survey & Research',
          image: 'assets/images/photos/survey.jpg',
          sequence: ['Profile Selection', 'Survey Outreach', 'Structured Feedback', 'Consolidated Insights']
        }
      ],
      narration: 'Whether bringing the right executive audience to your virtual webinar or gathering structured market feedback through targeted B2B surveys, we help you engage stakeholders and understand market perceptions clearly.'
    },
    {
      id: 'scene-10',
      num: '10',
      label: 'Transparency & Tech',
      headline: 'Complete Visibility. Intelligent Solutions.',
      sub: 'Clear campaign reporting paired with complementary technology, AI automation, and digital capabilities.',
      ctaPrimary: { text: 'Explore Technology', href: 'technology.html' },
      ctaSecondary: { text: "Let's Talk About Your Growth", href: 'contact.html' },
      dualTracker: true,
      narration: 'We believe every client deserves visibility into the work being undertaken on their behalf. Alongside clear campaign reporting, our technology, AI integration and automation capabilities support smarter business growth.'
    }
  ],

  /* ------------------------------------------------------------------------
     8 Approved B2B Services (Homepage Rail + Solutions Page Chapters)
     ------------------------------------------------------------------------ */
  services: [
    {
      id: 'demand-generation',
      num: '01',
      title: 'Demand Generation',
      short: 'Create awareness and genuine buyer interest through targeted campaigns and relevant content.',
      full: 'Our Demand Generation programmes focus on introducing your technology solutions to researched target audiences. Through structured outreach, relevant positioning, and thoughtfully timed content, we build awareness and stimulate commercial interest among organisations likely to benefit from what you offer.',
      points: ['Targeted Audience Campaigns', 'Relevant Content Distribution', 'Researched Account Engagement', 'Sustained Interest Building'],
      image: 'assets/images/photos/demand-gen.jpg',
      narration: 'Demand Generation focuses on creating awareness and stimulating genuine buyer interest through targeted campaigns, relevant content and researched audience engagement.'
    },
    {
      id: 'lead-generation',
      num: '02',
      title: 'B2B Lead Generation',
      short: 'Identify and engage relevant businesses and decision-makers to uncover genuine enquiries.',
      full: 'We combine account research with disciplined professional outreach to identify organisations matching your focus profile and connect with relevant decision-makers. The goal is never disconnected contact lists. It is producing genuine business enquiries and structured opportunities for your commercial team.',
      points: ['Target Market Identification', 'Decision-Maker Mapping', 'Professional Multi-Touch Outreach', 'Qualified Enquiry Creation'],
      image: 'assets/images/photos/lead-gen.jpg',
      narration: 'B2B Lead Generation identifies and engages relevant organisations and decision-makers, turning thoughtful research into genuine enquiries and qualified opportunities.'
    },
    {
      id: 'account-intelligence',
      num: '03',
      title: 'Account & Market Intelligence',
      short: 'Research target accounts, org structures, and stakeholder priorities before engagement.',
      full: 'Before any outreach begins, we build clarity on target organisations, mapping relevant departments, leadership stakeholders, publicly available priorities, and potential business context. Better preparation enables sharper, more respectful conversations.',
      points: ['Target Account Profiling', 'Organisational Hierarchy Mapping', 'Stakeholder Role Research', 'Business Requirement Context'],
      image: 'assets/images/photos/market-intel.jpg',
      narration: 'Account and Market Intelligence equips every campaign with deeper research into target organisations, stakeholder structures and potential business needs prior to engagement.'
    },
    {
      id: 'business-development',
      num: '04',
      title: 'Business Development & Outreach',
      short: 'Outsourced business development operating seamlessly as an extension of your team.',
      full: 'We integrate with your internal commercial goals and learn how you speak about your products and value. Through personalised, informed engagement, LEADPLAY extends your business development capacity so your specialists can stay focused on consultative sales and delivery.',
      points: ['Extended Team Alignment', 'Personalised Messaging', 'Informed Prospect Dialogue', 'Consistent Follow-Up Discipline'],
      image: 'assets/images/photos/bd-outreach.jpg',
      narration: 'Our Business Development and Outreach service acts as an extension of your internal team, delivering personalised, informed communication on your behalf.'
    },
    {
      id: 'lead-qualification',
      num: '05',
      title: 'Lead Qualification',
      short: 'Structured conversations exploring requirements, challenges, timelines, and fit.',
      full: 'Qualification is about understanding whether a genuine reason exists to advance a conversation. BANT (Budget, Authority, Need, Timeline) is a structured qualification framework, and every qualified prospect must satisfy the agreed qualification criteria.',
      points: ['Business Requirement Discovery', 'Current Challenge Context', 'Stakeholder & Process Clarity', 'Timeline & Budget Considerations'],
      image: 'assets/images/photos/qualification.jpg',
      bantDetails: {
        B: { title: 'Budget', text: 'Understanding commercial priority and whether investment considerations align with the prospective initiative.' },
        A: { title: 'Authority', text: 'Mapping the relevant stakeholders, evaluators, and decision-makers involved in moving a conversation forward.' },
        N: { title: 'Need', text: 'Exploring real operational challenges, objectives, and where your solution could meaningfully help.' },
        T: { title: 'Timeline', text: 'Clarifying expected evaluation horizons, upcoming initiatives, and appropriate next steps for engagement.' }
      },
      narration: 'Lead Qualification helps clarify real business context by exploring challenges, requirements, decision-making processes, timelines and budget considerations. BANT is a structured qualification framework, and every qualified prospect must satisfy the agreed qualification criteria.'
    },
    {
      id: 'appointment-setting',
      num: '06',
      title: 'Appointment Setting',
      short: 'Turn meaningful conversations into scheduled meetings with genuine commercial context.',
      full: 'Appointment Setting is the culmination of research, outreach, and thoughtful qualification. We facilitate focused meetings between your team and prospective customers where both sides have a clear reason to connect, preparing concise context so your team steps into productive conversations.',
      points: ['Contextual Conversation Handoff', 'Calendar Coordination', 'Pre-Meeting Confirmation', 'Genuine Reason to Connect'],
      image: 'assets/images/photos/appointment.jpg',
      prominent: true,
      narration: 'We facilitate relevant business conversations between your team and prospective customers. Our focus is on understanding business requirements and creating meetings where there is a genuine reason to connect.'
    },
    {
      id: 'webinar-programme',
      num: '07',
      title: 'Webinar Attendee Generation Programme',
      short: 'Research, invite, confirm, and nurture relevant executive audiences for virtual events.',
      full: 'Strong webinars depend on having the right audience in the room. Our programme supports audience profile research, targeted invitations, registration generation, structured pre-event follow-ups, and clean attendee database management without sacrificing relevance for volume.',
      points: ['Audience Research & Profiling', 'Targeted Invitation Outreach', 'Registration Generation', 'Structured Pre-Event Follow-Ups & Reminders'],
      image: 'assets/images/photos/webinar.jpg',
      narration: 'Our Webinar Attendee Generation Programme covers audience research, targeted invitations, registration generation, structured pre-event follow-ups and attendee database management.'
    },
    {
      id: 'survey-research',
      num: '08',
      title: 'B2B Survey & Market Research Campaigns',
      short: 'Gather structured feedback on markets, product perceptions, and buying behaviour.',
      full: 'We help organisations hear directly from relevant B2B professionals. By identifying suitable respondent profiles, executing targeted survey outreach, and collecting structured feedback, we consolidate clear insights covering market understanding, product perceptions, customer needs, and buying behaviour.',
      points: ['Respondent Profile Identification', 'Targeted Survey Outreach', 'Product & Market Perceptions', 'Consolidated Response Reporting'],
      image: 'assets/images/photos/survey.jpg',
      narration: 'B2B Survey and Market Research Campaigns identify relevant respondents, gather structured feedback and deliver consolidated reporting on market understanding, perceptions and buying behaviour.'
    }
  ],

  /* ------------------------------------------------------------------------
     6-Stage Our Approach Journey
     ------------------------------------------------------------------------ */
  approachStages: [
    {
      num: '01',
      title: 'Understanding Your Business',
      short: 'Aligning with your solutions, positioning, and commercial objectives first.',
      full: 'Every engagement begins by listening. We take time to understand what your business builds, the challenges your solutions solve, how you prefer to communicate, and what a meaningful opportunity looks like for your team.',
      image: 'assets/images/photos/philosophy.jpg',
      narration: 'Stage one: Understanding your business. We begin by learning your solutions, positioning and commercial objectives before any market outreach begins.'
    },
    {
      num: '02',
      title: 'Identifying the Right Audience',
      short: 'Mapping relevant organisations, industries, and decision-makers through research.',
      full: 'Using structured market and account research, we pinpoint the organisations and stakeholder roles most relevant to your offering, building a focused, purposeful audience rather than an indiscriminate contact list.',
      image: 'assets/images/photos/market-intel.jpg',
      narration: 'Stage two: Identifying the right audience. We research target organisations, structures and relevant decision-makers so every effort stays focused.'
    },
    {
      num: '03',
      title: 'Creating Awareness and Interest',
      short: 'Sharing relevant messaging that resonates with real buyer priorities.',
      full: 'With clear audience intelligence in place, we initiate thoughtful outreach and targeted content designed to spark genuine awareness and curiosity around the problems your solution helps address.',
      image: 'assets/images/photos/demand-gen.jpg',
      narration: 'Stage three: Creating awareness and interest. Thoughtful outreach and relevant content connect your message with real business priorities.'
    },
    {
      num: '04',
      title: 'Meaningful Prospect Conversations',
      short: 'Engaging decision-makers respectfully with informed, personalised dialogue.',
      full: 'Rather than reading generic scripts, we foster natural, two-way business conversations rooted in account preparation and professional courtesy, representing your brand with credibility.',
      image: 'assets/images/photos/bd-outreach.jpg',
      narration: 'Stage four: Meaningful prospect conversations. We engage decision-makers respectfully with informed, personalised business dialogue.'
    },
    {
      num: '05',
      title: 'Understanding Business Requirements',
      short: 'Exploring context, challenges, stakeholders, and timing thoughtfully.',
      full: 'During dialogue, we explore what matters to the prospective organisation, including existing challenges, evaluation context, key stakeholders, and relevant timelines, so both sides understand whether a deeper discussion makes sense.',
      image: 'assets/images/photos/qualification.jpg',
      narration: 'Stage five: Understanding business requirements. We clarify context, challenges, stakeholders and timing to assess genuine fit.'
    },
    {
      num: '06',
      title: 'Facilitating the Next Step',
      short: 'Coordinating relevant meetings and sharing clear visibility into outcomes.',
      full: 'When mutual relevance is clear, we coordinate the next step, scheduling a well-briefed business meeting or delivering structured feedback and transparent activity updates so your team stays completely informed.',
      image: 'assets/images/photos/appointment.jpg',
      narration: 'Stage six: Facilitating the next step. We schedule well-briefed meetings and maintain complete visibility into every campaign activity and outcome.'
    }
  ],

  /* ------------------------------------------------------------------------
     Transparency / Campaign Tracker Narration
     ------------------------------------------------------------------------ */
  transparencyNarration: 'We believe every client deserves visibility into the work being undertaken on their behalf. Our campaign reporting approach provides clear insight into outreach activity, prospect engagement, qualification outcomes, follow-ups and appointments.',

  /* ------------------------------------------------------------------------
     Industries (Technology Businesses)
     ------------------------------------------------------------------------ */
  industries: [
    {
      title: 'Software & SaaS Companies',
      desc: 'Connecting B2B software innovators with relevant technology buyers and operational leaders.',
      image: 'assets/images/industries/saas-light.jpg'
    },
    {
      title: 'IT Services & Consulting',
      desc: 'Supporting advisory and implementation firms with research-led enterprise engagement.',
      image: 'assets/images/photos/bd-outreach.jpg'
    },
    {
      title: 'Enterprise Technology',
      desc: 'Facilitating informed stakeholder conversations across complex enterprise organisations.',
      image: 'assets/images/industries/enterprise-tech.jpg'
    },
    {
      title: 'Cloud & Infrastructure',
      desc: 'Engaging infrastructure, platform, and architecture decision-makers thoughtfully.',
      image: 'assets/images/industries/cloud.jpg'
    },
    {
      title: 'Cybersecurity',
      desc: 'Precision outreach built around risk context, governance, and trust.',
      image: 'assets/images/industries/cybersecurity.jpg'
    },
    {
      title: 'Digital Transformation',
      desc: 'Connecting transformation partners with organisations modernising core systems.',
      image: 'assets/images/industries/digital-transform-light.jpg'
    },
    {
      title: 'Emerging Technology Startups',
      desc: 'Helping growing startups validate markets and open early enterprise dialogues.',
      image: 'assets/images/photos/demand-gen.jpg'
    },
    {
      title: 'Technology Products & Solutions',
      desc: 'Structured awareness and opportunity generation across hardware and software ecosystems.',
      image: 'assets/images/industries/tech-products.jpg'
    }
  ],

  /* ------------------------------------------------------------------------
     Technology, AI & Proposed Digital Marketing Services
     ------------------------------------------------------------------------ */
  techServices: [
    { id: 'corporate-web', num: '01', title: 'Corporate Website Development', desc: 'Responsive, high-craft digital foundations built for enterprise credibility.', visual: 'web' },
    { id: 'web-apps', num: '02', title: 'Web Application Development', desc: 'Interactive browser-based business applications tailored to operational workflows.', visual: 'webapp' },
    { id: 'mobile-apps', num: '03', title: 'Mobile Application Development', desc: 'Sleek cross-platform and native-feel mobile experiences for modern teams.', visual: 'mobile' },
    { id: 'business-portals', num: '04', title: 'Custom Business Portals', desc: 'Structured client and partner portals designed around clear access and usability.', visual: 'portal' },
    { id: 'dashboards', num: '05', title: 'Dashboards & Reporting Systems', desc: 'Visual reporting interfaces turning operational data into clear daily visibility.', visual: 'dashboard' },
    { id: 'ai-integration', num: '06', title: 'AI Integration', desc: 'Connecting intelligent AI capabilities smoothly into existing software ecosystems.', visual: 'ai' },
    { id: 'ai-automation', num: '07', title: 'AI-Powered Business Automation', desc: 'Transforming repetitive manual steps into reliable automated digital workflows.', visual: 'automation' },
    { id: 'custom-software', num: '08', title: 'Custom Software Development', desc: 'Purpose-built software systems engineered around distinct business requirements.', visual: 'software' },
    { id: 'api-integration', num: '09', title: 'API & Third-Party Integrations', desc: 'Reliable data bridges connecting disparate tools into one cohesive stack.', visual: 'api' },
    { id: 'web-optimization', num: '10', title: 'Website Optimization & Enhancement', desc: 'Refining speed, responsiveness, structure, and modern user experience.', visual: 'optimize' }
  ],

  digitalMarketingProposed: [
    { title: 'Google Ads', desc: 'Targeted search campaigns structured around commercial intent.' },
    { title: 'Pay-Per-Click Advertising', desc: 'Focused paid acquisition concepts managed with transparent reporting.' },
    { title: 'Banner & Display Advertising', desc: 'Visual brand visibility across relevant digital placements.' },
    { title: 'Landing Page Development', desc: 'Conversion-focused campaign pages aligned with brand storytelling.' },
    { title: 'Search Engine Optimization', desc: 'Technical structure and content foundations supporting organic discovery.' },
    { title: 'Campaign Analytics', desc: 'Clear measurement frameworks linking activity to real audience signals.' },
    { title: 'Conversion Tracking', desc: 'Structured event tracking configured responsibly with privacy consent.' }
  ],

  /* ------------------------------------------------------------------------
     Legal Content (Customer-facing Policies)
     Official 15-section client-provided Privacy Policy & Section 11 Cookie Policy.
     ------------------------------------------------------------------------ */
  legalDrafts: {
    privacy: {
      title: 'Privacy Policy',
      body: `<h4>1) Introduction:</h4>
        <p>At LEADPLAY, we believe that meaningful business relationships are built on trust, transparency and responsible communication.</p>
        <p>We are committed to respecting individual privacy and protecting the personal and professional information that we handle in the course of our business operations.</p>
        <p>This Privacy Policy explains how LEADPLAY collects, uses, processes, stores, shares and protects information in connection with our website, business operations and professional services, including B2B lead generation, demand generation, email marketing, telemarketing, market research, prospect identification and appointment setting.</p>
        <p>This policy applies to our website visitors, clients, prospective clients, business contacts and individuals whose professional information may be processed as part of client directed campaigns.</p>

        <h4>2. Information We Collect</h4>
        <p>Depending on the nature of your interaction with LEADPLAY, we may collect or process the following categories of information.</p>
        <h5>A. Client and Business Information</h5>
        <p>Information relating to our clients, prospective clients and business representatives, including:</p>
        <ul>
          <li>Names and professional designations.</li>
          <li>Company names and business details.</li>
          <li>Business email addresses and telephone numbers.</li>
          <li>Business correspondence and communication records.</li>
          <li>Service requirements, campaign instructions and project related information.</li>
          <li>Billing and invoicing details.</li>
        </ul>
        <h5>B. Professional and Prospect Information</h5>
        <p>As part of our B2B lead generation and market research services, we may process relevant professional information relating to business representatives and decision makers, including:</p>
        <ul>
          <li>Names and professional designations.</li>
          <li>Job titles, departments and seniority levels.</li>
          <li>Company names, industry classifications and business locations.</li>
          <li>Professional email addresses and business telephone numbers.</li>
          <li>Publicly available professional profiles and business information.</li>
          <li>Business requirements, areas of interest and campaign engagement information.</li>
        </ul>
        <p>We seek to limit the information processed to details relevant to the business purpose and scope of the respective campaign.</p>
        <h5>C. Website and Technical Information</h5>
        <p>When individuals visit our website, certain technical information may be collected, including IP addresses, browser types, device information, website usage data and cookie related information, where applicable.</p>

        <h4>3. How We Collect Information</h4>
        <p>LEADPLAY may collect or process information through various sources and methods including:</p>
        <ul>
          <li>Direct enquiries and communications.</li>
          <li>Website enquiry forms and business contact submissions.</li>
          <li>Publicly available business directories and professional sources.</li>
          <li>Market research and industry databases.</li>
          <li>Information and campaign requirements provided by our clients.</li>
          <li>Third party business research and data service providers.</li>
          <li>Email interactions and telemarketing engagements.</li>
        </ul>
        <p>We make reasonable efforts to ensure that information used in our activities is relevant to the intended business purpose and handled in accordance with applicable privacy and data protection requirements.</p>

        <h4>4. How We Use Information</h4>
        <p>Information collected or processed by LEADPLAY may be used for the following purposes:</p>
        <ul>
          <li>Delivering B2B lead generation and demand generation services.</li>
          <li>Identifying relevant businesses and decision makers.</li>
          <li>Conducting market research and prospect identification.</li>
          <li>Initiating relevant professional conversations through email and telephone.</li>
          <li>Understanding business requirements and assessing potential interest.</li>
          <li>Supporting lead qualification and sales development activities.</li>
          <li>Facilitating introductions and business appointments.</li>
          <li>Managing client relationships and service delivery.</li>
          <li>Responding to business enquiries.</li>
          <li>Maintaining operational, contractual and financial records.</li>
          <li>Improving our website, services and internal processes.</li>
          <li>Complying with applicable legal and regulatory requirements.</li>
        </ul>
        <p>We aim to process information only for specified and legitimate business purposes, subject to applicable law.</p>

        <h4>5. Client Directed Lead Generation and Data Processing</h4>
        <p>LEADPLAY operates exclusively as a B2B lead and demand generation service provider working on behalf of its clients.</p>
        <p>Our services are designed to help businesses identify relevant prospects, engage with decision makers and facilitate meaningful business conversations through email marketing, telemarketing and other agreed outreach activities.</p>
        <p>We do not independently sell, rent, distribute or commercially exploit prospect databases or lead information generated through client campaigns.</p>
        <p>Information processed through our lead generation activities is used for delivering the agreed services to the respective client, in accordance with the campaign requirements, contractual arrangements and applicable legal obligations.</p>
        <p>Depending on the nature of the engagement, LEADPLAY may:</p>
        <ul>
          <li>Conduct market research and identify relevant businesses.</li>
          <li>Research and identify appropriate business decision makers.</li>
          <li>Process relevant professional contact information.</li>
          <li>Initiate business communications through email and telephone.</li>
          <li>Understand and qualify business requirements.</li>
          <li>Record relevant campaign interactions and expressions of interest.</li>
          <li>Facilitate introductions and appointments between prospective customers and our clients.</li>
        </ul>
        <p>We do not use client campaign data to independently build, market or commercially distribute prospect databases for unrelated third parties.</p>
        <p>Where LEADPLAY processes personal information on behalf of a client, the processing will be governed by the applicable service agreement, documented client instructions and relevant data protection obligations.</p>

        <h4>6. Email Marketing and Telemarketing</h4>
        <p>Email marketing and telemarketing are two of the primary channels through which LEADPLAY delivers its B2B lead and demand generation services.</p>
        <p>Our outreach activities are intended to facilitate relevant professional and business to business conversations.</p>
        <p>Depending on the campaign requirements and applicable legal permissions, we may:</p>
        <ul>
          <li>Introduce relevant business products, services and solutions.</li>
          <li>Share information that may be relevant to a prospect's professional responsibilities or business requirements.</li>
          <li>Initiate conversations with appropriate business representatives.</li>
          <li>Understand business challenges and areas of interest.</li>
          <li>Assess potential interest in a client's products or services.</li>
          <li>Facilitate business meetings and appointments where appropriate.</li>
        </ul>
        <p>We aim to ensure that our communication activities are relevant, professional and aligned with applicable privacy, electronic communication, anti spam and telecommunications regulations.</p>
        <p>We respect individual communication preferences. Individuals who do not wish to receive further communications may request to opt out through the communication received or by contacting LEADPLAY directly.</p>
        <p>Where applicable, we take reasonable steps to honour opt out requests and maintain suppression records to prevent further unwanted communications.</p>
        <p>For telemarketing activities in India, applicable TRAI commercial communication requirements, including relevant registration, consent, preference and Do Not Disturb requirements, will be taken into consideration.</p>

        <h4>7. Client Responsibilities and Information Sharing</h4>
        <p>LEADPLAY works in collaboration with its clients to deliver agreed lead generation and demand generation programmes.</p>
        <p>Our clients are responsible for ensuring that their campaign objectives, instructions, intended use of prospect information and subsequent marketing activities comply with applicable laws and regulations.</p>
        <p>Where LEADPLAY processes personal information on behalf of a client, the respective client may determine the purpose and manner of processing, subject to the applicable legal framework and contractual arrangements.</p>
        <p>Information relating to qualified leads, prospect interactions, business requirements and campaign outcomes may be shared with the respective client strictly for the delivery of the agreed services.</p>
        <p>LEADPLAY does not disclose client campaign information to unrelated third parties for their independent marketing or commercial use.</p>
        <p>We may also share limited information with authorised technology providers, CRM platforms, email service providers, telecommunications partners and other service providers where necessary to support our business operations and deliver our services.</p>
        <p>Such sharing is limited to the relevant operational requirements and subject to appropriate contractual and confidentiality safeguards.</p>

        <h4>8. Data Storage, Security and Confidentiality</h4>
        <p>LEADPLAY takes reasonable technical and organisational measures to safeguard information against unauthorised access, disclosure, alteration, loss or misuse.</p>
        <p>These measures may include:</p>
        <ul>
          <li>Restricted access to information based on business requirements.</li>
          <li>Appropriate access controls and account security.</li>
          <li>Secure systems and data handling practices.</li>
          <li>Confidentiality obligations for relevant personnel and service providers.</li>
          <li>Reasonable safeguards when transferring or sharing information.</li>
        </ul>
        <p>We expect our personnel, contractors and authorised service providers to handle information responsibly and maintain appropriate confidentiality.</p>
        <p>While we make reasonable efforts to protect information, no electronic storage or transmission system can be guaranteed to be completely secure.</p>

        <h4>9. Data Retention and Deletion</h4>
        <p>LEADPLAY retains information only for as long as reasonably necessary to fulfil the purpose for which it was collected or processed, deliver agreed services, comply with contractual and legal obligations, maintain relevant business records and resolve disputes.</p>
        <p>For client directed campaigns, retention and deletion of prospect information will be governed by the applicable service agreement, client instructions and legal requirements.</p>
        <p>Where information is no longer required, we take reasonable steps to delete, anonymise or securely dispose of it, subject to applicable legal and operational requirements.</p>
        <p>Where necessary, limited suppression records may be retained to honour opt out requests and prevent individuals from receiving further unwanted communications.</p>

        <h4>10. Individual Privacy Rights and Requests</h4>
        <p>LEADPLAY respects the rights of individuals concerning their personal information.</p>
        <p>Subject to applicable laws, individuals may request:</p>
        <ul>
          <li>Access to information concerning their personal data.</li>
          <li>Correction or updating of inaccurate information.</li>
          <li>Deletion of personal information where applicable.</li>
          <li>Withdrawal of consent where processing is based on consent.</li>
          <li>Opt-out from further marketing or business communications.</li>
          <li>Information or clarification regarding the processing of their personal information.</li>
          <li>Assistance in raising privacy related concerns or complaints.</li>
        </ul>
        <p>Individuals may submit privacy related requests using the contact details provided in this policy.</p>
        <p>Where information is processed on behalf of a client, LEADPLAY may coordinate the request with the relevant client, where appropriate, to ensure that it is addressed by the responsible party.</p>
        <p>We will review and respond to requests in accordance with applicable legal requirements.</p>

        <h4>11. Cookies and Third-Party Services</h4>
        <p>Our website may use cookies and similar technologies to improve website functionality, understand visitor behaviour, analyse website traffic and enhance user experience.</p>
        <p>We may use third party services for website hosting, analytics, communication, security and business operations.</p>
        <p>These third party service providers may have their own privacy policies and data handling practices.</p>
        <p>Visitors are encouraged to review the applicable privacy policies of third party websites and services they access.</p>

        <h4>12. International Data Processing</h4>
        <p>LEADPLAY may provide services to clients and businesses located in India and other international markets.</p>
        <p>In connection with our business operations and service delivery, information may be processed or stored in locations outside the country in which it was originally collected.</p>
        <p>Any such processing or transfer will be subject to applicable data protection laws, contractual obligations and relevant safeguards.</p>

        <h4>13. Legal and Regulatory Compliance</h4>
        <p>LEADPLAY is committed to conducting its business in accordance with applicable privacy, data protection, electronic communication, marketing and telecommunications laws and regulations.</p>
        <p>Our data handling practices are intended to align with applicable Indian data protection requirements, including the Digital Personal Data Protection Act, 2023 and the Digital Personal Data Protection Rules, 2025, as and when their respective provisions become applicable.</p>
        <p>Where our services involve international clients or campaigns, we will take into consideration relevant data protection and communication requirements applicable to those jurisdictions.</p>

        <h4>14. Changes to This Privacy Policy</h4>
        <p>LEADPLAY reserves the right to update or modify this Privacy Policy from time to time to reflect changes in our business operations, technology, legal requirements or data protection practices.</p>
        <p>Any updated version will be published on our website along with the revised effective date.</p>
        <p>We encourage visitors, clients and other relevant individuals to review this policy periodically.</p>

        <h4>15. Contact Us</h4>
        <p>If you have any questions, concerns, requests or complaints relating to this Privacy Policy or the way LEADPLAY handles personal information, please contact us using the details below.</p>
        <div class="lp-policy-contact-details">
          <p><strong>Company:</strong> LEADPLAY</p>
          <p><strong>Email:</strong> <span data-lp-privacy-email></span></p>
          <p><strong>Website:</strong> <span data-lp-privacy-website></span></p>
          <p><strong>Registered Office:</strong> <span data-lp-privacy-address></span></p>
        </div>
        <p>We are committed to addressing privacy related concerns in a responsible, transparent and timely manner.</p>`
    },
    cookies: {
      title: 'Cookie Policy',
      body: `<p>Our website may use cookies and similar technologies to improve website functionality, understand visitor behaviour, analyse website traffic and enhance user experience.</p>
        <p>We may use third party services for website hosting, analytics, communication, security and business operations.</p>
        <p>These third party service providers may have their own privacy policies and data handling practices.</p>
        <p>Visitors are encouraged to review the applicable privacy policies of third party websites and services they access.</p>
        <hr class="lp-policy-divider">
        <h4>Additional Information About This Website</h4>
        <p>The details below describe the technical behaviour currently active on this website:</p>
        <ul>
          <li><strong>Cookies and tracking:</strong> This website does not currently set advertising cookies, remarketing tags, or third-party analytics tracking scripts.</li>
          <li><strong>Browser preference storage:</strong> If you choose whether to enable or mute optional voice narration, your browser stores that preference locally so it is remembered on future visits. This storage supports site functionality only and is not used to track visitors across other websites.</li>
          <li><strong>External font services:</strong> Typography files are requested from Google Fonts to render text consistently across modern browsers and devices.</li>
          <li><strong>Managing your preferences:</strong> You can clear saved site preferences or restrict cookies and browser storage at any time through your browser settings. If optional analytics or non-essential cookies are introduced in the future, this policy will be updated and appropriate consent controls will be provided before activation.</li>
        </ul>`
    }
  }
};
