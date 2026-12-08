export const demoClasses = {
  film: {
    name: "Film Editing", chat: "The station bell",
    main: "Picture cuts and sound bridges", other: "Continuity and screen direction",
    mainFile: "sound-bridges", otherFile: "screen-direction",
    question: "How early do we hear the station bell?",
    answer: "The incoming sound starts 18 frames before the picture cuts. At 24 frames per second, that is a 0.75-second lead.",
    passage: "The bell starts 18 frames before the picture cuts. At 24 frames per second, the lead is 18 / 24 = 0.75 seconds.",
  },
  stats: {
    name: "Applied Statistics", chat: "The cinema survey",
    main: "Survey response and denominators", other: "Queue times and outliers",
    mainFile: "survey-response", otherFile: "queue-times",
    question: "What was the overall survey response rate?",
    answer: "The two screenings had 130 completed forms from 200 eligible invitations, giving a pooled response rate of 65%.",
    passage: "The cinema received 130 completed forms from 200 eligible invitations. The pooled response rate is 130 / 200 = 65%.",
  },
} as const;

export type DemoClass = keyof typeof demoClasses;
export const demoScreens = ["home", "drawer", "chatDrawer", "libraryDrawer", "search", "classList", "chat", "excerpt", "page", "new", "documents", "progress", "themes", "readingRoom", "observatory", "cherryGrove", "nightCircuit"] as const;
export type DemoScreen = typeof demoScreens[number];
export const imageRoot = "/projects/rag-scholar/";

export function demoImage(course: DemoClass, screen: DemoScreen | "homeNew", appearance: "light" | "dark" = "light") {
  if (appearance === "dark") return imageRoot + "iphone/dark/" + course + "-" + screen + ".webp";
  if (course === "film") {
    if (screen === "home") return imageRoot + "ios-home.webp";
    if (screen === "excerpt") return imageRoot + "ios-answer.webp";
    if (screen === "chat") return imageRoot + "ios-answer-closed.webp";
  }
  return imageRoot + "iphone/" + course + "-" + screen + ".webp";
}

export function demoViewId(course: DemoClass, screen: DemoScreen) {
  if (course === "film") {
    if (screen === "home") return "rag-home";
    if (screen === "excerpt") return "rag-answer";
    if (screen === "chat") return "rag-source-closed";
  }
  return "rag-iphone-" + course + "-" + screen;
}

export function demoScreenInfo(course: DemoClass, screen: DemoScreen) {
  const c = demoClasses[course];
  switch (screen) {
    case "home": {
      const artwork = course === "film" ? "a film-editing bench with two reels" : "a Galton board and a scatterplot";
      return { title: c.name + " · Home", fact: "The banner shows " + artwork + ". Tap the main chat button or swipe left to open the current conversation. Recent chats include “" + c.chat + "”. New chat opens a fresh question." };
    }
    case "drawer": case "chatDrawer": case "libraryDrawer":
      return { title: "Classes", fact: "The class switcher shows Film Editing, Applied Statistics and the recent conversations for " + c.name + ". Search finds chats across courses." };
    case "search": return { title: "Search classes and chats", fact: "Searching for “cinema” in the class switcher finds The cinema survey in Applied Statistics." };
    case "classList": return { title: "Manage classes", fact: "Manage classes lists the student’s courses. A student can add a class, change its details or open it here." };
    case "chat": return { title: c.chat, fact: c.question + " " + c.answer + " Open the source beneath the answer to check it." };
    case "excerpt": return { title: "Cited passage", fact: "The expanded citation quotes " + c.main + ", page 2. “" + c.passage + "”" };
    case "page": return { title: "Original PDF · page 2", fact: "The original “" + c.main + "” handout is open at the cited passage on page 2. The full two-page PDF is available to read." };
    case "new": return { title: c.name + " · New chat", fact: "The question field opens beneath a link to the two readings in the class library. In this demo the sample question is “" + c.question + "”" };
    case "documents": return { title: c.name + " · Library", fact: "The Library holds “" + c.main + "” and “" + c.other + "”. Open either handout, switch classes here, or tap Home to return to your work." };
    case "progress": return { title: "Learning progress", fact: "Home opens a record of the student’s earned points and study achievements. The Themes tab shows what those points can unlock." };
    case "themes": return { title: "Themes", fact: "The gallery shows four illustrated study settings. Tap a cover to see how it looks on this class’s Home. Earned points and unlocked themes follow the student across classes." };
    case "readingRoom": return { title: "Reading Room · Theme preview", fact: "The included theme leaves the subject illustration in its original colours on " + c.name + " Home." };
    case "observatory": return { title: "Observatory · Theme preview", fact: "A telescope dome on a moonlit ridge appears beside the class illustration. The theme costs 10 study points." };
    case "cherryGrove": return { title: "Cherry Grove · Theme preview", fact: "A flowering cherry bough and a still pond appear beside the class illustration. The theme costs 15 study points." };
    case "nightCircuit": return { title: "Night Circuit · Theme preview", fact: "An amber-lit tram crosses the dark city beside the class illustration. The theme costs 20 study points." };
  }
}
