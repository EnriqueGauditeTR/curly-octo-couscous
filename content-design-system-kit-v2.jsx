import { useState } from "react";

const modules = [
  {
    id: 1,
    emoji: "🎚️",
    title: "Voice & Tone Dial",
    color: "#E8F4FD",
    accent: "#1A56DB",
    sections: [
      {
        type: "intro",
        content: "OK so here's the thing people always mix up — your voice is who you are, your tone is how you're feeling in the moment. Think of it like this: you're always you, but you speak differently at a job interview vs. a friend's birthday. Same person, different energy. This dial helps you figure out which mode fits which product moment. 👇"
      },
      {
        type: "dial",
        items: [
          {
            level: "Formal",
            icon: "◼",
            color: "#1A56DB",
            context: "Legal notices, compliance screens, errors with real consequences",
            example_before: "Your account has been suspended due to a violation of our terms of service.",
            example_after: "Your account has been suspended. This happens when our terms of service are violated. Contact support to resolve this.",
            why: "Even in serious moments, you can still be clear and helpful! The original is passive and cold. The rewrite owns the situation and tells them what to do — still formal, just not robotic."
          },
          {
            level: "Professional",
            icon: "◆",
            color: "#6366F1",
            context: "Onboarding flows, settings pages, feature explanations",
            example_before: "Configure your notification preferences to receive updates.",
            example_after: "Choose how you want to hear from us. You can change this any time.",
            why: "Professional doesn't have to mean stiff! 'Configure' is tech-speak. 'Choose' is human. This is the tone you'd use with a colleague you respect but haven't known forever."
          },
          {
            level: "Conversational",
            icon: "●",
            color: "#8B5CF6",
            context: "Empty states, tooltips, helpful nudges, success messages",
            example_before: "No items found. Create a new item to get started.",
            example_after: "Nothing here yet. Add your first item to get things moving.",
            why: "This is my favourite zone tbh — warm enough to feel human, clear enough to actually help. Short sentences, active verbs. 'Get things moving' has momentum. 'Get started' is generic."
          },
          {
            level: "Warm",
            icon: "♥",
            color: "#EC4899",
            context: "Celebrations, milestones, those lovely little win moments",
            example_before: "Congratulations. You have completed the setup process.",
            example_after: "You're all set! Everything's ready to go. 🎉",
            why: "Save this one for genuine moments — it lands so much better when it's earned. Overuse it and it starts to feel like that colleague who says 'amazing!' about everything. Use it sparingly and it actually means something."
          }
        ]
      },
      {
        type: "rule",
        title: "The rule I live by ✨",
        content: "Match your tone to the emotional stakes of the moment. High stakes (errors, data loss, billing issues) = dial it more formal. Low stakes (empty states, fun tips) = dial it warmer. And please, please never use a warm bubbly tone for an error message — it feels like someone laughing while your house is on fire."
      }
    ]
  },
  {
    id: 2,
    emoji: "🧩",
    title: "UI Pattern Library",
    color: "#F0FDF4",
    accent: "#16A34A",
    sections: [
      {
        type: "intro",
        content: "These are the 12 UI moments that come up on literally every product, every team, every time. Instead of writing from scratch each time (or worse, copying something random from another app), here's a starting point with the copy, why it works, and the mistake I see teams make over and over. Steal freely! 🙌"
      },
      {
        type: "patterns",
        items: [
          {
            category: "Empty States",
            patterns: [
              {
                name: "First use (nothing yet)",
                copy: "[Icon]\nYou haven't added any [items] yet.\n[Add your first one →]",
                why: "Lead with what's possible, not what's missing — there's a big difference! This copy treats the empty state as an invitation, not a dead end. Always end with a clear next action.",
                mistake: "\"No [items] found.\" 😬 Sounds like a search result. It's giving 'broken' when really it's just 'new'."
              },
              {
                name: "No search results",
                copy: "No results for \"[search term]\"\nTry a different spelling, or search for something broader.",
                why: "Echo back what they searched for — it shows the system heard them. Then give two actual paths forward. Don't just say 'nothing here' and leave them stranded!",
                mistake: "\"No results found.\" Full stop. Nothing. The conversation just... ends. Give them somewhere to go!"
              },
              {
                name: "Empty feed / no activity",
                copy: "Nothing here yet.\nActivity will appear here as you [use the feature].",
                why: "Set the expectation so they don't think something is broken. 'Yet' does a lot of heavy lifting — it implies this space will come alive. Tiny word, big difference.",
                mistake: "Just an illustration and silence. Users will genuinely think the feature is broken."
              }
            ]
          },
          {
            category: "Error Messages",
            patterns: [
              {
                name: "Form validation (inline)",
                copy: "Enter a valid email address\n(e.g. name@example.com)",
                why: "Name the problem AND show the solution in the same breath. No blame, no 'invalid input' (which tells them nothing). Show them exactly what you need.",
                mistake: "\"Invalid email.\" That's it. How is that helpful?! Tell them what format you actually want."
              },
              {
                name: "System / server error",
                copy: "Something went wrong on our end.\nWe're working on it — try again in a few minutes.",
                why: "Own it! Say 'our end'. Give a rough timeframe so they know it's not permanent. This copy is honest without being dramatic.",
                mistake: "\"Error 500\" or \"An unexpected error occurred.\" Cold, technical, and gives them zero idea what to do next."
              },
              {
                name: "404 Page",
                copy: "We can't find that page.\nIt may have moved or the link might be broken.\n[Go to homepage]  [Search]",
                why: "Neutral tone, two exits, no drama. The goal is to get them back on track quickly — not to make them feel lost or entertain them.",
                mistake: "Overly clever/jokey 404s. Fun the first time, genuinely annoying when you're trying to find something important."
              }
            ]
          },
          {
            category: "Actions & Confirmations",
            patterns: [
              {
                name: "Destructive action warning",
                copy: "Delete [item name]?\nThis can't be undone. All associated [data] will be removed.\n[Cancel]  [Delete [item name]]",
                why: "Use the real item name — it snaps people into attention. Spell out exactly what will disappear. Make Cancel the path of least resistance. This copy respects that deletion is a big deal.",
                mistake: "\"Are you sure?\" Sure about WHAT? Vague copy for a scary action = users clicking through without reading = angry support tickets."
              },
              {
                name: "Success toast",
                copy: "[Item] saved.\n[Undo]",
                why: "Short, specific, and gives them an out. 'Saved' is better than 'Success!' because it tells you *what* was saved. Undo is a gift — offer it whenever you can.",
                mistake: "\"Success!\" 🙃 Congrats, your... thing... succeeded? At... something? Be specific!"
              },
              {
                name: "Permission request",
                copy: "Allow [App] to access your [camera/location]?\n[Feature name] needs this to [specific benefit].\n[Allow]  [Not now]",
                why: "Lead with the why, not the ask. People say yes when they understand the benefit. And 'Not now' is so much softer than 'Deny' — it keeps the door open.",
                mistake: "Requesting permissions with zero context. Users will tap Deny so fast. They need a reason!"
              }
            ]
          },
          {
            category: "Flow States",
            patterns: [
              {
                name: "Loading state",
                copy: "Loading your [content]…",
                why: "Name what's loading! It makes the wait feel purposeful. A spinner with no context is mysterious in a bad way — users wonder if it's stuck.",
                mistake: "Just \"Loading...\" or worse, nothing at all. Silence during wait states = anxiety."
              },
              {
                name: "Onboarding tooltip",
                copy: "[Feature name]\n[One sentence: what it does + why it's useful.]\n[Got it]  [Learn more]",
                why: "Start with the feature name so they can find it again later. One benefit, not a feature dump. Give them an out ('Got it') so it doesn't feel like a lecture.",
                mistake: "Starting with 'Welcome to...' or writing 4 sentences. No one reads tooltips that long — they just dismiss them."
              },
              {
                name: "Completion / milestone",
                copy: "You've [completed X]! 🎉\n[What happens next, or what they've unlocked.]\n[Continue →]",
                why: "Celebrate the win AND keep the momentum going. Don't dead-end on a congratulations screen with nowhere to go — that's where users drop off.",
                mistake: "\"Congratulations on completing the onboarding checklist.\" Corporate, flat, and weirdly formal for what should be a fun moment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 3,
    emoji: "📐",
    title: "Grammar & Mechanics",
    color: "#FFFBEB",
    accent: "#D97706",
    sections: [
      {
        type: "intro",
        content: "I know, I know — grammar sounds boring. But honestly? These are the things that make your product feel polished and considered vs. thrown together. The good news is there are only a handful of rules that actually matter for UI copy, and once your team knows them, you stop having the same debates in every design review. Let's go! 🤓"
      },
      {
        type: "rules",
        items: [
          {
            category: "Capitalisation",
            rules: [
              { rule: "UI labels & buttons", do: "Save changes", dont: "Save Changes", note: "Sentence case for almost everything — it's friendlier and more readable" },
              { rule: "Feature names", do: "Dashboard, Settings, Inbox", dont: "dashboard, settings, inbox", note: "Title case when it's a proper name, like a place" },
              { rule: "Error messages", do: "Something went wrong.", dont: "Something Went Wrong.", note: "Sentence case + full stop. Title case makes it feel like a headline" },
              { rule: "Navigation items", do: "My account", dont: "My Account", note: "Sentence case unless it's a named feature — this one trips people up a lot!" }
            ]
          },
          {
            category: "Punctuation",
            rules: [
              { rule: "Buttons & CTAs", do: "Get started", dont: "Get started.", note: "No full stop on buttons — they're labels, not sentences" },
              { rule: "Short field labels", do: "First name", dont: "First name.", note: "Same rule — labels don't need full stops" },
              { rule: "Full sentences", do: "Your changes have been saved.", dont: "Your changes have been saved", note: "If it's a complete sentence in body copy, yes to the full stop" },
              { rule: "Lists in UI", do: "Use dashes (–)", dont: "• bullet points", note: "Dashes just look more designed in a UI context — try it!" }
            ]
          },
          {
            category: "Button Labels",
            rules: [
              { rule: "Always verb-first", do: "Save draft", dont: "Draft saving", note: "Verb-first tells users exactly what's about to happen" },
              { rule: "Be specific (especially for scary stuff)", do: "Delete account", dont: "Confirm", note: "'Confirm' what exactly?? Vague labels on destructive actions are a no from me" },
              { rule: "Kill 'Click here'", do: "Download report", dont: "Click here to download", note: "The click is implied — the label should describe the outcome" },
              { rule: "Match the real outcome", do: "Send message", dont: "Submit", note: "'Submit' is form-speak leftover from the 90s. Use the actual action!" }
            ]
          },
          {
            category: "Numbers & Dates",
            rules: [
              { rule: "Numbers in copy", do: "3 items, 10 users", dont: "three items, ten users", note: "Always use numerals in UI — they're faster to scan" },
              { rule: "Date format", do: "12 Jan 2024 or Jan 12, 2024", dont: "12/01/24", note: "Ambiguous formats cause real confusion across regions — spell out the month!" },
              { rule: "Relative time", do: "2 hours ago, Yesterday", dont: "14:32:07 ago", note: "Under 7 days? Go relative. It feels human." },
              { rule: "Big numbers", do: "1,200 / 10K / 1.2M", dont: "1200 / 10000 / 1200000", note: "Format for human readability, not database output" }
            ]
          },
          {
            category: "Plain Language",
            rules: [
              { rule: "Keep sentences short", do: "Aim for under 20 words", dont: "Long, clause-heavy sentences that require re-reading", note: "Short sentences lower cognitive load — huge for error states especially" },
              { rule: "Active voice", do: "We deleted your file", dont: "Your file was deleted", note: "Active voice = ownership. Passive voice = sneaky, nobody's fault" },
              { rule: "Ditch the jargon", do: "Sync your calendar", dont: "Initiate calendar integration", note: "Use the word your user uses, not the word your engineer uses" },
              { rule: "Use contractions!", do: "You're all set. We'll email you.", dont: "You are all set. We will email you.", note: "Contractions are warmer and read faster. Don't be afraid of them." }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 4,
    emoji: "🤝",
    title: "Inclusive Language",
    color: "#FDF4FF",
    accent: "#9333EA",
    sections: [
      {
        type: "intro",
        content: "This one's close to my heart. The words we choose in a product tell users who we built it for — and who we didn't. The good news is that writing inclusively isn't about policing language or memorising a huge rulebook. It's mostly about pausing and asking: could this word land differently for someone who isn't like me? Here's a cheat sheet to get you started. 💜"
      },
      {
        type: "swaps",
        categories: [
          {
            name: "Ability & Access",
            items: [
              { avoid: "Disabled users", use: "Users with disabilities / people who use assistive tech" },
              { avoid: "Crippled / broken feature", use: "Limited / degraded / unavailable feature" },
              { avoid: "Blind to / tone-deaf", use: "Unaware of / missing the mark" },
              { avoid: "Normal users", use: "Most users / users without [specific need]" },
              { avoid: "Sanity check", use: "Quick review / sense check" }
            ]
          },
          {
            name: "Gender",
            items: [
              { avoid: "Hey guys", use: "Hey everyone / Hi team / Hello!" },
              { avoid: "Manpower / man-hours", use: "Workforce / hours / effort" },
              { avoid: "He/she (generic)", use: "They / their (singular is totally fine!)" },
              { avoid: "Salesman / businessman", use: "Sales rep / professional" },
              { avoid: "Master / slave (technical)", use: "Primary / replica or leader / follower" }
            ]
          },
          {
            name: "Culture & Context",
            items: [
              { avoid: "Blacklist / whitelist", use: "Blocklist / allowlist" },
              { avoid: "Native feature", use: "Built-in feature" },
              { avoid: "Grandfathered in", use: "Legacy plan / previously enrolled" },
              { avoid: "Tribe / pow-wow", use: "Team / community / meeting" },
              { avoid: "First world problems", use: "[Just... avoid this one entirely 😬]" }
            ]
          },
          {
            name: "Violence & Harm",
            items: [
              { avoid: "Kill the process / kill switch", use: "Stop the process / emergency off" },
              { avoid: "Nuke it / blow it up", use: "Delete / remove / clear all" },
              { avoid: "Shoot me an email", use: "Send me an email / drop me a note" },
              { avoid: "War room", use: "Situation room / crisis response" },
              { avoid: "Deadline", use: "Due date / target date (when context calls for it)" }
            ]
          }
        ]
      },
      {
        type: "rule",
        title: "My guiding principle 💜",
        content: "Default to words that work for your widest possible audience. If a term has a loaded history, there's almost always a neutral alternative that says the same thing just as clearly. When you're not sure? Test your copy with someone outside your immediate team. Fresh eyes catch things we're blind to after staring at something for weeks."
      }
    ]
  },
  {
    id: 5,
    emoji: "✅",
    title: "Copy Shipping Checklist",
    color: "#F0F9FF",
    accent: "#0284C7",
    sections: [
      {
        type: "intro",
        content: "This is the thing I wish every designer would paste into their Figma files as a sticky note. Eight questions. Answer yes to all of them before copy goes to dev. Trust me, it'll save you a comment thread at 4pm on a Friday. 😅"
      },
      {
        type: "checklist",
        title: "Can you say yes to all of these before it ships?",
        items: [
          {
            number: "01",
            question: "Is every word actually necessary?",
            prompt: "Read it out loud. Remove every word that doesn't change the meaning. If it still makes sense, you didn't need it."
          },
          {
            number: "02",
            question: "Does it tell the user what to do next?",
            prompt: "Every screen needs one clear action. Look at your copy — does it point there? Or is it just describing what the user can already see?"
          },
          {
            number: "03",
            question: "Is the tone right for this moment?",
            prompt: "Check back against the Voice & Tone dial. Errors should never sound warm and breezy. Wins shouldn't sound like a legal notice."
          },
          {
            number: "04",
            question: "Would someone new to the product understand it?",
            prompt: "Strip out internal names, acronyms, and jargon. If you need them, explain them right there inline."
          },
          {
            number: "05",
            question: "Does it follow the Grammar & Mechanics rules?",
            prompt: "Capitalisation, punctuation, button labels, plain language. Quick check — it takes 30 seconds and prevents a lot of back-and-forth."
          },
          {
            number: "06",
            question: "Has it passed the inclusive language check?",
            prompt: "Run it against the swap table in Module 4. It only takes a minute and it genuinely matters."
          },
          {
            number: "07",
            question: "Does it hold up at its smallest size?",
            prompt: "Test on mobile. If it wraps awkwardly or gets truncated, the copy needs to flex. Shorter is usually better here."
          },
          {
            number: "08",
            question: "Has someone who isn't you read it?",
            prompt: "If it makes sense to someone outside the project — a teammate, a friend, literally anyone — it's ready. Fresh eyes are gold."
          }
        ]
      }
    ]
  },
  {
    id: 6,
    emoji: "📋",
    title: "Placeholder Copy System",
    color: "#FFF7F0",
    accent: "#EA580C",
    sections: [
      {
        type: "intro",
        content: "Can we talk about Lorem Ipsum for a second? I love it as a concept but it makes prototypes look fake, and when things look fake, stakeholders focus on the wrong things in reviews. These are realistic placeholders for the most common UI components — click any of them to copy! Use them and watch your presentations suddenly look 10x more credible. 🙌"
      },
      {
        type: "placeholders",
        items: [
          {
            category: "People & Names",
            note: "✨ Quick tip: use a mix of name origins! Defaulting to Anglo-American names only signals who you assumed your user would be. These sets are intentionally diverse.",
            sets: [
              { label: "Full names (set A)", values: ["Alex Rivera", "Priya Mehta", "Jordan Walsh", "Yuki Tanaka", "Sam Okonkwo"] },
              { label: "Full names (set B)", values: ["Maya Chen", "Daniel Osei", "Fatima Al-Hassan", "Chris Novak", "Leila Moradi"] },
              { label: "Usernames", values: ["alexr", "priyam", "jordanw", "yukitan", "samokonkwo"] },
              { label: "Job titles", values: ["Product Manager", "Senior Designer", "Engineering Lead", "Growth Analyst", "Content Strategist"] }
            ]
          },
          {
            category: "Dates & Times",
            sets: [
              { label: "Relative (feels human!)", values: ["Just now", "2 minutes ago", "1 hour ago", "Yesterday", "3 days ago"] },
              { label: "Absolute dates", values: ["12 Jan 2024", "Mar 3, 2024", "April 22, 2024", "15 Jun 2024", "Aug 1, 2024"] },
              { label: "Task deadlines", values: ["Due today", "Due tomorrow", "Due in 3 days", "Overdue by 1 day", "Completed 5 Jan"] }
            ]
          },
          {
            category: "Notifications",
            sets: [
              { label: "Mentions", values: ["Alex Rivera mentioned you in Project Kickoff", "Priya Mehta replied to your comment", "Jordan Walsh assigned a task to you"] },
              { label: "System alerts", values: ["Your export is ready to download", "Your plan renews in 3 days", "New sign-in from Chrome on Mac"] },
              { label: "Activity updates", values: ["Homepage copy updated by Maya Chen", "3 comments added to Design Review", "Milestone reached: 100 users 🎉"] }
            ]
          },
          {
            category: "Emails & Companies",
            sets: [
              { label: "Email addresses", values: ["alex.rivera@company.com", "priya.m@startup.io", "jordan@freelance.co", "y.tanaka@corp.jp"] },
              { label: "Company names", values: ["Meridian Labs", "Stackflow Inc", "Cove Studio", "Luminary Group", "Orbit Systems"] },
              { label: "Domains", values: ["meridianlabs.com", "stackflow.io", "cove.studio", "luminarygroup.co", "orbitsys.com"] }
            ]
          },
          {
            category: "Projects & Files",
            sets: [
              { label: "Project names", values: ["Q1 Product Launch", "Design System Refresh", "Onboarding Redesign", "Mobile App v2", "API Documentation"] },
              { label: "File names", values: ["Homepage_copy_v3.doc", "Brand_guidelines_2024.pdf", "User_research_report.pdf", "Sprint_22_notes.md"] },
              { label: "Status labels", values: ["In progress", "Needs review", "Blocked", "Ready for dev", "Shipped ✓"] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 7,
    emoji: "📣",
    title: "When to Bring in a Content Designer",
    color: "#FFF1F2",
    accent: "#E11D48",
    sections: [
      {
        type: "intro",
        content: "OK, this one's a little different — it's a guide for PMs, founders, and designers who aren't sure when a content specialist adds value. Spoiler: usually earlier than you think! Here are six signals I've seen over and over again that mean it's time to have the conversation. 👇"
      },
      {
        type: "triggers",
        items: [
          {
            number: "01",
            signal: "Your onboarding isn't converting and you're not sure why",
            detail: "If users are dropping off during signup or first use, the instinct is usually to redesign the UI. But honestly? It's often what the UI is saying — or isn't saying — that's creating the friction. Content designers are trained to find exactly where users lose confidence and fix the language causing it.",
            cost: "Onboarding drop-off averages 40–60% across SaaS products. A 10% improvement compounds across every cohort you ever acquire."
          },
          {
            number: "02",
            signal: "Your top support tickets are about confusion, not bugs",
            detail: "If your most common support topics are 'how do I...' or 'what does X mean' — that's a content problem, not a product problem. Good in-product copy pre-answers those questions before users even need to ask. It's basically writing your way out of a support backlog.",
            cost: "Each avoidable support ticket costs roughly $8–25 to resolve. Content fixes are one-time investments."
          },
          {
            number: "03",
            signal: "You're building or refreshing a design system",
            detail: "A design system without content guidelines is like a house with beautiful furniture and no floor plan. You'll end up with inconsistent button labels, different error message styles, empty states that feel off — even when the visual components are perfectly consistent. Content design belongs in the system from day one.",
            cost: "Retrofitting content standards after a design system launches costs 3–5x more than building them in from the start."
          },
          {
            number: "04",
            signal: "You're entering a new market or audience",
            detail: "Localisation isn't just translation — it's a whole different discipline. Tone, idiom, cultural context, reading patterns — they all shift. A content designer who understands this can help you avoid the kind of copy that technically translates but lands completely wrong for your new audience.",
            cost: "Culturally off-key UI copy is one of the most common reasons new market launches underperform expectations."
          },
          {
            number: "05",
            signal: "Different teams are writing your product differently",
            detail: "When marketing says 'workspace', product says 'project', and support says 'account' — all for the same thing — users notice. They might not be able to articulate why, but the inconsistency erodes trust. A content designer builds the governance and shared language that makes one voice possible across your whole organisation.",
            cost: "Brand inconsistency measurably reduces customer trust — and it's one of those things that's much harder to fix once it's embedded."
          },
          {
            number: "06",
            signal: "You're redesigning a core flow",
            detail: "Visual redesigns that don't include content redesigns often don't move the metrics they were supposed to. The copy is part of the UX — it's not a layer you apply on top at the end. Bring content into the conversation at the wireframe stage and you'll save yourself a lot of late-stage scrambling.",
            cost: "Late-stage copy changes are genuinely one of the top causes of redesign delays. I've seen it so many times."
          }
        ]
      },
      {
        type: "cta",
        heading: "Does any of this sound familiar? 👋",
        body: "I help product teams, startups, and design agencies work through exactly these kinds of problems — from one-off content audits to being embedded as a content design partner for a sprint or a season.",
        action: "Book a free 20-min chat → [yourwebsite.com/call]",
        note: "No pitch, promise. Just a conversation about what's getting in the way and whether I can help."
      }
    ]
  }
];

function VoiceToneModule({ sections }) {
  const [active, setActive] = useState(0);
  const dial = sections.find(s => s.type === "dial");
  const intro = sections.find(s => s.type === "intro");
  const rule = sections.find(s => s.type === "rule");
  return (
    <div>
      <p className="text-gray-600 mb-6 leading-relaxed">{intro.content}</p>
      <div className="flex gap-2 mb-6 flex-wrap">
        {dial.items.map((item, i) => (
          <button key={i} onClick={() => setActive(i)}
            className="px-4 py-2 rounded-full text-sm font-medium transition-all"
            style={{ background: active === i ? item.color : "#F3F4F6", color: active === i ? "#fff" : "#374151" }}>
            {item.icon} {item.level}
          </button>
        ))}
      </div>
      {dial.items[active] && (
        <div className="rounded-2xl border border-gray-100 p-6 mb-6" style={{ background: "#FAFAFA" }}>
          <div className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: dial.items[active].color }}>
            Best for: {dial.items[active].context}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="bg-red-50 rounded-xl p-4 border border-red-100">
              <div className="text-xs font-bold text-red-500 mb-2 uppercase tracking-wide">😬 Before</div>
              <p className="text-sm text-gray-700 leading-relaxed">{dial.items[active].example_before}</p>
            </div>
            <div className="bg-green-50 rounded-xl p-4 border border-green-100">
              <div className="text-xs font-bold text-green-600 mb-2 uppercase tracking-wide">✨ After</div>
              <p className="text-sm text-gray-700 leading-relaxed">{dial.items[active].example_after}</p>
            </div>
          </div>
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">Why it works: </span>
            <span className="text-sm text-gray-600">{dial.items[active].why}</span>
          </div>
        </div>
      )}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <div className="text-xs font-bold text-amber-700 uppercase tracking-wide mb-1">{rule.title}</div>
        <p className="text-sm text-amber-900 leading-relaxed">{rule.content}</p>
      </div>
    </div>
  );
}

function PatternLibraryModule({ sections }) {
  const [activeCategory, setActiveCategory] = useState(0);
  const [activePattern, setActivePattern] = useState(0);
  const intro = sections.find(s => s.type === "intro");
  const patterns = sections.find(s => s.type === "patterns");
  const cat = patterns.items[activeCategory];
  const pattern = cat?.patterns[activePattern];

  return (
    <div>
      <p className="text-gray-600 mb-6 leading-relaxed">{intro.content}</p>
      <div className="flex gap-2 mb-4 flex-wrap">
        {patterns.items.map((cat, i) => (
          <button key={i} onClick={() => { setActiveCategory(i); setActivePattern(0); }}
            className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
            style={{ background: activeCategory === i ? "#16A34A" : "#F3F4F6", color: activeCategory === i ? "#fff" : "#374151" }}>
            {cat.category}
          </button>
        ))}
      </div>
      <div className="flex gap-2 mb-6 flex-wrap">
        {cat?.patterns.map((p, i) => (
          <button key={i} onClick={() => setActivePattern(i)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all border"
            style={{ background: activePattern === i ? "#F0FDF4" : "#fff", borderColor: activePattern === i ? "#16A34A" : "#E5E7EB", color: activePattern === i ? "#16A34A" : "#6B7280" }}>
            {p.name}
          </button>
        ))}
      </div>
      {pattern && (
        <div className="space-y-4">
          <div className="bg-gray-900 rounded-2xl p-5">
            <div className="text-xs font-bold text-green-400 mb-3 uppercase tracking-wide">📋 Copy (steal this!)</div>
            <pre className="text-green-300 text-sm font-mono leading-relaxed whitespace-pre-wrap">{pattern.copy}</pre>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-50 rounded-xl p-4 border border-green-100">
              <div className="text-xs font-bold text-green-600 mb-2 uppercase tracking-wide">✨ Why it works</div>
              <p className="text-sm text-gray-700 leading-relaxed">{pattern.why}</p>
            </div>
            <div className="bg-red-50 rounded-xl p-4 border border-red-100">
              <div className="text-xs font-bold text-red-500 mb-2 uppercase tracking-wide">😬 Common mistake</div>
              <p className="text-sm text-gray-700 leading-relaxed">{pattern.mistake}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function GrammarModule({ sections }) {
  const [activeCategory, setActiveCategory] = useState(0);
  const intro = sections.find(s => s.type === "intro");
  const rules = sections.find(s => s.type === "rules");
  const cat = rules.items[activeCategory];
  return (
    <div>
      <p className="text-gray-600 mb-6 leading-relaxed">{intro.content}</p>
      <div className="flex gap-2 mb-6 flex-wrap">
        {rules.items.map((cat, i) => (
          <button key={i} onClick={() => setActiveCategory(i)}
            className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
            style={{ background: activeCategory === i ? "#D97706" : "#F3F4F6", color: activeCategory === i ? "#fff" : "#374151" }}>
            {cat.category}
          </button>
        ))}
      </div>
      <div className="rounded-2xl border border-gray-100 overflow-hidden">
        <div className="grid grid-cols-4 bg-amber-50 px-4 py-3 border-b border-gray-100">
          {["Rule", "✅ Do this", "❌ Not this", "Why it matters"].map(h => (
            <div key={h} className="text-xs font-bold text-amber-800 uppercase tracking-wide">{h}</div>
          ))}
        </div>
        {cat?.rules.map((r, i) => (
          <div key={i} className="grid grid-cols-4 px-4 py-4 border-b border-gray-50 last:border-0"
            style={{ background: i % 2 === 0 ? "#fff" : "#FAFAFA" }}>
            <div className="text-sm font-medium text-gray-700 pr-3">{r.rule}</div>
            <div className="text-sm text-green-700 bg-green-50 rounded-lg px-2 py-1 mr-2 h-fit font-mono text-xs">{r.do}</div>
            <div className="text-sm text-red-600 bg-red-50 rounded-lg px-2 py-1 mr-2 h-fit font-mono text-xs line-through">{r.dont}</div>
            <div className="text-xs text-gray-500 leading-relaxed">{r.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InclusiveModule({ sections }) {
  const [activeCategory, setActiveCategory] = useState(0);
  const intro = sections.find(s => s.type === "intro");
  const swaps = sections.find(s => s.type === "swaps");
  const rule = sections.find(s => s.type === "rule");
  const cat = swaps.categories[activeCategory];
  return (
    <div>
      <p className="text-gray-600 mb-6 leading-relaxed">{intro.content}</p>
      <div className="flex gap-2 mb-6 flex-wrap">
        {swaps.categories.map((c, i) => (
          <button key={i} onClick={() => setActiveCategory(i)}
            className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
            style={{ background: activeCategory === i ? "#9333EA" : "#F3F4F6", color: activeCategory === i ? "#fff" : "#374151" }}>
            {c.name}
          </button>
        ))}
      </div>
      <div className="rounded-2xl border border-gray-100 overflow-hidden mb-6">
        <div className="grid grid-cols-2 bg-purple-50 px-5 py-3 border-b border-gray-100">
          <div className="text-xs font-bold text-purple-700 uppercase tracking-wide">😬 Avoid</div>
          <div className="text-xs font-bold text-purple-700 uppercase tracking-wide">✨ Use instead</div>
        </div>
        {cat?.items.map((item, i) => (
          <div key={i} className="grid grid-cols-2 px-5 py-3 border-b border-gray-50 last:border-0"
            style={{ background: i % 2 === 0 ? "#fff" : "#FAFAFA" }}>
            <div className="text-sm text-red-600 line-through pr-4">{item.avoid}</div>
            <div className="text-sm text-green-700 font-medium">{item.use}</div>
          </div>
        ))}
      </div>
      <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
        <div className="text-xs font-bold text-purple-700 uppercase tracking-wide mb-1">{rule.title}</div>
        <p className="text-sm text-purple-900 leading-relaxed">{rule.content}</p>
      </div>
    </div>
  );
}

function ChecklistModule({ sections }) {
  const [checked, setChecked] = useState({});
  const intro = sections.find(s => s.type === "intro");
  const checklist = sections.find(s => s.type === "checklist");
  const allChecked = checklist.items.every((_, i) => checked[i]);
  const count = Object.values(checked).filter(Boolean).length;
  return (
    <div>
      <p className="text-gray-600 mb-6 leading-relaxed">{intro.content}</p>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-semibold text-gray-700">{checklist.title}</p>
        <span className="text-sm font-bold px-3 py-1 rounded-full" style={{ background: allChecked ? "#DCFCE7" : "#F3F4F6", color: allChecked ? "#16A34A" : "#6B7280" }}>
          {count}/{checklist.items.length} ✓
        </span>
      </div>
      <div className="space-y-3">
        {checklist.items.map((item, i) => (
          <div key={i}
            onClick={() => setChecked(c => ({ ...c, [i]: !c[i] }))}
            className="flex gap-4 p-4 rounded-xl border cursor-pointer transition-all"
            style={{ background: checked[i] ? "#F0FDF4" : "#fff", borderColor: checked[i] ? "#86EFAC" : "#E5E7EB" }}>
            <div className="flex-shrink-0 w-8 h-8 rounded-lg border-2 flex items-center justify-center transition-all"
              style={{ background: checked[i] ? "#16A34A" : "#fff", borderColor: checked[i] ? "#16A34A" : "#D1D5DB" }}>
              {checked[i] && <span className="text-white text-sm">✓</span>}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-gray-400">{item.number}</span>
                <span className="text-sm font-semibold text-gray-800">{item.question}</span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">{item.prompt}</p>
            </div>
          </div>
        ))}
      </div>
      {allChecked && (
        <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-4 text-center">
          <div className="text-2xl mb-1">🚀</div>
          <div className="text-sm font-bold text-green-700">Yes!! This copy is ready to ship. Go get it! 🎉</div>
        </div>
      )}
    </div>
  );
}

function PlaceholderModule({ sections }) {
  const [copied, setCopied] = useState(null);
  const [activeCategory, setActiveCategory] = useState(0);
  const intro = sections.find(s => s.type === "intro");
  const placeholders = sections.find(s => s.type === "placeholders");
  const cat = placeholders.items[activeCategory];

  const copy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div>
      <p className="text-gray-600 mb-6 leading-relaxed">{intro.content}</p>
      <div className="flex gap-2 mb-6 flex-wrap">
        {placeholders.items.map((c, i) => (
          <button key={i} onClick={() => setActiveCategory(i)}
            className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
            style={{ background: activeCategory === i ? "#EA580C" : "#F3F4F6", color: activeCategory === i ? "#fff" : "#374151" }}>
            {c.category}
          </button>
        ))}
      </div>
      {cat?.note && <p className="text-xs text-orange-700 bg-orange-50 border border-orange-100 rounded-lg px-3 py-2 mb-4">{cat.note}</p>}
      <div className="space-y-5">
        {cat?.sets.map((set, si) => (
          <div key={si}>
            <div className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">{set.label}</div>
            <div className="flex flex-wrap gap-2">
              {set.values.map((val, vi) => {
                const key = `${si}-${vi}`;
                return (
                  <button key={vi} onClick={() => copy(val, key)}
                    className="px-3 py-2 rounded-lg border text-sm transition-all"
                    style={{ background: copied === key ? "#FFF7ED" : "#fff", borderColor: copied === key ? "#EA580C" : "#E5E7EB", color: copied === key ? "#EA580C" : "#374151" }}>
                    {copied === key ? "Copied! 👍" : val}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LeadModule({ sections }) {
  const intro = sections.find(s => s.type === "intro");
  const triggers = sections.find(s => s.type === "triggers");
  const cta = sections.find(s => s.type === "cta");
  return (
    <div>
      <p className="text-gray-600 mb-6 leading-relaxed">{intro.content}</p>
      <div className="space-y-4 mb-8">
        {triggers.items.map((item, i) => (
          <div key={i} className="rounded-xl border border-gray-100 p-5 bg-white">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold text-white" style={{ background: "#E11D48" }}>
                {item.number}
              </div>
              <div className="flex-1">
                <div className="font-semibold text-gray-900 mb-2">{item.signal}</div>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">{item.detail}</p>
                <div className="bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                  <span className="text-xs font-bold text-red-600 uppercase tracking-wide">Worth knowing: </span>
                  <span className="text-xs text-red-800">{item.cost}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-2xl p-6 text-center" style={{ background: "linear-gradient(135deg, #FFF1F2 0%, #FDF2F8 100%)", border: "1px solid #FECDD3" }}>
        <div className="text-xl font-bold text-gray-900 mb-2">{cta.heading}</div>
        <p className="text-sm text-gray-600 mb-4 leading-relaxed max-w-md mx-auto">{cta.body}</p>
        <div className="inline-block bg-rose-600 text-white px-6 py-3 rounded-xl text-sm font-semibold mb-3 cursor-pointer hover:bg-rose-700 transition-colors">
          {cta.action}
        </div>
        <p className="text-xs text-gray-400">{cta.note}</p>
      </div>
    </div>
  );
}

function ModuleContent({ module }) {
  switch (module.id) {
    case 1: return <VoiceToneModule sections={module.sections} />;
    case 2: return <PatternLibraryModule sections={module.sections} />;
    case 3: return <GrammarModule sections={module.sections} />;
    case 4: return <InclusiveModule sections={module.sections} />;
    case 5: return <ChecklistModule sections={module.sections} />;
    case 6: return <PlaceholderModule sections={module.sections} />;
    case 7: return <LeadModule sections={module.sections} />;
    default: return null;
  }
}

export default function App() {
  const [active, setActive] = useState(0);
  const mod = modules[active];

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: "#F8FAFC", minHeight: "100vh" }}>
      <div style={{ background: "#fff", borderBottom: "1px solid #E5E7EB", padding: "20px 24px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", color: "#6B7280", textTransform: "uppercase", marginBottom: 4 }}>
            Content Design System
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, color: "#111827" }}>Starter Kit ✨</div>
          <div style={{ fontSize: 13, color: "#9CA3AF", marginTop: 2 }}>7 modules · Free to use · Made with love by [Your Name]</div>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px 24px" }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
          {modules.map((m, i) => (
            <button key={i} onClick={() => setActive(i)}
              style={{
                padding: "8px 14px", borderRadius: 10, border: "1px solid",
                borderColor: active === i ? m.accent : "#E5E7EB",
                background: active === i ? m.color : "#fff",
                color: active === i ? m.accent : "#6B7280",
                fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.15s",
                display: "flex", alignItems: "center", gap: 6
              }}>
              <span>{m.emoji}</span>
              <span>{m.title}</span>
            </button>
          ))}
        </div>

        <div style={{ background: "#fff", borderRadius: 20, border: "1px solid #E5E7EB", padding: "32px 32px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #F3F4F6" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: mod.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>
              {mod.emoji}
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", color: mod.accent, textTransform: "uppercase", marginBottom: 2 }}>
                Module {mod.id} of 7
              </div>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#111827" }}>{mod.title}</div>
            </div>
          </div>
          <ModuleContent module={mod} />
        </div>

        <div style={{ marginTop: 24, padding: "16px 20px", background: "#fff", borderRadius: 16, border: "1px solid #E5E7EB", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div style={{ fontSize: 13, color: "#6B7280" }}>
            Made by <span style={{ fontWeight: 700, color: "#1A56DB" }}>[Your Name]</span> · Content Designer & Consultant 👋
          </div>
          <div style={{ fontSize: 13, color: "#374151" }}>
            Want to build this out for your team? <span style={{ fontWeight: 700, color: "#1A56DB", cursor: "pointer" }}>[yourwebsite.com] →</span>
          </div>
        </div>
      </div>
    </div>
  );
}
