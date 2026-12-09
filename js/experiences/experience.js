// const template_experience = {
//   id: "",
//   title: "",
//   subtitle: "",
//   org: "",
//   type: "",
//   start_month: 0,
//   start_year: 0,
//   end_month: 0, (null if ongoing)
//   end_year: 0, (null if ongoing)
//   information: "",
//   cover_image: "",
//   images: [],
//   can_preview_video: false,
//   preview_video: "",
//   can_demo: false,
//   preview_demo: "",
//   have_doc: false,
//   doc_type: "", (pdf | article | "")
//   preview_doc: "",
//   learn: "",
//   contribution: "",
//   github: ""
// };

export const experiences = [
  {
    id: "cucm-reward-2025",
    title: "CUCM Reward 2025",
    subtitle: "Frontend",
    org: "ISD, Chulalongkorn University",
    type: "Web Development",
    start_month: 10,
    start_year: 2025,
    end_month: 12,
    end_year: 2025,
    information: `<b>This is the project from ISD (Information System Development), Chulalongkorn University.
    <br>This project started in October 2025 and finished in December 2025.</b>
    <br><br>
    This project is about building a reward-based web application for CUCM (Chula Chiangmai) Camp 2025,
    designed to encourage interaction between participants and staff through
    gifting, coin transactions, and event-based activities.
    <br><br>
    The system supports four roles: <b>Participant</b>, <b>Staff</b>, 
    <b>Moderator</b>, and <b>Admin</b>. Each role has clearly defined permissions
    and access scopes to ensure proper control, fairness, and system stability.
    <br><br>
    Participants and staff can log in using a username and a 6-digit PIN.
    After logging in, users can answer a one-time secret question, which is later
    used as a validation mechanism for sending gifts between users.
    This answer can only be reset by an Admin.
    <br><br>
    The core features for <b>Participant</b> and <b>Staff</b> include:
    <dd>
      1. Viewing personal information such as name, nickname, and school.
    </dd>
    <dd>
      2. Sending gifts to other users by correctly answering the recipient’s secret question.
      Each user has a limited number of gift attempts per hour and cannot send gifts
      to the same person more than once per reset cycle.
    </dd>
    <dd>
      3. Receiving coins from gifts and redeeming event codes to earn additional coins.
    </dd>
    <dd>
      4. Using coins to support the central staff team or purchase tickets
      for prize draws.
    </dd>
    <dd>
      5. Viewing transaction history including coin earnings, coin usage,
      and gifting records.
    </dd>
    <dd>
      6. Competing on a leaderboard that can be filtered by role or viewed overall.
    </dd>
    <br>
    For <b>Moderator</b>, the system provides tools to create events and manage
    active redeem codes for participants.
    <br><br>
    And for <b>Admin</b>, the system includes advanced management features such as
    toggling system access by role, resetting user secret answers,
    adjusting coin balances, configuring ticket prices,
    managing events, and exporting ticket purchase data in CSV format
    for prize drawing.
  `,
    cover_image: "assets/img/experience/cucm-isd-2025/cover.webp",
    images: [
      "assets/img/experience/cucm-isd-2025/content01.webp",
      "assets/img/experience/cucm-isd-2025/content02.webp",
      "assets/img/experience/cucm-isd-2025/content03.webp",
      "assets/img/experience/cucm-isd-2025/content04.webp",
      "assets/img/experience/cucm-isd-2025/content05.webp",
      "assets/img/experience/cucm-isd-2025/content06.webp",
      "assets/img/experience/cucm-isd-2025/content07.webp",
      "assets/img/experience/cucm-isd-2025/content08.webp",
      "assets/img/experience/cucm-isd-2025/content09.webp",
      "assets/img/experience/cucm-isd-2025/content10.webp",
      "assets/img/experience/cucm-isd-2025/content11.webp",
      "assets/img/experience/cucm-isd-2025/content12.webp",
      "assets/img/experience/cucm-isd-2025/content13.webp",
      "assets/img/experience/cucm-isd-2025/content14.webp",
      "assets/img/experience/cucm-isd-2025/content15.webp",
      "assets/img/experience/cucm-isd-2025/content16.webp",
      "assets/img/experience/cucm-isd-2025/content17.webp",
      "assets/img/experience/cucm-isd-2025/content18.webp",
      "assets/img/experience/cucm-isd-2025/content19.webp",
      "assets/img/experience/cucm-isd-2025/content20.webp",
      "assets/img/experience/cucm-isd-2025/content21.webp",
      "assets/img/experience/cucm-isd-2025/content22.webp",
      "assets/img/experience/cucm-isd-2025/content23.webp",
    ],
    can_preview_video: false,
    preview_video: "",
    can_demo: false,
    preview_demo: "",
    have_doc: false,
    doc_type: "",
    preview_doc: "",
    learn: `There are 3 key takeaways I gained from participating in this project.
    <br><br>
    <dd>
      1. <b>Taking the role of Senior Frontend Developer in a real project.</b>
      <br>
      This was my first time acting as a Senior Frontend Developer,
      where I was responsible for planning frontend features,
      dividing tasks among team members, and ensuring overall progress.
    </dd>
    <br>
    <dd>
      2. <b>Managing code quality and team collaboration.</b>
      <br>
      I regularly reviewed pull requests, checked code consistency,
      verified feature correctness, and merged code to ensure that
      all parts worked together smoothly within the system.
    </dd>
    <br>
    <dd>
      3. <b>Designing frontend architecture for complex business logic.</b>
      <br>
      I gained experience in structuring frontend logic to support
      real-world constraints such as role-based permissions,
      limited actions, cooldown resets, and one-time access flows.
    </dd>
  `,
    contribution: `<b>The parts I contributed to this project are as follows.</b>
    <br><br>
    <dd>
      1. As a <b>Senior Frontend Developer</b>, I planned the overall frontend feature set,
      defined workflows for each user role, and divided tasks among frontend team members
      while tracking progress throughout the development period.
    </dd>
    <br>
    <dd>
      2. I was responsible for <b>Participant and Staff features</b>,
      including dashboards, gifting workflow, redeem code flow,
      coin usage, ticket purchasing, transaction history,
      and leaderboard logic.
    </dd>
    <br>
    <dd>
      3. I reviewed, tested, and merged frontend code from team members,
      ensuring consistency in coding style, correctness of logic,
      and smooth integration with backend APIs.
    </dd>
    <br>
    <dd>
      4. I implemented the <b>authentication flow</b> using username and 6-digit PIN,
      including role-based access control and post-login redirection.
    </dd>
  `,
    github: "",
  },
  {
    id: "chula-openhouse-2025",
    title: "Chula Openhouse 2025",
    subtitle: "Frontend",
    org: "ISD, Chulalongkorn University",
    type: "Web Development",
    start_month: 2,
    start_year: 2025,
    end_month: 4,
    end_year: 2025,
    information: `<b>This is the project from ISD (Information System Development), Chulalongkorn University.
      <br>This project started in February 2025 and finished in April 2025.</b>
      <br><br>This project is about building a website that helps people register for Chulalongkorn University's Open House 2025 
      and also share information from each faculty in the university.
      <br><br>This project mainly focuses on mobile users, since a Line Official Account has been set up 
      as a way to chat with users and provide easy access to the website.
      <br><br>This project contributes to many parts.
      <dd>1. <b>LandingPage</b> which is the first page. It includes announcement popups, 
      promotional images from each faculty, a space for the university’s live streams,
       FAQs, Sponsors and more.</dd>
      <dd>2. <b>RegisterPage</b> where users can register and log in to the system.</dd>
      <dd>3. <b>AccountPage</b> which displays user's information. It is also the entry to get a certification.</dd>
      <dd>4. <b>NavigationPage</b> which shows the location of each faculty, nearby facilities, 
      and directions for getting from one faculty to another.</dd>
      <dd>5. <b>EventPage</b> which shows the events in the university.</dd>
      <dd>6. <b>FacultyPage</b> which shows each faculty's detail.</dd>
      <dd>7. <b>WorkshopPage</b> which shows workshops from each faculty.</dd>
      <dd>8. <b>PickYourFlowerPage</b> which is a horoscope page with a lucky flower theme.
      Users can share their results to bring good vibes and positivity to themselves.</dd>

      <br>Furthermore, there is an <b>Admin Section</b> where only admins of this event can access.
      It shows the permissions of each person managing the event, 
      along with the faculty they're responsible for. 
      Admins can add or remove staff/admin members and change their access rights between Staff or Admin.

      <br><br>Lastly, there's <b>Feedback Section</b> to collect the feedbacks from the participants.
      `,
    cover_image: "assets/img/experience/openhouse-cu-isd-2025/cover.webp",
    images: [
      "assets/img/experience/openhouse-cu-isd-2025/content01.webp",
      "assets/img/experience/openhouse-cu-isd-2025/content02.webp",
      "assets/img/experience/openhouse-cu-isd-2025/content03.webp",
      "assets/img/experience/openhouse-cu-isd-2025/content04.webp",
      "assets/img/experience/openhouse-cu-isd-2025/content05.webp",
      "assets/img/experience/openhouse-cu-isd-2025/content06.webp",
      "assets/img/experience/openhouse-cu-isd-2025/content07.webp",
      "assets/img/experience/openhouse-cu-isd-2025/content08.webp",
      "assets/img/experience/openhouse-cu-isd-2025/content09.webp",
    ],
    can_preview_video: false,
    preview_video: "",
    can_demo: false,
    preview_demo: "",
    have_doc: false,
    doc_type: "",
    preview_doc: "",
    learn: `There are 2 things I can learn by participating in this project.
      <br><br>
      <dd>
        1. <b>This is my first real-world project using Next.js.</b>
        <br>
        Even though I had used React before and was somewhat familiar with Next.js, 
        this was my first time using Next.js seriously in a real project. 
        So I had to spend my free time learning how to use it more fluently.
      </dd>
      <br>
      <dd>
        2. <b>I have to work in the team where team members know each other.</b>
        <br>
        This was my first project working with ISD, and most of the team members already knew 
        each other and had worked together before. It was quite a challenge for me to keep up 
        and not slow down the progress. So I followed team's assignments and instructions, 
        tried to do as much as I could on my own and 
        observed the coding style from other ISD projects. That helped me understand how 
        the team writes code and allowed me to adapt and fit the team.
      </dd>
      `,
    contribution: `<b>The parts I contributed to this project are as follows...</b>
      <br><br>
      <dd>
        1. In <b>LandingPage</b>, I built the entire UI based on the Figma design and 
        added features to match the project requirements-for example, 
        a function to disable the registration button, which only becomes active when the registration date arrives.
      </dd>
      <br>
      <dd>
        2. In <b>NavigationPage</b>, I built the entire UI based on the Figma design with no special features.
      </dd>
      <br>
      <dd>
        3. In <b>Admin Section</b>, I built both the entry and the main pages based on the Figma design 
        and added features  to match the project requirements-for example, 
        a functions to switch role between "Staff" and "Admin" 
        and a function to add or delete users.
      </dd>
      <br>
      <dd>
        4. In <b>Feedback Section</b>, I built the entry page based on the Figma design.
      </dd>
      `,
    github: "",
  },
  {
    id: "chula-openhouse-2026",
    title: "Chula Openhouse 2026",
    subtitle: "Frontend",
    org: "ISD, Chulalongkorn University",
    type: "Web Development",
    start_month: 1,
    start_year: 2026,
    end_month: 4,
    end_year: 2026,
    information: `<b>This is the project from ISD (Information System Development), Chulalongkorn University.
      <br>This project started in January 2026 and finished in April 2026.</b>
      <br><br>This project is about building a website that helps people register for Chulalongkorn University's Open House 2026, shares information from each faculty in the university, 
      and includes a minigame called Missing Pieces where people can collect and exchange pieces to connect with others.
      <br><br>This project contributes to many parts.
      <dd>1. <b>Landing Page</b> which is the first page. It includes announcement popups, 
      promotional images from each faculty, a space for the university’s live streams,
       FAQs, Sponsors and more.</dd>
      <dd>2. <b>Register Page</b> where users can register and log in to the system via Google Account.</dd>
      <dd>3. <b>Ticket Page</b> which displays the user's information, allows users to register, and provides access to the evaluation form.</dd>
      <dd>4. <b>Faculty Page</b> which shows each faculty's detail.</dd>
      <dd>5. <b>Workshop Page</b> which shows workshops from each faculty.</dd>
      <dd>6. <b>Merchandise Page</b> which shows official event merchandise and allows users to view product details and purchase information.</dd>
      <dd>7. <b>Missing Pieces Page</b> which is the minigame of this website. 
      Users can enter codes to exchange faculty pieces with friends and collect 
      all 20 faculties. The page also includes personal statistics and allows users 
      to share their collected pieces and overall progress with others.</dd> 
      <br>Furthermore, there is a <b>Staff Section</b> that can only be accessed by registered staff members of the event to scan participants' QR codes for check-in.
      <br><br>Lastly, there is a <b>Evaluation form</b> to collect feedback from participants, with a certificate provided for high school users in return.
      `,
    cover_image: "assets/img/experience/openhouse-cu-isd-2026/cover.webp",
    images: [
      "assets/img/experience/openhouse-cu-isd-2026/content01.webp",
      "assets/img/experience/openhouse-cu-isd-2026/content02.webp",
      "assets/img/experience/openhouse-cu-isd-2026/content03.webp",
      "assets/img/experience/openhouse-cu-isd-2026/content04.webp",
      "assets/img/experience/openhouse-cu-isd-2026/content05.webp",
      "assets/img/experience/openhouse-cu-isd-2026/content06.webp",
      "assets/img/experience/openhouse-cu-isd-2026/content07.webp",
      "assets/img/experience/openhouse-cu-isd-2026/content08.webp",
      "assets/img/experience/openhouse-cu-isd-2026/content09.webp",
      "assets/img/experience/openhouse-cu-isd-2026/content10.webp",
      "assets/img/experience/openhouse-cu-isd-2026/content11.webp",
      "assets/img/experience/openhouse-cu-isd-2026/content12.webp",
      "assets/img/experience/openhouse-cu-isd-2026/content13.webp",
      "assets/img/experience/openhouse-cu-isd-2026/content14.webp",
      "assets/img/experience/openhouse-cu-isd-2026/content15.webp",
      "assets/img/experience/openhouse-cu-isd-2026/content16.webp",
      "assets/img/experience/openhouse-cu-isd-2026/content17.webp",
      "assets/img/experience/openhouse-cu-isd-2026/content18.webp",
      "assets/img/experience/openhouse-cu-isd-2026/content19.webp",
      "assets/img/experience/openhouse-cu-isd-2026/content20.webp",
    ],
    can_preview_video: false,
    preview_video: "",
    can_demo: false,
    preview_demo: "",
    have_doc: false,
    doc_type: "",
    preview_doc: "",
    learn: `There are 2 things I can learn by participating in this project.
      <br><br>
      <dd>
        1. <b>Taking the role of Senior Frontend Developer in a large-scale project.</b>
        <br>
        This was my first time acting as a Senior Frontend Developer in a project
        that served over 50,000 users. I was responsible for planning the frontend
        feature set, dividing tasks among team members, reviewing code, and ensuring
        overall progress. It taught me how to think beyond just writing code -
        I had to consider the team's workflow, code consistency, and the impact
        of every decision on a system used by a large number of real users.
      </dd>
      <br>
      <dd>
        2. <b>Building an automated certificate delivery system from scratch.</b>
        <br>
        This was my first time independently building a standalone Python script
        outside of the main project. I learned how to generate personalized certificates
        by overlaying user data onto an image template, convert them into the proper format,
        and send them to thousands of recipients via email automatically.
        It gave me a broader perspective on how a complete system works end-to-end,
        not just the frontend side.
      </dd>
    `,
    contribution: `<b>The parts I contributed to this project are as follows...</b>
      <br><br>
      <dd>
        1. As a <b>Senior Frontend Developer</b> in a project serving over 50,000 users,
        I planned the overall frontend feature set, defined workflows for each section,
        and divided tasks among frontend team members while tracking progress throughout the development period.
      </dd>
      <br>
      <dd>
        2. I built a <b>Base Component Library</b> using React to ensure consistency across the project,
        making it easier for team members to build new features quickly and maintain a unified UI standard.
      </dd>
      <br>
      <dd>
        3. I was primarily responsible for the <b>Missing Pieces minigame</b>,
        including the page displaying each user's collected faculty pieces
        and the flow for entering codes to receive pieces from other participants.
      </dd>
      <br>
      <dd>
        4. I built the <b>Faculty</b> and <b>Workshop</b> pages to display
        detailed information about each faculty and their available workshops.
      </dd>
      <br>
      <dd>
        5. I developed the <b>Evaluation Form</b> page for collecting feedback from participants,
        and handled various detail improvements across other pages throughout the project.
      </dd>
      <br>
      <dd>
        6. I independently built a <b>Certificate Sender system</b> using Python,
        which automatically generates personalized certificates from a template
        and sends them to participants via email based on data from a CSV file.
        <a href="https://github.com/BadLuckZ/Project-Certificate-Sender" target="_blank" rel="noopener noreferrer"><b><u>Click</u></b></a> to view.
      </dd>
    `,
    github: "",
  },
  {
    id: "botnoi-turbo-platform",
    title: "Botnoi Turbo Platform",
    subtitle: "Frontend",
    org: "IBOTNOI",
    type: "Web Development",
    start_month: 5,
    start_year: 2025,
    end_month: 8,
    end_year: 2025,
    information: `<b>This project was from IBOTNOI COMPANY LIMITED as my first-time Frontend Dev Intern.
      <br>I worked on this project from May 2025 to August 2025.</b>
      <br><br>The goal was to make a website where users can turn text into speech easily and the website should 
      work well on phones and computers.
      <br><br>Users can upload a script, type their own text, or use AI to make a script. 
      They can pick different voices and languages. Furthermore, users can buy points by getting 
      packages or subscriptions. User's points are used to convert text to speech.
      <br><br>This website has the following main features:
      <dd>1. <b>Register and Login Popup</b> where users must sign up or log in before using the website. Login options: email, Google, or Line.</dd>
      <dd>2. <b>Input Section</b> where users can upload scripts, type text, or use AI to create blogs.</dd>
      <dd>3. <b>Blog Section</b> where users can see and manage their blogs, use points to convert text to speech, and download voices.</dd>
      <dd>4. <b>Model Selection</b> where users can choose the voice model for text-to-speech.</dd>
      <dd>5. <b>Payment Section</b> where users can buy points with packages or subscriptions.</dd>
      <dd>6. <b>Account Section</b> where users can see and edit their account info.</dd>
      <dd>7. <b>Subscription Section</b> where users can see and manage their subscriptions.</dd>
      <br>Every action shows a popup to tell users if it worked or not. With all of these features, 
      I believe the website is easy to use and helpful.
    `,
    cover_image: "assets/img/experience/botnoi-turbo-platform/cover.webp",
    images: [
      "assets/img/experience/botnoi-turbo-platform/content01.webp",
      "assets/img/experience/botnoi-turbo-platform/content02.webp",
      "assets/img/experience/botnoi-turbo-platform/content03.webp",
      "assets/img/experience/botnoi-turbo-platform/content04.webp",
      "assets/img/experience/botnoi-turbo-platform/content05.webp",
      "assets/img/experience/botnoi-turbo-platform/content06.webp",
      "assets/img/experience/botnoi-turbo-platform/content07.webp",
    ],
    can_preview_video: false,
    preview_video: "",
    can_demo: false,
    preview_demo: "",
    have_doc: false,
    doc_type: "",
    preview_doc: "",
    learn: `There are 3 things I can learn by participating in this project.
      <br><br>
      <dd>1. <b>This was my first time leading the frontend team.</b>
      <br>This was my first time as a Frontend Developer Intern, and my task was to guide my team and 
        share tasks. At first, I felt nervous because I wanted everything to go well, 
        but I learned how to communicate and help my team work together.
      </dd>
      <br>
      <dd>2. <b>I understood the importance of building and using global components.</b>
      <br>At first, I knew global components were useful, but I didn’t realize how important they were until I had to make 
        shared components for everyone. It was sometimes hard to keep the code clean and simple for others to use.
        When my teammates used my components and said it helped them, this made me more confident in my coding and teamwork skills.
      </dd>
      <br>
      <dd>3. <b>This was my first time reviewing and organizing project structure.</b>
      <br>As a leader of frontend team, one of the jobs is checking my team's code and 
        planning how the project should be organized. Sometimes it was hard to give feedback, 
        but I learned how important it is to keep the code simple and clear. 
        I feel more confident now about working in a team and leading a project.
      </dd>
      `,
    contribution: `<b>Here's my participation in this project (only about my coding part)</b>
    <br><br>
    <dd>1. <b>Responsive Design</b> My first task is creating a responsive layout using TailwindCSS. 
      I made sure the website looks good on all devices.
    </dd>
    <br>
    <dd>2. <b>Component Library</b> I created a library of reusable components using React. 
      This made it easier for my team to build new features quickly and maintain consistency 
      across the app.
    </dd>
    <br>
    <dd>3. <b>Input Section</b> I worked on this section to display the content inside the document 
      and make sure that users can split the content into multiple blogs correctly.
    </dd>
    <br>
    <dd>4. <b>Model Selection Section</b> I worked on this section to allow users to filter and select 
      different models for their content generation.
    </dd>
    <br>
    <dd>5. <b>Blog Section</b> I worked on this section to allow users to create and 
      manage their blogs. This involved playing speech from blog's content 
      and allowing users to edit the blog's content and download the voices.
    </dd>
    <br>
    <dd>6. <b>Payment Section</b> I worked on this section to display packages and subscriptions information from the backend.
    `,
    github: "",
  },
  {
    id: "cunex-quick-attend",
    title: "CUNEX Quick Attend",
    subtitle: "Fullstack",
    org: "CU NEX, Chulalongkorn University",
    type: "Web Development",
    start_month: 8,
    start_year: 2025,
    end_month: 7,
    end_year: 2026,
    information: `<b>This project was from CU NEX, Chulalongkorn University.
      <br>I worked on this project from August 2025 to July 2026.</b>
      <br><br>This project involves developing a <b>website integrated with CUNEX Authentication</b> -
      a centralized platform for managing and registering student activities and events
      at Chulalongkorn University, implementing both frontend and backend features.
      <br><br>The website supports multiple user roles and provides the following main features:
      <dd>1. <b>Activity History</b> where users can view their past activity participation records.</dd>
      <dd>2. <b>Activity Discovery</b> where users can browse available activities and events to join as a participant.</dd>
      <dd>3. <b>Event Creation, Editing, and Deletion</b> where users can create new events, becoming the
      <b>Owner</b> of that event, and manage its details afterward.</dd>
      <dd>4. <b>Role-Based Access Control</b> where Owners can assign <b>Managers</b> and <b>Staff</b>
      to their event, each with different permissions for managing and operating it.</dd>
      <dd>5. <b>QR Code-Based Attendee Registration</b> which allows Staff, Manager, and Owner roles to scan
      participants' QR codes for attendee registration and check-in.</dd>
      <dd>6. <b>CUNEX Authentication</b> where users log in using their CUNEX university account
      for secure and unified access to the platform.</dd>
      <dd>7. <b>Analytics Dashboard</b> providing Staff, Manager, and Owner roles with insights into
      attendance numbers, check-in times, and attendee demographics by faculty.</dd>
    `,
    cover_image: "assets/img/experience/cunex-quickattend/cover.webp",
    images: [
      "assets/img/experience/cunex-quickattend/content01.webp",
      "assets/img/experience/cunex-quickattend/content02.webp",
      "assets/img/experience/cunex-quickattend/content03.webp",
      "assets/img/experience/cunex-quickattend/content04.webp",
      "assets/img/experience/cunex-quickattend/content05.webp",
      "assets/img/experience/cunex-quickattend/content06.webp",
      "assets/img/experience/cunex-quickattend/content07.webp",
    ],
    can_preview_video: false,
    preview_video: "",
    can_demo: true,
    preview_demo: "https://quickattend.cunex.club",
    have_doc: false,
    doc_type: "",
    preview_doc: "",
    learn: `There are 3 things I can learn by participating in this project.
      <br><br>
      <dd>
        1. <b>This was my first time working on a production app used by real university students.</b>
        <br>
        Working on this website gave me experience shipping features that are actively used
        by Chulalongkorn University students. I had to be more careful about edge cases,
        data consistency, and user experience compared to project-based work.
      </dd>
      <br>
      <dd>
        2. <b>I gained experience implementing role-based functionality in a complex system.</b>
        <br>
        The website has distinct permission levels for Participant, Staff, Manager, and Owner.
        Building UI and logic that adapts cleanly to each role taught me how to structure
        role-based access in a maintainable and scalable way.
      </dd>
      <br>
      <dd>
        3. <b>I learned how to integrate QR code scanning into a real-world workflow.</b>
        <br>
        Implementing QR code scanning for event check-in taught me how to bridge
        hardware input (camera) with backend registration logic,
        and how to handle scanning edge cases such as invalid codes or duplicate scans.
      </dd>
    `,
    contribution: `<b>The parts I contributed to this project are as follows...</b>
      <br><br>
      <dd>
        1. I implemented <b>CUNEX-based authentication</b>, allowing users to log in
        with their university account and access the website with the appropriate role and permissions.
      </dd>
      <br>
      <dd>
        2. I built the <b>Activity History</b> feature, enabling users to track their
        past participation records in a clear and organized view.
      </dd>
      <br>
      <dd>
        3. I developed the <b>Activity Discovery</b> section where users can browse
        and join available activities and events as a participant.
      </dd>
      <br>
      <dd>
        4. I worked on <b>Event Creation, Editing, and Deletion</b>, including the
        <b>role-based access control</b> that lets Owners assign Managers and Staff
        with different permissions on their event.
      </dd>
      <br>
      <dd>
        5. I implemented the <b>QR code-based attendee registration</b> functionality for event check-in,
        allowing Staff, Manager, and Owner roles to scan participants' QR codes and register their attendance.
      </dd>
      <br>
      <dd>
        6. I built the <b>Analytics Dashboard</b>, giving Staff, Manager, and Owner roles insights
        into attendance numbers, check-in times, and attendee demographics by faculty.
      </dd>
    `,
    github: "",
  },
  {
    id: "doa-crm-systems",
    title: "DOA and CRM Systems",
    subtitle: "Fullstack",
    org: "Smart Shift Solutions",
    type: "Web Development",
    start_month: 5,
    start_year: 2026,
    end_month: 7,
    end_year: 2026,
    information: `<b>This was my 10-week internship at Smart Shift Solutions (SSS) as a Fullstack Developer Intern.
      <br>I worked here from May 18 to July 31, 2026, as part of my university's Engineering Practice course.</b>
      <br><br>
      Before my first day, I was given a one-week pretest project to fix bugs and add features, which doubled
      as a soft onboarding to the company's code style, tech stack, and folder structure. After receiving
      detailed feedback on it, I started working on two of the company's real, in-production systems:
      <dd>1. <b>DOA (Delegation of Authority)</b> - a system that defines an approval hierarchy, where a
      higher-authority approver can decide out of order without waiting on approvers before them.</dd>
      <dd>2. <b>CRM (Customer Relationship Management)</b> - a system supporting the end-to-end property
      sales workflow, covering reservations, approvals, contracts, payments, and document generation, which
      relies on DOA's approval decisions to move documents forward.</dd>
      <br>
      <hr>
      <br>
      To make the CRM simple, here is one of its main MVP flows I remember - the property reservation flow:
      <dd>1. A sales staff member creates a <b>quotation</b> for a customer who is interested in a unit,
      based on the project data the project owner set up.</dd>
      <dd>2. The staff then creates the <b>reservation</b> in the system for that customer, filling in the
      customer's details along with the staff's own details. At this point, the system also creates the
      <b>contract</b> with a "waiting for payment" status, along with the <b>installments</b> the project
      owner set up for that unit, each waiting to be paid.</dd>
      <dd>3. The staff picks the <b>payment method</b> (card, QR, cash, or another channel) and uploads the
      <b>payment document</b> as proof of the <b>reservation fee</b>.</dd>
      <dd>4. The reservation is then <b>approved step by step</b> by the staff who check the documents,
      following the approval order that DOA defines.</dd>
      <dd>5. Once the last approver approves it, the reservation is complete and the contract moves to
      "waiting for ownership transfer". The customer then pays the remaining installments against the
      contract.</dd>
      <dd>6. Once the required payments are settled, the <b>ownership of the unit is transferred</b>.
      After that, ongoing charges such as <b>common area fees</b> continue to be billed by the
      company's Property Management (PM) module, period by period.</dd>
      <br>
      <hr>
      <br>
      เผื่อว่างงๆ (คนเขียนแบบผมเองก็งง หรือก็มีลืมครับ lol) MVP คร่าวๆ ก็จะเป็นประมาณนี้ครับ
      <br>
      <dd>1. เจ้าหน้าที่ขายสร้าง <b>ใบเสนอราคา</b> ให้ลูกค้าที่สนใจยูนิต
      โดยอ้างอิงข้อมูลโครงการที่เจ้าของโครงการ setup ไว้</dd>
      <dd>2. จากนั้นเจ้าหน้าที่สร้าง <b>ใบจอง</b> ในระบบให้ลูกค้า กรอกข้อมูลลูกค้าพร้อมข้อมูลของเจ้าหน้าที่เอง
      ณ จุดนี้ระบบจะสร้าง <b>สัญญา</b> พร้อมสถานะ "รอชำระเงิน" และ <b>งวดชำระ</b>
      ตามที่เจ้าของโครงการ setup ไว้กับยูนิตนั้น โดยแต่ละงวดรอการชำระ</dd>
      <dd>3. เจ้าหน้าที่เลือก <b>วิธีชำระเงิน</b> (บัตร QR เงินสด หรือช่องทางอื่น)
      และอัปโหลด <b>เอกสารการชำระเงิน</b> เป็นหลักฐานของ <b>เงินจอง</b></dd>
      <dd>4. ใบจองจะถูก <b>อนุมัติเป็นทอด ๆ</b> โดยเจ้าหน้าที่ที่ตรวจเอกสาร
      ตามลำดับการอนุมัติที่ DOA กำหนด</dd>
      <dd>5. เมื่อผู้อนุมัติคนสุดท้ายอนุมัติ การจองถือว่าสำเร็จ และสัญญาเข้าสถานะ "รอโอนกรรมสิทธิ์"
      จากนั้นลูกค้าชำระงวดที่เหลือตามสัญญา</dd>
      <dd>6. เมื่อชำระครบตามที่กำหนด จะมีการ <b>โอนกรรมสิทธิ์ของยูนิต</b> หลังจากนั้น
      ค่าใช้จ่ายต่อเนื่อง เช่น <b>ค่าส่วนกลาง</b> จะถูกเรียกเก็บรายงวดผ่านโมดูล Property Management (PM) ของบริษัท</dd>
      <br>
      <hr>
      <br>
      In week 2, I asked to try the QA role and ended up staying on that path for the rest of the internship.
      As QA, I worked from feature requirement slides and a detailed Test Script Sheet, covering:
      <dd>1. <b>Manual Testing</b> through the real UI, filing new issues with clear pass/fail test steps
      whenever I found a bug.</dd>
      <dd>2. <b>Automated Testing</b> with Playwright to guard against regressions on features that already
      worked.</dd>
    `,
    cover_image: "assets/img/experience/smart-shift-solution/cover.webp",
    images: [
      "assets/img/experience/smart-shift-solution/content01.webp",
      "assets/img/experience/smart-shift-solution/content02.webp",
      "assets/img/experience/smart-shift-solution/content03.webp",
      "assets/img/experience/smart-shift-solution/content04.webp",
      "assets/img/experience/smart-shift-solution/content05.webp",
      "assets/img/experience/smart-shift-solution/content06.webp",
      "assets/img/experience/smart-shift-solution/content07.webp",
      "assets/img/experience/smart-shift-solution/content08.webp",
      "assets/img/experience/smart-shift-solution/content09.webp",
      "assets/img/experience/smart-shift-solution/content10.webp",
    ],
    can_preview_video: false,
    preview_video: "",
    can_demo: false,
    preview_demo: "",
    have_doc: true,
    doc_type: "article",
    preview_doc:
      "https://medium.com/@BadLuckZ/what-10-weeks-as-a-fullstack-dev-qa-intern-taught-me-about-myself-at-smart-shift-solutions-482f88f2cd4b",
    learn: `There are 2 key things I learned during this internship.
      <br><br>
      <dd>
        1. <b>Writing good code isn't enough without understanding the business domain.</b>
        <br>
        Both as a Fullstack Developer fixing features and, even more so, as QA, I couldn't judge whether a
        feature actually matched what the business needed - or whether it still had bugs - without
        understanding the domain and the requirements behind it. This mattered even more since every flow
        touched money and customer permissions.
      </dd>
      <br>
      <dd>
        2. <b>Thinking like QA changed how I write code as a developer.</b>
        <br>
        My mindset shifted from "does this feature work correctly" to "where could this break." Bringing that
        habit back to Fullstack work made me more deliberate about planning test cases and handling edge cases
        properly, instead of just the happy path.
      </dd>
    `,
    contribution: `<b>My work during this internship covered both QA and Fullstack Development on the DOA and CRM systems.</b>
      <br><br>
      <dd>
        1. As a <b>Fullstack Developer</b>, I developed and maintained both <b>frontend and backend</b> features
        across DOA and CRM, picking up issues from the team's Working Sheet and fixing bugs reported through QA,
        with my work reviewed by my mentor.
      </dd>
      <br>
      <dd>
        2. As <b>QA</b>, I studied feature requirements and edge cases across the CRM's reservation, approval,
        contract, payment, and document generation flows, then wrote and ran manual test cases through the UI,
        filing issues with clear reproduction steps for any bugs found.
      </dd>
      <br>
      <dd>
        3. I wrote <b>test documentation</b> in the team's Test Script Sheet and built <b>automated regression
        tests with Playwright</b> to make sure previously working features stayed working as the system kept
        changing.
      </dd>
    `,
    github: "",
  },
  {
    id: "wise-mentoring-system",
    title: "Wise Mentoring System",
    subtitle: "Fullstack",
    org: "Skooldio Tech, Chula WISE Mentoring",
    type: "Web Development",
    start_month: 2,
    start_year: 2026,
    end_month: null,
    end_year: null,
    information: `<b>I worked on this project first with Skooldio Tech, and now with Chula WISE Mentoring.
      <br>I started in February 2026 and I'm still working on it.</b>
      <br><br>
      WISE is a website that matches university students with alumni mentors. Students sign up and wait
      for approval, then ask for mentoring on a topic, book a session with a mentor, and give a rating
      afterwards. Behind the scenes, the staff run everything from an admin back-office.
      As of December 2026, WISE has 1,000+ students and 1,500+ completed sessions,
      including the history moved from the old platform.
      <br><br>
      I've been on this project in three roles:
      <dd>1. <b>Fullstack Developer Intern</b> at Skooldio Tech (ChAMP Engineering Developer Track),
      February - May 2026.</dd>
      <dd>2. <b>Fullstack Developer (Freelance)</b> at Skooldio Tech, June - July 2026.</dd>
      <dd>3. <b>Fullstack Developer Intern</b> at Chula WISE Mentoring, August 2026 - now.</dd>
      <br>
      The project has three main parts:
      <dd>1. <b>Mentorship Web</b> where students and mentors sign up, ask for mentoring, and book sessions.
      Mentors can also set their schedule through LINE.</dd>
      <dd>2. <b>Admin Back-office</b> where the staff approve students, manage mentors, students and admins,
      write articles, and keep track of how the program is going.</dd>
      <dd>3. <b>API</b> that both websites talk to. It saves the data, keeps the files, and sends emails,
      LINE messages and calendar invites.</dd>
      <br>
      WISE used to run on an older system, so all the old data had to move into the new one.
      That was about 1.8k user accounts and around 4 GB of documents. We practiced the whole move
      on a local copy first, then on staging, before doing it for real.
      <br><br>
      <b>Tech stack:</b> TypeScript, React, Vite, Tailwind, NestJS, Firestore and Google Cloud.
    `,
    cover_image: "assets/img/experience/chula-wise/cover.webp",
    images: [
      "assets/img/experience/chula-wise/content01.webp",
      "assets/img/experience/chula-wise/content02.webp",
      "assets/img/experience/chula-wise/content03.webp",
      "assets/img/experience/chula-wise/content04.webp",
      "assets/img/experience/chula-wise/content05.webp",
      "assets/img/experience/chula-wise/content06.webp",
      "assets/img/experience/chula-wise/content07.webp",
      "assets/img/experience/chula-wise/content08.webp",
      "assets/img/experience/chula-wise/content09.webp",
      "assets/img/experience/chula-wise/content10.webp",
      "assets/img/experience/chula-wise/content11.webp",
    ],
    can_preview_video: false,
    preview_video: "",
    can_demo: true,
    preview_demo: "https://wisementorship.org/",
    have_doc: false,
    doc_type: "",
    preview_doc: "",
    learn: `There are 3 things I learned from this project.
      <br><br>
      <dd>
        1. <b>A practice run is the best place to find a bug.</b>
        <br>
        When we practiced moving the data on staging, some students' document links disappeared,
        because data loaded later replaced them with empty values. We had only one day left before
        the real move, so I picked the safer fix: change the order the data is loaded and add a check
        for this problem, instead of changing how the data is shaped. I also wrote it into the team's guide
        so nobody falls into the same trap. The next practice run worked, and the real move went smoothly.
      </dd>
      <br>
      <dd>
        2. <b>No errors doesn't mean that nothing is missing.</b>
        <br>
        Some old records were left out on purpose, like test accounts and deleted profiles,
        so the numbers before and after never matched. I wrote a check that counts the old data
        the same way the move does, then marks each part as matched, missing for a known reason,
        or missing with no reason. If anything is missing with no reason, the move stops.
        That check became our final yes-or-no before going live.
      </dd>
      <br>
      <dd>
        3. <b>Staying on one project for a long time gave me more to take care of.</b>
        <br>
        I started by building admin pages as an intern. Across three roles, my work grew to security,
        moving the old data, presenting our progress to the WISE team, and planning for 2027.
      </dd>
    `,
    contribution: `<b>My main part was the Admin Back-office, where I built both the pages and the API behind them.
      Here's what I did in each role.</b>
      <br><br>
      <b>As an intern at Skooldio Tech</b>
      <dd>1. I built the <b>admin login</b> and password reset, with a "remember me" option.</dd>
      <dd>2. I built the <b>student approval</b> pages, where admins search new applicants,
      check their documents, and approve or reject them.</dd>
      <dd>3. I built the <b>admin team</b> page for editing admins and turning their accounts on or off.</dd>
      <dd>4. I built the <b>article editor</b> for writing articles, videos and podcast posts,
      with a preview and a draft mode.</dd>
      <br>
      <b>As a freelancer at Skooldio Tech</b>
      <dd>1. I built the <b>dashboard</b>, with charts and tables about mentoring requests, sessions and topics
      that admins can download as Excel files.</dd>
      <dd>2. I built the <b>mentor and student pages</b>, showing each person's profile, session history and stats.
      Admins can turn accounts on or off there, and choose whether a mentor takes new requests.</dd>
      <dd>3. I built the <b>activity log</b>, which records every step of a mentoring session, who did it and when.</dd>
      <dd>4. I built the <b>article API</b> that shows published articles on the main website and counts views.</dd>
      <dd>5. I fixed the <b>sign-up flow</b>: added a "how did you hear about us" step, made iPhone photos work,
      and stopped the form from losing data when an upload fails or the user goes back.</dd>
      <br>
      <b>As an intern at Chula WISE Mentoring</b>
      <dd>1. I helped <b>move the old data</b> into the new system. I added admins, articles, activity history
      and the rest of the user data to the team's scripts, built the check that proves nothing went missing,
      and fixed the load-order bug before the real move. The first version of the scripts, the session history,
      the file copying and the move plan were done by my teammates.</dd>
      <dd>2. I made the system <b>safer</b>: limits on login, password reset and email verification codes,
      files that are checked before anyone can open them, and calendar invites that no longer show
      other people's emails.</dd>
      <dd>3. I added <b>timezone support</b>, so emails, LINE messages and booking times show in each person's
      own time, plus a daily email that tells admins who is waiting for approval.</dd>
      <dd>4. I made one shared setup for <b>sorting and paging</b> across about 10 admin tables,
      so Thai text and dates sort correctly.</dd>
      <dd>5. I presented our progress to the WISE team and helped plan for 2027.</dd>
    `,
    github: "",
  },
].sort((e1, e2) => {
  if (e1.start_year !== e2.start_year) {
    return e1.start_year < e2.start_year ? 1 : -1;
  }
  if (e1.start_month !== e2.start_month) {
    return e1.start_month < e2.start_month ? 1 : -1;
  }
  if (e1.subtitle === e2.subtitle) {
    return e1.title < e2.title ? -1 : 1;
  }
  return e1.subtitle < e2.subtitle ? -1 : 1;
});
