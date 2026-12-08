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
export const demoScreens = ["home", "drawer", "classList", "chat", "excerpt", "page", "new", "documents", "readingList", "progress", "themes", "observatory"] as const;
export type DemoScreen = typeof demoScreens[number];
export const imageRoot = "/projects/rag-scholar/";

export function demoImage(course: DemoClass, screen: DemoScreen) {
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
    case "home": return { title: c.name + " · Home", fact: "The illustrated Home shows learning progress and the recent chat “" + c.chat + "”. Swipe left for chat, or tap the class name to switch courses." };
    case "drawer": return { title: "Classes", fact: "The class drawer opens from the leading edge of Home. Film Editing and Applied Statistics each have their own readings and chat history." };
    case "classList": return { title: "Your classes", fact: "The Classes tab lists the two courses and recent chats for the selected class. Selecting a course opens its Home." };
    case "chat": return { title: c.chat, fact: c.question + " " + c.answer + " Open the source beneath the answer to check it." };
    case "excerpt": return { title: "Cited passage", fact: "The expanded citation quotes " + c.main + ", page 2. “" + c.passage + "”" };
    case "page": return { title: "Original PDF · page 2", fact: "The original “" + c.main + "” handout is open at the cited passage on page 2. The full two-page PDF is available to read." };
    case "new": return { title: c.name + " · New chat", fact: "The new conversation shows both class readings. The sample question is “" + c.question + "”" };
    case "documents": return { title: c.name + " · Documents", fact: "This class contains “" + c.main + "” and “" + c.other + "”. Both original handouts are available to open." };
    case "readingList": return { title: c.name + " · Class readings", fact: "The document sheet opens over the conversation. It lists “" + c.main + "” and “" + c.other + "”. Done returns to the same chat." };
    case "progress": return { title: "Learning progress", fact: "Home opens a record of the student’s earned points and study achievements. The Themes tab shows what those points can unlock." };
    case "themes": return { title: "Themes", fact: "The themes gallery shows illustrated choices for the student’s workspace. Study points and unlocked themes belong to the student across their classes." };
    case "observatory": return { title: "Observatory · Theme preview", fact: "The native theme sheet previews Observatory’s artwork and colours. The student can decide whether to spend their earned points to use it." };
  }
}
