# Afterlight — Technical Architecture

## 1. Project Overview

Afterlight is an immersive, dystopian web application.

The user becomes a planetary debt collector working on their first case for a fictional company (Afterlight Systems).

The user investigates a single planet that has stopped paying taxes to Earth.

Through a retro-futuristic operating system, users explore the planet, recover scientific discoveries, connect evidence and investigate its potential extinction.

It encourages users to question their actions and beliefs through non-linear storytelling.

The main themes in the experience are:

- Corporate greed
- Inequality
- Ownership of knowledge
- Ethics
- Personal responsibility

The intended audience is young adults and adults interested in science fiction, investigative games and complex ethical questions.

## 2. Technology Stack and Application Architecture

| Technology | Purpose |
|---|---|
| SvelteKit | Routing, server-side logic and API endpoints |
| Svelte 5 | Reactive interfaces and reusable components |
| TypeScript | Type safety and maintainability |
| MongoDB Atlas | Persistent data storage |
| Better Auth | User authentication and session management |
| PixiJS | Interactive graphical rendering |
| GSAP | Animations and interface transitions |
| CSS and SVG | Custom design system and visual assets |
| Figma | Interface design and prototyping |

The application uses a client-server architecture, with SvelteKit handling both the frontend and backend. Database operations, authentication and future AI requests will be handled server-side. Each application within the operating system will be developed using separate components.

I intend to combine procedural generation with artificial intelligence to create explorable settlements, buildings and supporting historical records. However, I have not yet decided which AI models or APIs will be most suitable, or how much content should be procedurally generated rather than AI-generated.

The planet will be persistent, meaning generated locations will be stored in MongoDB and shared between investigators, while personal evidence, annotations and decisions remain individual.

Major scientific discoveries, narrative events and ethical dilemmas will be manually authored. This should allow for varied exploration without sacrificing narrative consistency or allowing AI to contradict the established world.

## 3. UI/UX Design Considerations

**Figma project files**

- [Creative Web research board](https://www.figma.com/board/pfxQRvWdtvUnQxbYjKzU7Z/Creative-Web?node-id=0-1) — Research, initial ideas and project development.
- [Creative Web design system](https://www.figma.com/design/zXypEWVyOQI4i2BfijFLby?node-id=0-1) — Interface, grid, typography and components.
- [Afterlight startup designs](https://www.figma.com/design/zXypEWVyOQI4i2BfijFLby?node-id=30-232) — Power-on and login sequence.
- [Afterlight user journey](https://www.figma.com/design/zXypEWVyOQI4i2BfijFLby?node-id=34-403) — Investigation flow and application screens.
- [Afterlight Brand Assets](https://www.figma.com/design/Wvoxt70yUR7bYFchQ0bLEo?node-id=0-1) — Logos, mascot and Mr Planet animations.
- [Planet Design](https://www.figma.com/design/MnbImSx6Za60jgWh0xLfu0/Planet-Design?node-id=0-1) — Planet poster and visual development.

The UI/UX design of Afterlight is greatly influenced by retro-futurism, particularly the idea of how people from the past imagined life to be like in our present or even further into the future.

I have been exploring early computer interfaces and geometric shapes (if you look on Figma, there is a picture of a couch that I have found interesting and is one of the main sources of inspiration for my design).

I have developed a grid-based design system in Figma, establishing consistent rules for typography, colours, shapes, spacing and button interactions. I have also created a custom typeface to give Afterlight its own visual identity.

I want the user to feel as though they are interacting with a real corporate computer rather than playing a conventional game. This includes keeping instructions, feedback and navigation within the fictional world.

I also want to make sure the experimental design does not negatively affect usability, by considering keyboard accessibility, readability and reduced-motion support.

I have linked below videos that have really helped me a lot:

- https://www.youtube.com/watch?v=ONYmBBZiBj8
- https://archive.org/details/experimentsinmotiongraphics
- https://www.youtube.com/watch?v=MhSXeoBpsgk

## 4. Major Features and MVP

My core application features are as follows:

- **Planet Scan:** Explore the planet and discover procedurally generated settlements and buildings.
- **Archives:** Access historical records, scientific research and personal testimonies.
- **Evidence Graph:** Create connections between discoveries and develop independent theories.
- **Communications:** Interact with potential survivors through AI-driven conversations.
- **Mail:** Receive assignments, corporate feedback and rewards.
- **Ethics Department:** Discuss discoveries with a potentially biased AI representative.
- **Research Submission:** Decide whether to submit, withhold or privately preserve scientific discoveries.

My MVP will focus on creating a functioning investigation within a limited area of the planet. The user should be able to explore, recover scientific discoveries, connect evidence and make ethical decisions. I will expand on these features depending on the time I have available.

## 5. Anticipated Challenges and Technical Obstacles

| Challenge | Why |
|---|---|
| Procedural generation with AI | Consistency and cost. |
| Historical record generation | Design, cost, time and making sure records do not contradict existing discoveries or established narrative events. |
| Managing a persistent planet shared between multiple users | Keeping individual investigations and decisions separate. This will require me to learn more skills. |
| AI response times | Long response times could break immersion. |
| API costs | Keeping the cost of running the application manageable. |
| Database security | Protecting user data and keeping credentials secure. |
| Managing project scope | Making sure I have enough time to complete the core features. |
| Performance | Rendering generated environments and animations without slowing down the application. |

## 6. Experiments with Techniques and APIs

- **PixiJS:** I have experimented with rendering graphical elements and creating a power-on sequence inspired by older computer systems.
- **GSAP:** I have explored animation timelines and transitions, particularly how animations can connect different interface states without breaking immersion.
- **Better Auth:** I have experimented with creating a custom authentication system that generates investigator numbers and access codes rather than using conventional login credentials.
- **MongoDB:** I have explored database connections, storing investigator information and generating unique user identities.
- **Custom APIs:** I have developed server-side endpoints for registration, email validation and testing database connectivity.
- **Custom typography:** I have experimented with creating my own geometric typeface and converting it into a usable web font.
- **Browser Audio API:** I have explored startup audio and encountered limitations surrounding automatic audio playback within browsers.

My next area of experimentation will focus on procedural generation and generative AI. I intend to investigate how buildings can be generated from reusable architectural components, how generated environments can be stored permanently, and how AI can produce supporting records and character interactions within predefined narrative constraints.

## 7. Learning Points from Independent Study

Through independent study, I have developed a better understanding of how frontend and backend technologies work together. Learning about authentication, API endpoints and database management has helped me consider the architecture of an application beyond its visual appearance.

Researching retro-futurism and fictional user interfaces has changed how I approach interface design, particularly how an interface can become part of the storytelling itself.

I have also learnt the importance of developing reusable components, maintaining an organised file structure and considering accessibility throughout development. Moving forward, I want to develop my understanding of procedural generation and AI integration, particularly how these technologies can work together within a persistent digital environment.
