// English copy: a translation of ko.ts, block for block. The Korean is the original;
// when the Korean text changes, change the matching block here too.
import type { Chapter } from './ko';
import P87 from '../assets/photos/P87.jpg';
import G45 from '../assets/photos/G45.jpg';
import G57B from '../assets/photos/G57B.jpg';
import kotonohaPreview from '../assets/kotonoha/social-preview-en.png';
import kotonohaPreviewDark from '../assets/kotonoha/social-preview-en-dark.png';
import G26 from '../assets/photos/G26.jpg';
import G31 from '../assets/photos/G31.jpg';
import KM100 from '../assets/photos/KM100.jpg';
import F23 from '../assets/photos/F23.jpg';
import F28 from '../assets/photos/F28.jpg';
import F33 from '../assets/photos/F33.jpg';
import enDiscover from '../assets/wooyeon/en_discover.png';
import enDiscoverDark from '../assets/wooyeon/en_discover_dark.png';
import enChat from '../assets/wooyeon/en_chat.png';
import enChatDark from '../assets/wooyeon/en_chat_dark.png';
import enStart from '../assets/wooyeon/en_start.png';
import enStartDark from '../assets/wooyeon/en_start_dark.png';
import rankNonstop from '../assets/ranking/technika2-nonstop.jpg';
import rankSuperSpeed from '../assets/ranking/technika2-superspeed.jpg';
import sdvxLv11 from '../assets/ranking/sdvx2-lv11.png';
import sdvxLvInf from '../assets/ranking/sdvx2-lv-inf.png';
import sdvxProfile from '../assets/ranking/sdvx2-profile.png';
import investarHome from '../assets/work/investar_home.png';
import investarBitcoin from '../assets/work/investar_bitcoin.png';
import sblLend from '../assets/work/sbl_lend.png';
import fireantHome from '../assets/work/fireant_home.png';
import fireantChart from '../assets/work/fireant_chart.png';

export const hero = {
  // Two phrases: on a narrow screen the line breaks between them, never inside one.
  headline: ['Not fast,', 'but never stopping.'],
  intro: 'I’m SooHyeon Hwang, walking two paths as a developer and a novelist.',
  read: 'Read the story',
  resume: 'Resume only',
  videoAlt: 'A foggy morning road in the Pyrenees',
};

export const chapters: Chapter[] = [
  {
    num: 1,
    title: "A boy who wanted to create",
    blocks: [
      { t: 'p', text: "When I was a child, reading took up a large part of my free time. I enjoyed every kind of book, but I loved fantasy novels most. Starting with Harry Potter around the third grade, I devoured classics like The Lord of the Rings." },
      { t: 'p', text: "Later a friend introduced me to Korean genre fiction, and I lost myself in reading all over again. That was how I learned that Korea had creators every bit as remarkable as the famous authors abroad, and at some point I began to dream of becoming one of them." },
      { t: 'p', text: "But the wall was higher than I expected. I started out with books on the craft of writing, and while I could sketch the larger arc, coming up with the small episodes that make it up was hard. I’m a little ashamed to say that, for all my attempts, I never finished a single story." },
      { t: 'p', text: "At the time I thought I had no talent, but looking back, that wasn’t the problem. I simply didn’t know yet how much time and energy it takes to get what you want." },
    ],
  },
  {
    num: 2,
    title: "The value of effort",
    blocks: [
      { t: 'p', text: "I wasted my first two years of university. I told myself the coursework didn’t suit me. But I wasn’t even studying as much as everyone else, just playing in a band and having fun, so how could my grades have been good? I still remember it. My GPA for my very first semester was 3.3, and it only went down from there." },
      { t: 'p', text: "The funny thing is that I was good at everything except studying. I played drums in the band, an instrument I had never touched before, and ended up performing often as the club’s representative. I also loved rhythm games, and I was good enough to play at what people call a world-class level." },
      { t: 'shots', items: [
        { src: rankNonstop, alt: 'DJMAX TECHNIKA 2 Non-Stop ranking table. My rank is 13th with 2,333,475 points. Other players’ names are hidden' },
        { src: rankSuperSpeed, alt: 'DJMAX TECHNIKA 2 Super Speed set ranking table. My rank is 26th with 2,334,050 points. Other players’ names are hidden' },
      ], caption: 'DJMAX TECHNIKA 2 world rankings: 13th in Non-Stop, 26th in the Super Speed set.' },
      { t: 'strip', items: [
        { src: sdvxLv11, alt: 'SOUND VOLTEX II Skill Analyzer Lv.11 success screen. Achievement rate 152%' },
        { src: sdvxLvInf, alt: 'SOUND VOLTEX II Skill Analyzer Lv.∞ success screen. New skill title: 暴龍天' },
        { src: sdvxProfile, alt: 'A profile page on the official SOUND VOLTEX II site. 353 plays, skill title 暴龍天' },
      ], caption: 'In SOUND VOLTEX II, the Skill Analyzer is a skill rank you earn by clearing three set songs in a row. I passed Lv.∞, the highest of the twelve levels, and Lv.11 just below it on the same day. The last picture is my official profile page at the time.' },
      { t: 'p', text: "As the pictures above show, I had the patience and persistence to get things done once I set my mind to them. They were just pointed in the wrong direction." },
      { t: 'p', text: "Back then I didn’t want to admit that I simply didn’t want to study. I fooled myself with every excuse I could find, and in the end I enlisted, almost as if running away to the military." },
      { t: 'p', text: "Once I was entirely on my own, I could finally look at myself. I had always avoided and ignored the responsibility for my own choices. I was someone who gave up easily the moment something felt unpleasant, and then made excuses." },
      { t: 'p', text: "So I decided I had to achieve something, however small, and tear out this defeatist way of thinking." },
      { t: 'p', text: "Around that time I was drawing, hoping to make a webtoon someday. A fellow airman who liked my drawings suggested we form a team and enter an art contest held by the Air Force. He had an idea, but no one to draw it." },
      { t: 'p', text: "It seemed like a good goal, so I gladly agreed. We prepared very hard, and we won the Top Excellence Award at the 2nd Air Force Idea Art Contest." },
      { t: 'line', text: "For the first time, I had set a goal and seen it through to the end." },
      { t: 'p', text: "I went back to university carrying that good memory, and my grades for the first semester back were the same as in my very first semester. It wasn’t a subject I particularly wanted to study, but I had worked hard in my own way, so the low result was hard to take. What I had really wanted was to quit and become a webtoon artist or a concept artist. I had only gone back because my parents were against it." },
      { t: 'p', text: "In the end I told them. This path isn’t for me, so I’m dropping out. I made the excuse that I had done my best and it still hadn’t worked. That was when my mother said:" },
      { t: 'quote', text: "If that’s the grade you got after working hard, you didn’t make an effort at all." },
      { t: 'p', text: "Her words hit me like a bolt of lightning. Could I honestly say I had worked hard? The answer was no." },
      { t: 'p', text: "I had studied, of course. But sleeping all I wanted, eating all I wanted and playing all I wanted, how could I expect a high score when grades were curved? And at that point I hadn’t really studied for almost four years." },
      { t: 'p', text: "So I made up my mind: let me work just as hard as I did in the band, as hard as when I was climbing the game rankings, and as hard as when I won that contest. I was finally starting to see myself objectively." },
      { t: 'p', text: "From then on I gave it my best, enough that I could say so to anyone with confidence. As a result I raised my semester GPA to 4.2. I earned a scholarship, too." },
      { t: 'numbers', from: '3.3', to: '4.2', spoken: 'from 3.3 to 4.2', label: 'Semester GPA (out of 4.5)' },
      { t: 'p', text: "Then something surprising happened. The studying I had hated so much became fun. I was sleeping less by choice, writing study guides for my friends, and tutoring younger students so they could keep up with unfamiliar material. A year or two earlier I couldn’t have imagined doing any of it." },
      { t: 'p', text: "The biggest shock was discovering that I now loved math, which I used to be unable to stand, more than anything. Calculus and engineering mathematics, far harder than the math on the college entrance exam. Solving the mechanics and circuit problems built on them was far more enjoyable than my hobbies. Actually, every course in my major was fun, embedded systems included." },
      { t: 'p', text: "And so the person who had come back wondering how he would ever graduate was, by his senior year, building a graduation project with what he had learned in his major. A rhythm game, of all things! Not just the software, but the controller too." },
      { t: 'video', size: 'column', name: 'graduation-game', ratio: '16 / 15', alt: 'Playing my graduation project, a rhythm game modeled on SOUND VOLTEX, on a controller I built myself', caption: 'Gameplay of my graduation project. I cloned SOUND VOLTEX in C# and Unity, and designed the UI and built the controller myself.' },
      { t: 'p', text: "That was when I understood. Being interested in something isn’t something you are born with but something you choose, and you can build it through effort backed by enough time and energy." },
    ],
  },
  {
    num: 3,
    title: "Becoming a Flutter developer",
    blocks: [
      { t: 'p', text: "After my bachelor’s degree I went on to graduate school, but several circumstances piled up, and I found myself having to stop partway and look for a job. A friend recommended web development, and since I was interested enough in programming languages to have taught C to younger students, I signed up for a government-funded web development course without much hesitation." },
      { t: 'p', text: "There I learned Java and Spring, but I felt I needed something that set me apart, so I taught myself build and deployment, which the course didn’t cover, and applied them to my portfolio." },
      { t: 'p', text: "After that I joined Hecto Financial, a payment gateway company, as a backend developer. My job was developing and maintaining a system that collects local government taxes through virtual accounts. The program was already complete and followed the tax law, so there was little new development, but its records were fragmented, so I organized them into a single operations document and made maintenance more efficient." },
      { t: 'p', text: "Because the work was mostly maintenance, I kept studying on the side to grow as a developer, and that was when I first tried Flutter. Unlike backend work, the result appeared right in front of me, and it was fun. But what appealed to me most was its promising future as a framework developed by Google itself." },
      { t: 'p', text: "Then I left the company to try for a coding bootcamp run by a well-known IT company. I wanted to grow further, and it seemed hard to do where I was." },
      { t: 'p', text: "Honestly, I agonized over it. The company had good prospects, and if I stayed I would never have to worry about making a living. But I decided that fulfilling myself as a developer mattered more, and I made the bold choice." },
      { t: 'p', text: "I learned a great deal in the precourse, the bootcamp’s selection stage. I think this is when I became a proper developer. I picked up many techniques, from how to write tests to how to improve readability and cut down lines of code. Thanks to that, I learned to apply architecture patterns and TDD." },
      { t: 'p', text: "After that I set my direction on Flutter, which I had been drawn to for a while. I studied it more deeply, applying what I had learned in the precourse, and was able to join a new company as a mobile app developer." },
      { t: 'p', text: "In the spring of 2023 I joined Directional, a fintech company working on short selling, and spent two years there building my career as a front-end developer. I worked on the overall improvement and overseas launch of a cryptocurrency information app, and I handled most of the work on a securities lending brokerage app and a short-selling information app. They were all fields I was interested in, so I enjoyed the work." },
      { t: 'screens', size: 'small', items: [
        { src: investarHome, alt: 'Investar: the home screen showing the fear and greed index and rising coins' },
        { src: investarBitcoin, alt: 'Investar: the real-time Bitcoin analysis screen' },
        { src: sblLend, alt: 'SBL: the available balance screen for choosing shares to lend' },
        { src: fireantHome, alt: 'Fire Ant: the home screen showing surges in securities lending and the most shorted stocks' },
        { src: fireantChart, alt: 'Fire Ant: a graph of changes in the short interest ratio' },
      ], caption: 'Apps I built at Directional. From left: Investar, SBL, Fire Ant.' },
      { t: 'details', summary: 'More about what I did at work', groups: [
        {
          org: "Directional", meta: "Frontend Developer · 2023.04 ~ 2025.04",
          lead: "Over about two years I worked on four Flutter projects. Beyond development, I handled internal testing and the fixes and updates required by iOS and Android review. After the Flutter projects ended, I was seconded to the affiliate Quantit to help with web front-end development.",
          items: [
            { name: "Investar", meta: "Cryptocurrency information app · 2023.04 ~ 2024.11 · about 60% contribution", desc: "The app was already live when I joined. I was responsible for building new screens and for maintenance.", points: [
              "Daily Coin Analysis: a screen that is viewed once a day. On entry it caches the data behind a loading screen, then either requests again or moves on to the result screen depending on the state of the data.",
              "30 Minutes You’d Regret Missing: a screen that refreshes a list of coins likely to rise every 30 minutes. A timer counts down the validity time received from the server, and at zero it shows an expired screen and fetches new data.",
              "Home carousel banners: when the home screen is drawn, the data for each screen a banner links to is cached in advance, and a banner whose screen has no data is not drawn.",
              "Whales: built the on-chain data screen for major coins, a detail screen with charts, and search for coins that whales have been buying heavily.",
              "Watchlist: added sorting to a list that had only been shown in the order coins were added. Since the list is short, it is cached in one request and sorted inside the app.",
              "Community: added image attachments to a board that had been text-only.",
              "My page: merged scattered GraphQL queries into one so the data is managed consistently, and built a new screen that shows the user’s information at a glance.",
              "Across the app: adaptive UI for different screen sizes, Korean and English support and a full UI revision for the global launch, and automation of hand-written JSON serialization and of shared widgets.",
            ] },
            { name: "SBL", meta: "Securities lending brokerage app · 2023.08 ~ 2023.12 · about 90% contribution", desc: "I set out to apply libraries and techniques I hadn’t been able to use in the previous app.", points: [
              "Used Riverpod, Retrofit and GoRouter with the MVVM pattern, and made full use of libraries that support code generation.",
              "Built redirection that sends the user to the right screen depending on login state.",
              "Used custom Dio interceptors to catch requests, responses and errors first and handle them in one place.",
              "Defined generic models with Freezed to generalize the screens that need infinite-scroll pagination.",
              "Prevented needless duplicate requests with throttle and debounce.",
            ] },
            { name: "Investar Back Office", meta: "Community management tool (Flutter Web) · 2024.05 ~ 2024.08 · 100% contribution", desc: "Building on SBL’s structure, I made a back office that runs on Flutter Web. It focused on the community post moderation features needed to pass iOS review." },
            { name: "Fire Ant", meta: "Short-selling information app · 2024.06 ~ 2024.11 · 100% contribution", desc: "Built on top of SBL. The existing screens moved into a short-selling tab, and the app was turned into one with new features.", points: [
              "Generalized shared widgets to match the Figma specs. List rows were split into leading, content and trailing, and a wrapper widget that animates on press and a line chart widget were also made shared.",
              "Used NestedScrollView to hide the app bar and the bottom navigation bar while scrolling.",
              "Combined ReorderableListView and Dismissible so that swipe to delete and long-press to reorder both work on one screen.",
              "Saved every stock available for short selling to a local database at launch and read from it.",
              "Made it possible to switch light and dark mode and the language without restarting the app. All copy was managed together in a Google Sheet.",
              "Highlighted the characters that match the query in stock search.",
              "Required every widget that requests data to define its loading, error, empty and normal states explicitly.",
              "Added Firebase push notifications and local notifications.",
              "Adopted Widgetbook so that widgets could be checked on the web before a test release.",
              "Drew the speech-bubble UI with CustomClipper, calculating the coordinates by hand.",
              "Set up logging of API requests, responses and errors, automatic code generation for image assets, and a base layout widget that handles behavior every screen needs, such as the Android back button, in one place.",
            ] },
            { name: "Moneytoring", meta: "Investment information community (web) · 2024.12 ~ 2025.04 · seconded to the affiliate Quantit", desc: "The project was built with Next.js, so I learned TypeScript, Next.js, Recoil and Relay as I went.", points: [
              "Built an improved version of the onboarding screens shown after sign-up. Replaced the old API with a new one, and merged state that had been managed separately at each step into Recoil so it is submitted once at the final step.",
              "Built the trading-trend modal on the stock detail page. It shows every daily trading volume and value since listing for institutions, foreign investors and individuals, with vertical infinite scroll through Relay.",
              "Built the value chain and notification admin screens together with an outsourced team in Vietnam, and was also in charge of choosing the libraries the outsourced work needed.",
            ] },
          ],
        },
        {
          org: "Hecto Financial", meta: "Backend Developer · 2021.11 ~ 2022.08",
          lead: "For about nine months I was responsible for developing and maintaining a service that collects local government taxes through virtual accounts. About 70% of local governments used the solution. I worked in Java, Spring and SQL.",
          points: [
            "The solution’s servers sat inside each local government’s internal network, so I regularly traveled to them for security checks, log cleanup, rebuilding database indexes and replacing aging servers.",
            "Supported local governments’ payment processing during peak periods for local tax payments.",
            "For a new line of business, a collection solution for extra-budgetary cash, I handled bringing in and installing the new servers and training the civil servants.",
            "Answered phone inquiries about the virtual account payment service.",
            "Organized about ten years of history into a unified work guide written as Confluence documents.",
          ],
        },
      ] },
    ],
  },
  {
    num: 4,
    title: "A gap and the Camino de Santiago",
    opener: 'pyrenees-clouds',
    blocks: [
      { t: 'p', text: "In April 2025, the projects I had been working on all came to an end, and I left the company. My plan was to find the next company right away and continue my career, but the job market was shrinking fast and things didn’t go as I had hoped. Then an interview I had spent a long time preparing for ended in disappointment, and that was when the Camino de Santiago came to mind." },
      { t: 'p', text: "I don’t remember when I first heard of it. But ever since I learned it existed, I had wanted to go. Whenever I introduce myself I add that I was raised Catholic from birth, and I had privately thought that, if so, I should walk a pilgrimage at least once, wherever it might be." },
      { t: 'p', text: "I also wanted to look back on the years I had spent running without a break since returning to university." },
      { t: 'video', name: 'pyrenees-statue', ratio: '2 / 1', alt: 'A statue of the Virgin Mary standing on a rock in the Pyrenees, with a sea of clouds spread out below', caption: 'The Pyrenees: a statue of the Virgin Mary above a sea of clouds.' },
      { t: 'p', text: "And I wanted to pray. Around then there were people close to me, myself included, going through a hard time. They were problems I couldn’t solve for them, so I thought that if I prayed for them sincerely in a meaningful place, it might help in some way, seen or unseen." },
      { t: 'p', text: "So I packed in a rush, boarded a plane to Europe, and on July 16 started walking from Saint-Jean-Pied-de-Port in France toward Santiago de Compostela in Spain." },
      { t: 'video', name: 'road-and-clouds', ratio: '12 / 5', alt: 'Following a dirt road down a hill under a sky of drifting clouds and passing through a small village', caption: 'From a hill road to passing through a village. The footage is sped up.' },
      { t: 'line', text: "A long journey of 800 km in all, 28 km a day." },
      { t: 'duo', video: { name: 'sunflower-faces', ratio: '16 / 9', alt: 'A sunflower field where faces have been carved into the sunflowers by picking out seeds' }, photo: { src: P87, alt: 'The iron pilgrim sculptures standing on the Alto del Perdón' }, caption: 'Sunflowers someone carved faces into, and the pilgrim sculptures on the Alto del Perdón.' },
      { t: 'p', text: "I shared stories with many people from many countries, and we all moved toward a single goal together. My body was certainly tired, but a sense of fullness that is hard to put into words carried me safely through the month-long journey." },
      { t: 'trio', items: [ { src: G45, alt: 'At an outdoor wooden table with wine glasses, together with friends from the road' }, { src: G26, alt: 'At an outdoor table with friends from the road' }, { src: G31, alt: 'Dinner around a long table at a pilgrim hostel with many people' } ], caption: 'Tables shared with people I met on the road.' },
      { t: 'p', text: "Seeing the many different shapes their lives took, people I would never have met if not for the Camino, made me feel a great deal. Most of them valued inner growth and self-fulfillment over material success." },
      { t: 'p', text: "One friend said that you only live once, so you should try everything you want to try, and it really stayed with me. The old me wouldn’t have agreed, but by then my own view of the world had changed a lot." },
      { t: 'pair', portrait: 'first', items: [ { src: KM100, alt: 'A Camino waymarker engraved with Km. 100,000. Stones left by pilgrims are piled on top' }, { src: F23, alt: 'In front of the SAMOS letter sign' } ], caption: 'The marker for the last 100 km to Santiago, and Samos.' },
      { t: 'video', name: 'santiago-cathedral', ratio: '12 / 5', alt: 'The Cathedral of Santiago de Compostela and the square in front of it', caption: 'August 14, the Cathedral of Santiago de Compostela.' },
      { t: 'trio', tall: 'last', items: [ { src: F28, alt: 'In the cathedral square' }, { src: G57B, alt: 'A selfie in the cathedral square with four friends from the road. One of them is raising an arm' }, { src: F33, alt: 'Next to the 0 km marker in Fisterra' } ], caption: 'In front of the cathedral, in the square with friends from the road, and at the 0 km marker in Fisterra.' },
      { t: 'p', text: "With that quiet afterglow kept in a corner of my heart, I came back to Korea on August 25." },
    ],
  },
  {
    num: 5,
    title: "A hard time",
    opener: 'votive-candles',
    blocks: [
      { t: 'p', text: "When I came back from the Camino, I was full of hope for new things. But they say bad things never come alone. One unexpected thing followed another, and for a while I couldn’t bring myself to do anything." },
      { t: 'p', text: "What I had seen and lived through in Europe, and the resolutions I had made, faded like a mirage in the meantime. Only after half a year had passed did I pull myself together and manage to stand up and move forward once more." },
    ],
  },
  {
    num: 6,
    title: "From Flutter developer to true full-stack",
    blocks: [
      { t: 'p', text: "When I actually jumped back into the job market, things were worse than I expected. There were fewer openings, and with a longer gap on my resume, even getting past the resume screening wasn’t easy. Meanwhile AI had advanced beyond recognition. I could see that the very way developers work was changing." },
      { t: 'p', text: "That was when I remembered what my friend on the Camino had said. All right, since it has come to this, let me try everything I want to do. It occurred to me that with AI’s help I could do things I could never have done alone before." },
      { t: 'graph', from: '2026-07-01', caption: 'In October I didn’t miss a single day.' },
      { t: 'p', text: "The first thing I started was a mobile app. I didn’t have to think long about what to build. Strangely, I was drawn to a global dating app. Maybe it was because I had met so many good people abroad. And now that Korean culture is widely known and Koreans are well regarded, I thought it would be nice if many Koreans could become friends, or more, with people from other countries." },
      { t: 'p', text: "But existing dating apps were mostly about looks and casual encounters, and I didn’t like that much. On top of that, people think so differently from one another that conflicts come from it, too." },
      { t: 'p', text: "So I arrived at an idea: what if people who think alike could meet from the very start? I’m building an app with that as its core." },
      { t: 'h3', text: "Wooyeon" },
      { t: 'p', text: "Wooyeon is a values-based global dating app. You answer questions about things like family, spending habits, religion, smoking and drinking, and a matching engine turns those answers into scores and shows you people from the highest score down. To set it apart from other apps, I also chose a concept where text comes first." },
      { t: 'video', name: 'wooyeon-banner-en', dark: 'wooyeon-banner-en-dark', ratio: '2 / 1', alt: 'Wooyeon intro video. On the left are the app icon and the lines “Woo:yeon brings like-hearted people together” and “Answer questions about your values and meet someone who truly fits you.” On the right are two tilted phones. On one, cards of people whose values match well are scrolled through, liked and passed. On the other, a conversation is opened in the chat tab', caption: 'Wooyeon’s intro video. The screens inside the phones are recordings of the real app.' },
      { t: 'p', text: "I’m doing all of it on my own, from planning and design to the app and the server, with help from AI." },
      { t: 'p', text: "I chose Material Design 3 Expressive as the design language, defined a design system on top of it, and manage the result in Figma. The front end uses Flutter and the back end uses Supabase." },
      { t: 'screens', items: [ { src: enDiscover, dark: enDiscoverDark, alt: 'Wooyeon: the Discover screen showing people whose values match well' }, { video: 'wooyeon-intent-en', dark: 'wooyeon-intent-en-dark', alt: 'Wooyeon: the screen for choosing, as a range, what kind of connection you are hoping for' }, { src: enChat, dark: enChatDark, alt: 'Wooyeon: the chat screen' }, { src: enStart, dark: enStartDark, alt: 'Wooyeon: the start screen' } ], caption: 'Discover, the relationship intent question, chat, and the start screen.' },
      { t: 'p', text: "I also believe that the more you build with AI, the more careful verification has to be, so I cap each pull request at 500 lines of code and put every one through QA, review and tests. Development is a little slower for it, but I made that choice because quality is the one thing I don’t want to give up." },
      { t: 'p', text: "The app is multilingual, with Korean and English in place for now. I plan to add more languages later." },
      { t: 'p', text: "Besides Wooyeon, I’m also working on an open-source project. When I was young I visited a bookstore on a trip to Japan and found manga I had never seen before. They were works that had never been officially released in Korea. Even the art alone was fun, but it was a pity there was no translation." },
      { t: 'p', text: "That was when I first realized that the official translations we read are only a tiny fraction of the works that are actually published. The same must be true of Korea. So I thought it would be good if people could read lesser-known works, too." },
      { t: 'p', text: "It is a loss for authors as well. Only officially imported works get translated, which means they miss potential readers abroad. At a time when buying books from overseas is this easy, I thought that being able to translate their own work and present it in other countries would be a good opportunity for them, too." },
      { t: 'p', text: "That is how this project was born." },
      { t: 'h3', text: "Kotonoha" },
      { t: 'p', text: "It is a desktop app for translating manga and webtoons, built with the goal of benefiting authors and readers alike." },
      { t: 'art', src: kotonohaPreview, dark: kotonohaPreviewDark, anim: { light: 'kotonoha-en-light', dark: 'kotonoha-en-dark' }, alt: "Kotonoha intro image. Under the app icon and the name are the lines “Translate manga and webtoons yourself” and “Share your own work with readers abroad, or read the original books you bought.” On the right, a page of Japanese manga sits next to its translation. The speech balloons on the translated page turn into English one by one, and then the mascot says, “Now I can read untranslated manga!”", caption: 'Kotonoha’s intro image. Sample manga: ブラックジャックによろしく 佐藤秀峰' },
      { t: 'p', text: "Conventional machine translation doesn’t consider who is speaking, but in Kotonoha the AI looks at the page as well, works out who speaks each line, and translates accordingly. All you need to do is connect the Claude or GPT subscription or API key you already use." },
      { t: 'p', text: "Once a work has been translated, the app saves how the characters address each other and the terms they use as a glossary, so that the voice stays consistent when you translate the next volume. I plan to add other AIs such as Grok and Gemini later." },
      { t: 'video', frame: 'window', name: 'kotonoha-app-en', dark: 'kotonoha-app-en-dark', ratio: '319 / 204', alt: "A recording of the Kotonoha app. A page of Japanese manga is imported with English as the target language, and the job row shows “Finding text”, “Analyzing the work”, and then “Translating”. The results view that follows puts the original and the translation side by side, and a panel on the right lists the spots that need review and, for each line, who is speaking to whom, the translation, and the original text", caption: 'Kotonoha translating one page of manga. A recording of the real app, with the wait shortened. Sample manga: ブラックジャックによろしく 佐藤秀峰' },
      { t: 'p', text: "The tech stack is as follows." },
      { t: 'p', text: "The front end is built with React and TypeScript and shown on screen through pywebview. The engine is written in Python and talks to the front end over HTTP through FastAPI." },
      { t: 'p', text: "Local models running on ONNX Runtime handle the processing of the manga’s dialogue, and only the translation goes to an external AI. The app is packaged into executables with PyInstaller and distributed for Windows, macOS and Linux." },
      { t: 'p', text: 'The GitHub page is below.' },
      { t: 'link', href: 'https://github.com/HwangSooHyeon/kotonoha', label: 'github.com/HwangSooHyeon/kotonoha' },
    ],
  },
  {
    num: 7,
    title: "A creator’s path, begun at last",
    blocks: [
      { t: 'p', text: "In August 2026, app development was going smoothly. But something felt missing. I had the sense I was using only half of what AI could do." },
      { t: 'p', text: "Around then I saw people doing creative work with AI. They weren’t just telling it what to do. These were works that used it really well, to the point that you could hardly tell." },
      { t: 'p', text: "Looking closely, though, I noticed that however good the model, unless a person works on it by hand, that awkwardness peculiar to AI remains. It imitates skillfully, but it doesn’t seem to know how to make something new the way a person does, if I can put it that way." },
      { t: 'p', text: "Seeing that, I knew. So this is it. I became convinced that if I took AI on not to do everything for me, but as a learning tool and an assistant that covers what I lack, I could try all the things I had always wanted to do, to my heart’s content. The first one I picked was writing a novel, which I had been meaning to do for so long." },
      { t: 'p', text: "My weakness as a writer was clear. As I described earlier, I struggled to come up with small episodes. So I used AI like a teacher and learned how to build them." },
      { t: 'p', text: "You break the main plot down into Part 1, Part 2 and so on, then give each part its own beginning, development, turn and conclusion. At each point you decide which characters appear and which stories and clues to give the reader. That is how the small episodes took shape." },
      { t: 'p', text: "After that it went smoothly. I divided those episodes into the smallest unit, the chapter, set beats for each one, and unlike before, the writing flowed without getting stuck. I still had to think about how to describe each scene, of course, but the story itself never stalled." },
      { t: 'p', text: "But I never handed over the writing of the text itself. I tried it once as a test, and, sorry to say this about AI, it really couldn’t write…. Enough to make me wonder how something so good at coding could be this bad at prose." },
      { t: 'p', text: "I revised it several times to see if I could save it, but the flow itself felt like AI, and I simply couldn’t use it. Readers would have torn it apart. The creative work itself, as I had suspected, was for a human to do." },
      { t: 'p', text: "In any case, that is how I was finally able to bring out the world I had been building in my head all this time." },
      { t: 'pitch', text: "It is an entertaining science-fiction novel set in a far future after the end of civilization. It reads lightly, but I try to put in deeper stories worth thinking about." },
      { t: 'p', text: "I submitted the result to a web novel platform, and now there are readers who wait for the next chapter every day. After a move to paid serialization that I never imagined, it recently reached 8th place in the SF tag’s 24-hour ranking. The next goal is an exclusive serialization, and I’m steadily working toward it." },
    ],
  },
  {
    num: 8,
    title: "Now",
    blocks: [
      { t: 'video', name: 'fatima-night', ratio: '16 / 9', alt: 'Looking at the camera in front of the basilica in Fátima at night', caption: 'August 2025, in Fátima, Portugal.' },
      { t: 'p', text: "And so I came to walk two paths at once, as a developer and as a novelist." },
      { t: 'p', text: "From here I want to branch out further." },
      { t: 'p', text: "I want to make games, compose music, draw comics, and even make animation." },
      { t: 'p', text: "To get there, I keep moving forward every day, not fast, but never stopping." },
      { t: 'p', text: "Just like when I walked 28 km a day and finished all 800." },
      { t: 'p', text: "Thank you for reading my humble story." },
      { t: 'p', text: "If the chance comes, I would love to talk in more depth." },
      { t: 'p', text: "Have a good day!" },
    ],
  },
];

export const closing = {
  links: [
    { label: 'Email', href: 'mailto:mikaelh1651@gmail.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/soohyeon-hwang-a06191265' },
    { label: 'GitHub', href: 'https://github.com/HwangSooHyeon' },
    // A path that starts with '/' is a file in public/. Regenerate this PDF after the folded work list changes.
    { label: 'Download resume (PDF)', href: '/hwangsoohyeon-resume-en.pdf' },
  ],
  summaryTitle: 'Career summary',
  career: [
    { period: '2026.09 ~ Present', role: 'Web novelist', detail: 'Serializing a long-form SF novel' },
    { period: '2026.07 ~ Present', role: 'Independent app development', detail: 'Wooyeon, Kotonoha' },
    { period: '2023.04 ~ 2025.04', role: 'Directional', detail: 'Frontend Developer' },
    { period: '2021.11 ~ 2022.08', role: 'Hecto Financial', detail: 'Backend Developer' },
  ],
  facts: [
    { label: 'Education', value: 'B.Eng. in Control and Instrumentation Engineering, Korea University (2013 ~ 2020). GPA 3.5/4.5, major GPA 3.81/4.5' },
    { label: 'Military service', value: 'Republic of Korea Air Force, Sergeant, completed service (2014 ~ 2016)' },
    { label: 'Skills', value: 'Dart, Flutter, Riverpod, GoRouter, Supabase, TypeScript, Next.js, Kotlin, Java, Python' },
    { label: 'Languages', value: 'Korean (native), English (advanced)' },
    { label: 'Awards', value: 'Top Excellence Award (team entry), 2nd Republic of Korea Air Force Idea Art Contest (2016)' },
  ],
};

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const ui = {
  lang: 'en',
  locale: 'en-US',
  ogLocale: 'en_US',
  name: 'SooHyeon Hwang',
  footer: '© 2026 SooHyeon Hwang',
  navLabel: 'On this page',
  navStory: 'Story',
  navResume: 'Resume',
  title: 'SooHyeon Hwang | Developer and Novelist',
  description: 'The story and resume of SooHyeon Hwang, who is walking two paths as a developer and a novelist.',
  // The link to the other language, written in that language.
  other: { path: '', lang: 'ko', label: '한국어', short: 'KO' },
  themeToDark: 'Switch to dark mode',
  themeToLight: 'Switch to light mode',
  graphLess: 'Less',
  graphMore: 'More',
  graphLabel: (total: number, from?: string) =>
    `${total.toLocaleString('en-US')} GitHub contributions ${from ? `since ${MONTHS[Number(from.slice(5, 7)) - 1]} ${from.slice(0, 4)}` : 'in the last year'}`,
  graphTable: 'See the numbers by month',
  graphDay: (date: string, count: number) => `${date.replaceAll('-', '.')}: ${count} ${count === 1 ? 'contribution' : 'contributions'}`,
  months: MONTHS.map((m) => m.slice(0, 3)),
};
