/** The callers in "The phone is ringing". All of them are made up, and so are their thoughts. */

/** yes: they become a client. kind: you said no in a good way. gone: they call someone else. */
export type Ending = "yes" | "kind" | "gone";

export interface Outcome {
  end: Ending;
  /** What happens next. */
  then: string;
  /** What the caller was thinking. */
  thought: string;
}

export interface Reply extends Outcome {
  say: string;
}

export interface Caller {
  id: string;
  /** Who it is, as the results list shows it. */
  who: string;
  /** Where you are when the phone rings. */
  scene: string;
  line: string;
  replies: [Reply, Reply, Reply];
  /** What happens if you let it ring. */
  miss: Outcome;
  /** The one thing to remember. */
  keep: string;
}

export interface Trade {
  id: string;
  label: string;
  callers: Caller[];
}

const trades: Trade = {
  id: "trades",
  label: "Plumber, electrician, builder",
  callers: [
    {
      id: "price",
      who: "The one who only asked the price",
      scene: "You’re under a sink with wet hands.",
      line: "Hi, how much do you charge for a new hot water system?",
      replies: [
        {
          say: "I don’t like guessing on the phone, because every house is different. I can come and have a proper look some time next week.",
          end: "gone",
          then: "They say “no worries” and call the next plumber.",
          thought: "I have no hot water and two kids. Next week? And I still don’t know if it’s five hundred or five thousand.",
        },
        {
          say: "Most are between two prices, and I’ll tell you both. Is it gas or electric, and is it dead now?",
          end: "yes",
          then: "They read you the label on the tank. You’re there at 4.",
          thought: "Finally, someone who gave me a number. And they asked if I have hot water right now.",
        },
        {
          say: "We’re not the cheapest, but we do quality work and we’ve got great reviews.",
          end: "gone",
          then: "They thank you and hang up.",
          thought: "I didn’t ask if you’re the cheapest. Now I think you’re expensive, and I don’t know how much.",
        },
      ],
      miss: {
        end: "gone",
        then: "They don’t leave a message. The next plumber answers.",
        thought: "I’m not picky today. I need hot water.",
      },
      keep: "Give a range, then ask one question.",
    },
    {
      id: "small",
      who: "The one with the tiny job",
      scene: "You’re driving between two jobs. The phone is on speaker.",
      line: "It’s probably silly, but one tap is dripping. Do you even come out for that?",
      replies: [
        {
          say: "Not silly. There’s a minimum charge, so make a list of every small thing in the house.",
          end: "yes",
          then: "They find four more things. It’s now two hours of work.",
          thought: "Nobody else wanted to come for one tap. And I’ve been looking at that toilet for a year.",
        },
        {
          say: "Of course, don’t worry about it. I’m often in your area, so I’ll squeeze you in for free next time I’m around the corner.",
          end: "gone",
          then: "You never have time to pass by. After three weeks they call someone else.",
          thought: "They were nice. But they didn’t come.",
        },
        {
          say: "To be honest, for one tap it’s not worth it for either of us.",
          end: "gone",
          then: "They agree with you. In May they renovate the bathroom with someone else.",
          thought: "OK. I’ll remember that when I have a big job.",
        },
      ],
      miss: {
        end: "gone",
        then: "They feel a bit relieved, and they don’t try again.",
        thought: "I knew it was too small.",
      },
      keep: "Say the minimum charge, and make the visit worth it.",
    },
    {
      id: "threequotes",
      who: "The one who’s getting three quotes",
      scene: "You’re at the hardware store, waiting in line.",
      line: "I’m getting three quotes for a bathroom. Can you just email me yours?",
      replies: [
        {
          say: "Sure, that’s easy. Send me a few photos and the size of the room, and I’ll email you a price tonight.",
          end: "gone",
          then: "Yours is the middle price of three. They take the lowest.",
          thought: "Three numbers, and I can’t tell the difference. So I took the cheap one.",
        },
        {
          say: "I don’t do quotes when there are other people quoting. Call me if you want me to do it.",
          end: "gone",
          then: "They’re a bit surprised. They don’t call.",
          thought: "I’m about to spend a lot of money. Of course I’m asking three people.",
        },
        {
          say: "Good idea. Let me see it first, and I’ll write what’s included, so you can compare.",
          end: "yes",
          then: "You find the old pipes that the other two didn’t mention. They choose you, and you’re not the cheapest.",
          thought: "This is the only quote I understand.",
        },
      ],
      miss: {
        end: "gone",
        then: "They already have two quotes. That’s enough for them.",
        thought: "Two is fine.",
      },
      keep: "Help them compare, and you’re not just a number.",
    },
    {
      id: "far",
      who: "The one who lives two hours away",
      scene: "It’s 7 in the morning. First coffee.",
      line: "My sister said you’re the best. I’m two hours north. Can you come and do my gutters?",
      replies: [
        {
          say: "Thank her for me! It’s too far for me to do it properly. Look for someone local who’ll come back if it leaks.",
          end: "kind",
          then: "Your day stays free for work near home. Their sister hears about it.",
          thought: "They could have taken my money, and they told me the truth.",
        },
        {
          say: "Sure, why not. I’ll come on Saturday.",
          end: "gone",
          then: "Four hours of driving for a small job. On Monday it rains, it leaks, and you can’t go back.",
          thought: "Lovely person. But I had to pay someone else to fix it.",
        },
        {
          say: "I don’t go there. Sorry.",
          end: "gone",
          then: "They tell their sister that you were short with them.",
          thought: "My sister said they were nice.",
        },
      ],
      miss: {
        end: "gone",
        then: "They try twice more, then they tell their sister you don’t answer.",
        thought: "Maybe they’re too busy for new people.",
      },
      keep: "You can say no and still be the one they recommend.",
    },
    {
      id: "burned",
      who: "The one who paid someone who disappeared",
      scene: "You’re on a roof. It’s windy.",
      line: "The last guy took a deposit and never came back. How do I know you won’t?",
      replies: [
        {
          say: "That’s terrible, and not all of us are like that. I’ve been doing this for 20 years, my father did it before me, and you can trust me.",
          end: "gone",
          then: "They say they’ll think about it.",
          thought: "That’s what the last one said.",
        },
        {
          say: "I’m sorry that happened. You can check my licence number online while we’re on the phone, and here’s how I take payments.",
          end: "yes",
          then: "They check it. They ask when you can start.",
          thought: "They didn’t get angry. They gave me something to check.",
        },
        {
          say: "Don’t pay me anything until the whole job is done, then. No deposit, no paper, we’ll shake hands.",
          end: "gone",
          then: "It sounds good, but now they’re worried again.",
          thought: "No paper? That’s how it started last time.",
        },
      ],
      miss: {
        end: "gone",
        then: "It took them a week to make this call. They stop looking for a while.",
        thought: "See? They don’t answer either.",
      },
      keep: "Don’t ask for trust. Give them something to check.",
    },
    {
      id: "seller",
      who: "The one who’s calling about your website",
      scene: "You’re in the middle of a job, and the client is standing next to you.",
      line: "Hi, I’m calling about your website. Did you know you’re not on the first page of Google?",
      replies: [
        {
          say: "Really? What do I need to do?",
          end: "gone",
          then: "40 minutes later you’ve agreed to a meeting. The client is still standing next to you.",
          thought: "Great. A warm one.",
        },
        {
          say: "Not now, thanks. Send me one email and tell me which search you mean.",
          end: "kind",
          then: "It took nine seconds. The email never comes.",
          thought: "I don’t know which search. It’s the same call to everyone.",
        },
        {
          say: "How did you get this number? You people call me five times a day!",
          end: "gone",
          then: "It’s fair. But the client next to you heard it too.",
          thought: "OK, next on the list.",
        },
      ],
      miss: {
        end: "kind",
        then: "Good call. They don’t leave a message, because there was nothing to say.",
        thought: "Next number.",
      },
      keep: "Not every call is a client. Ask one question that a real one can answer.",
    },
  ],
};

const clinic: Trade = {
  id: "clinic",
  label: "Dentist, physio, therapist",
  callers: [
    {
      id: "scared",
      who: "The one who hasn’t been for six years",
      scene: "Front desk, 8:40. Two people are waiting.",
      line: "I haven’t been for, um, about six years. Do you take new people?",
      replies: [
        {
          say: "Of course. After six years we’ll need a full check, X-rays and a long appointment, so we don’t miss anything.",
          end: "gone",
          then: "They say they’ll look at their calendar. They don’t call back.",
          thought: "I knew it. They’re already telling me off.",
        },
        {
          say: "Yes, and we see that a lot. The first visit is only to look. Morning or afternoon?",
          end: "yes",
          then: "They book Thursday morning, and they come.",
          thought: "Only to look. I can do that.",
        },
        {
          say: "Yes, we do! You can book online on our website, it’s very easy.",
          end: "gone",
          then: "They open the website, see 14 kinds of appointments, and close it.",
          thought: "It took me a month to call. I don’t know what kind I need.",
        },
      ],
      miss: {
        end: "gone",
        then: "They hear the recorded message and hang up. It may be another year.",
        thought: "It’s a sign. I’ll do it after the holidays.",
      },
      keep: "Answer the fear first, then offer a time.",
    },
    {
      id: "cost",
      who: "The one who asked what it costs",
      scene: "You’re between two clients, and you have four minutes.",
      line: "What does a first appointment cost? I don’t have private health cover.",
      replies: [
        {
          say: "It really depends on what we find. I don’t want to tell you something wrong, so we can only say after we’ve seen you.",
          end: "gone",
          then: "They thank you very politely.",
          thought: "I can’t walk into a room when I don’t know what it costs.",
        },
        {
          say: "The first visit has one price, and I’ll tell you now. Anything after that, you get in writing before we start.",
          end: "yes",
          then: "It’s more than they wanted. They book.",
          thought: "At least there won’t be a surprise.",
        },
        {
          say: "Don’t worry about the cost. The important thing is your health.",
          end: "gone",
          then: "There’s a long silence.",
          thought: "I do worry about the cost. That’s why I asked.",
        },
      ],
      miss: {
        end: "gone",
        then: "They call a clinic that has the price on its website.",
        thought: "I only had one question.",
      },
      keep: "Say the price of the first visit. Put the rest in writing.",
    },
    {
      id: "partner",
      who: "The one who called for someone else",
      scene: "It’s 5:55. You were about to turn off the lights.",
      line: "I’m calling for my husband. His back is bad, but he says he doesn’t need anyone.",
      replies: [
        {
          say: "He’ll have to call us himself. We can’t do anything if he doesn’t want to come.",
          end: "gone",
          then: "True, and now there’s nothing to do.",
          thought: "If he could call, I wouldn’t be calling.",
        },
        {
          say: "Oh, we get this a lot! Give me his number. I’ll call him now, explain how it works, and talk him into it.",
          end: "gone",
          then: "He’s annoyed with both of you.",
          thought: "I shouldn’t have said anything.",
        },
        {
          say: "That’s hard for you too. I can text you what happens in a first visit. Show it to him, and he decides.",
          end: "yes",
          then: "He reads it on Sunday. On Monday he books by himself.",
          thought: "I have something to show him. It’s not me nagging anymore.",
        },
      ],
      miss: {
        end: "gone",
        then: "They tried. The back stays bad.",
        thought: "He was right, it’s not worth the trouble.",
      },
      keep: "Give the caller something small to take home.",
    },
    {
      id: "full",
      who: "The one who called when you’re full",
      scene: "Your calendar is full for five weeks.",
      line: "Hi, a friend told me about you. When’s your first free appointment?",
      replies: [
        {
          say: "Oh, that’s nice of them! We’re fully booked for five weeks, I’m sorry. Try again next month, it’s usually quieter.",
          end: "gone",
          then: "They don’t try again next month.",
          thought: "OK. They don’t need me.",
        },
        {
          say: "In five weeks. Shall I book it, and call you if something opens earlier?",
          end: "yes",
          then: "They take the date. Nine days later someone cancels.",
          thought: "I have a date, so I can stop looking.",
        },
        {
          say: "I’ll fit you in tomorrow, in my lunch break.",
          end: "gone",
          then: "You’re 25 minutes late, hungry, and it shows.",
          thought: "My friend said they really listen. I think they were tired.",
        },
      ],
      miss: {
        end: "gone",
        then: "They ask the friend if you’re still open.",
        thought: "Maybe they closed.",
      },
      keep: "Even when you’re full, end with a date.",
    },
    {
      id: "wrongfit",
      who: "The one you’re not right for",
      scene: "You have a cup of tea in your hand, finally.",
      line: "Do you work with children? My son is seven.",
      replies: [
        {
          say: "Not really, but I can try. How hard can it be?",
          end: "gone",
          then: "After two visits you both know it’s not working.",
          thought: "We lost two months.",
        },
        {
          say: "No, sorry, only adults.",
          end: "gone",
          then: "They’re back to searching.",
          thought: "This is the fourth no today.",
        },
        {
          say: "I work with adults, so I’m not the right one. I know someone who’s very good with children. Do you have a pen?",
          end: "kind",
          then: "Three months later the parent calls again. This time it’s for themselves.",
          thought: "They could have just said no.",
        },
      ],
      miss: {
        end: "gone",
        then: "They leave a message. You see it on Friday.",
        thought: "I thought someone would call back.",
      },
      keep: "If you’re not the right one, have a name ready.",
    },
    {
      id: "chair",
      who: "The one who called in the middle of a session",
      scene: "Someone is in the room with you, and they’re finally talking.",
      line: "Hi, it’s Mel. I’d like to start in January. Can you call me back?",
      replies: [
        {
          say: "Sorry, one second, I just need to get this.",
          end: "gone",
          then: "Mel books. The person in the room doesn’t come back.",
          thought: "They answered fast. But was someone in there?",
        },
        {
          say: "Hi Mel, I’m with someone right now, can you call me later?",
          end: "gone",
          then: "Mel means to. And the person in the room lost the thread.",
          thought: "I left it to later, and later didn’t come.",
        },
        {
          say: "Can’t talk now. Text me.",
          end: "gone",
          then: "It’s quick, and it’s cold for both of them.",
          thought: "Did I do something wrong?",
        },
      ],
      miss: {
        end: "yes",
        then: "Your message says: “I’m with someone. I call everyone back by 6.” Mel leaves a number, and you call at 5:40.",
        thought: "When I’m in that room, they won’t answer the phone either. Good.",
      },
      keep: "You can let it ring, if your message says when you’ll call back. Then call.",
    },
  ],
};

const office: Trade = {
  id: "office",
  label: "Lawyer, accountant, consultant",
  callers: [
    {
      id: "advice",
      who: "The one who wanted a quick answer",
      scene: "You have ten minutes before a meeting.",
      line: "I just have a quick question about my separation. Who keeps the house?",
      replies: [
        {
          say: "In one minute I’d be guessing. Can I tell you what happens in the first hour?",
          end: "yes",
          then: "They book the hour.",
          thought: "I wanted a yes or a no. But that’s the first honest thing I’ve heard this week.",
        },
        {
          say: "I understand, it’s a hard time. We can’t give advice over the phone, so the best thing is to book a consultation with one of our team.",
          end: "gone",
          then: "They say thank you. They call the next one.",
          thought: "I know. But you could have said it like I’m a person.",
        },
        {
          say: "Usually it’s about half and half, but it depends. Don’t worry, it’ll be fine.",
          end: "gone",
          then: "They tell their family that a lawyer said half. You never said that.",
          thought: "Great, I got my answer. I don’t need a lawyer.",
        },
      ],
      miss: {
        end: "gone",
        then: "They ask ChatGPT. It’s very sure.",
        thought: "At least something answered me.",
      },
      keep: "Say why you can’t answer, and what happens first.",
    },
    {
      id: "hourly",
      who: "The one who asked for your hourly rate",
      scene: "You’re walking to the train.",
      line: "What’s your hourly rate?",
      replies: [
        {
          say: "Our rates are very competitive for this level of experience, and most of our clients find that it pays for itself.",
          end: "gone",
          then: "They ask again. You say it again in other words.",
          thought: "So it’s a lot, and they don’t want to say it.",
        },
        {
          say: "I’ll tell you. But first, what do you need done? The hours matter more.",
          end: "yes",
          then: "It’s two hours of work. They thought it was twenty.",
          thought: "The last one told me the rate, and then the bill was three times what I thought.",
        },
        {
          say: "If you’re asking about the rate, we’re probably not the right firm for you.",
          end: "gone",
          then: "They laugh, and it’s not a nice laugh.",
          thought: "I run a company with 40 people. I ask everyone what it costs.",
        },
      ],
      miss: {
        end: "gone",
        then: "They write to three firms. The first one who answers gets it.",
        thought: "I’ll see who comes back to me.",
      },
      keep: "Say the rate, then say what the whole thing usually comes to.",
    },
    {
      id: "referral",
      who: "The one a good client sent you",
      scene: "It’s Friday, 4:30.",
      line: "Tom gave me your number. He said you’d sort it out.",
      replies: [
        {
          say: "Any friend of Tom’s! Send me everything you have, all of it, and I’ll look at it over the weekend and call you.",
          end: "gone",
          then: "They send 61 files. On Wednesday you still haven’t opened them.",
          thought: "Tom said they were quick.",
        },
        {
          say: "Please go to our website and fill in the new client form, and someone will be in touch.",
          end: "gone",
          then: "They never fill it in. Tom asks how it went.",
          thought: "I thought Tom’s name would count for something.",
        },
        {
          say: "Tom’s great. Tell me in two sentences what’s going on. Then I’ll say if it’s for me, and when I can start.",
          end: "yes",
          then: "It’s for you. You start on Tuesday.",
          thought: "Tom was right.",
        },
      ],
      miss: {
        end: "gone",
        then: "They try you once more on Monday. By then someone else has it.",
        thought: "I’ll tell Tom I tried.",
      },
      keep: "Two sentences from them, then a day from you.",
    },
    {
      id: "free",
      who: "The one who wants to pick your brain",
      scene: "You’re eating lunch over the keyboard.",
      line: "Can I buy you a coffee and pick your brain about my business?",
      replies: [
        {
          say: "Sure, any time!",
          end: "gone",
          then: "Two hours, one coffee. They do it with their cousin.",
          thought: "Such a nice person. I got everything I need.",
        },
        {
          say: "I don’t do coffees. Send me your one question, and if I can answer it in two lines I will. If it’s bigger, that’s work, and I’ll tell you.",
          end: "kind",
          then: "They send a good question. You answer in two lines. In June they come back with the bigger one.",
          thought: "Fair enough. And they did answer.",
        },
        {
          say: "My time costs money, you know.",
          end: "gone",
          then: "You’re right, and they’re embarrassed.",
          thought: "I only asked for a coffee.",
        },
      ],
      miss: {
        end: "kind",
        then: "They send a message instead. You answer in two lines when you have time.",
        thought: "OK, that’s even easier.",
      },
      keep: "Give a small answer for free, and say where the work starts.",
    },
    {
      id: "deadline",
      who: "The one with a letter due on Monday",
      scene: "It’s Thursday, and your week is already full.",
      line: "I got a letter from the tax office. I have until Monday, and I haven’t opened the other ones.",
      replies: [
        {
          say: "You really should have called us earlier.",
          end: "gone",
          then: "They know. They knew before they called.",
          thought: "That’s exactly why I didn’t call.",
        },
        {
          say: "OK, don’t panic. We do this all the time. Send us everything, we’ll handle it, and it’s all going to be fine.",
          end: "gone",
          then: "You haven’t read the letter yet. It isn’t fine.",
          thought: "They promised me. And now they say it’s complicated.",
        },
        {
          say: "Good that you called. Send me a photo of the Monday one. Only that one, today.",
          end: "yes",
          then: "You can ask for more time, and you do. Then you open the other ones together.",
          thought: "One letter. I can do one letter.",
        },
      ],
      miss: {
        end: "gone",
        then: "The letter goes back into the drawer.",
        thought: "I tried.",
      },
      keep: "No blame, no promises. One small step, today.",
    },
    {
      id: "compare",
      who: "The one who’s talking to two other firms",
      scene: "You’re at your desk, and for once it’s quiet.",
      line: "I’m talking to two other firms. Why should I choose you?",
      replies: [
        {
          say: "We’re a full service firm with a client first approach and over 30 years of combined experience.",
          end: "gone",
          then: "They write it down. It’s the third time today.",
          thought: "All three said the same thing.",
        },
        {
          say: "Maybe you shouldn’t. What are you worried will go wrong? I’ll tell you if I’m good at that part.",
          end: "yes",
          then: "They’re worried that nobody will answer their emails. You’re good at that part.",
          thought: "The other two told me about themselves. This one asked.",
        },
        {
          say: "What did they quote you? I’ll do it for 10% less.",
          end: "gone",
          then: "They use your price to get a better one from the others.",
          thought: "If you can drop it that fast, what was it for?",
        },
      ],
      miss: {
        end: "gone",
        then: "Now they’re talking to one other firm.",
        thought: "That made it easier.",
      },
      keep: "Ask what they’re worried about before you talk about yourself.",
    },
  ],
};

const cleaning: Trade = {
  id: "cleaning",
  label: "Cleaning, gardening, home help",
  callers: [
    {
      id: "hour",
      who: "The one who asked your price per hour",
      scene: "You have a mop in one hand.",
      line: "How much do you charge an hour?",
      replies: [
        {
          say: "It depends on a lot of things, so I try to be flexible with people. How much were you thinking of paying?",
          end: "gone",
          then: "They say a number. You wish you hadn’t asked.",
          thought: "I don’t know what it should cost. That’s why I asked.",
        },
        {
          say: "I charge for the job, not the hour. How many rooms, and when was it last done properly?",
          end: "yes",
          then: "They laugh and tell you the truth. You give a price for the first clean, and a lower one for every week after.",
          thought: "Good. I was worried about someone going slowly.",
        },
        {
          say: "It’s written on our Facebook page, I think. Have a look there.",
          end: "gone",
          then: "It isn’t there.",
          thought: "They don’t know their own price?",
        },
      ],
      miss: {
        end: "gone",
        then: "They post in the local group: “Can anyone recommend a cleaner?” Six people answer.",
        thought: "That was easier.",
      },
      keep: "A price for the job is easier to say yes to than a price per hour.",
    },
    {
      id: "onceoff",
      who: "The one who wants it once",
      scene: "You’re loading the car.",
      line: "I need one big clean on Friday. My parents are coming.",
      replies: [
        {
          say: "Sorry, we only do regular clients.",
          end: "gone",
          then: "They find someone for Friday, and that person comes every second week now.",
          thought: "I would’ve been a regular client, if someone came first.",
        },
        {
          say: "I can do Friday. I’ll leave you a price for every second week too, and if you don’t need it, no problem.",
          end: "yes",
          then: "Their mother says the house has never looked like this. They take every second week.",
          thought: "I didn’t know I wanted this until Saturday morning.",
        },
        {
          say: "Friday’s fine! We also have a special this month. If you sign for six months, the first clean is free, and so are the windows.",
          end: "gone",
          then: "They stop at “sign”.",
          thought: "Six months? My parents are coming for three days.",
        },
      ],
      miss: {
        end: "gone",
        then: "It’s for Friday. They call until someone answers.",
        thought: "I don’t have time to wait for a call back.",
      },
      keep: "Do the one job well, and leave the next price on the table.",
    },
    {
      id: "officejob",
      who: "The office manager",
      scene: "It’s 10 in the morning, and you’re between houses.",
      line: "Our cleaners stopped showing up. Can you quote us for an office, three nights a week?",
      replies: [
        {
          say: "Yes, and we never miss a night. Tell me what you paid the last ones, and I’ll do it for less than that.",
          end: "gone",
          then: "They say they’ll get back to you.",
          thought: "The last ones were cheap too.",
        },
        {
          say: "Send me the size in square metres and I’ll email you a price.",
          end: "gone",
          then: "They ask four companies for the same thing. Yours is one line in a table.",
          thought: "I’ll just send all of them to my boss.",
        },
        {
          say: "Yes. Can I come and see it tonight, at the time we’d clean? And if someone’s sick, I’ll tell you who comes.",
          end: "yes",
          then: "They show you the kitchen that nobody ever did. You start on Monday.",
          thought: "They asked about the thing that went wrong.",
        },
      ],
      miss: {
        end: "gone",
        then: "They have a list of four companies. You were the first one on it.",
        thought: "Not showing up, not picking up. Next.",
      },
      keep: "Ask what went wrong with the last one, and answer that.",
    },
    {
      id: "bargain",
      who: "The one who found it cheaper",
      scene: "You just sat down.",
      line: "Someone on Facebook does it for half. Can you match it?",
      replies: [
        {
          say: "OK, but just this once.",
          end: "gone",
          then: "It’s never just once. You work Tuesday mornings for almost nothing.",
          thought: "I knew they could go lower. I’ll ask again next month.",
        },
        {
          say: "I can’t, and if they’re good, take them. My price is with insurance, and I come back if something isn’t right.",
          end: "kind",
          then: "They take the cheap one. Your Tuesday goes to someone who pays the full price.",
          thought: "Hm. I didn’t ask the other one about insurance.",
        },
        {
          say: "You get what you pay for. Good luck with that.",
          end: "gone",
          then: "They tell the whole Facebook group.",
          thought: "Wow. OK.",
        },
      ],
      miss: {
        end: "kind",
        then: "They book the cheap one. It wasn’t your client.",
        thought: "Never mind, I have someone.",
      },
      keep: "You don’t have to win every call. Say what’s in your price and let them choose.",
    },
    {
      id: "trust",
      who: "The one who won’t be home",
      scene: "You’re in the supermarket.",
      line: "I’m at work all day. Would you be alone in my house?",
      replies: [
        {
          say: "Yes, but it’s completely normal. All our clients give us a key, and we’ve never had a problem with anyone in nine years.",
          end: "gone",
          then: "They say they need to talk to their partner.",
          thought: "All the others do it. So I’m the strange one?",
        },
        {
          say: "Come home for the first one, and we’ll go through the house together. After that you decide about the key.",
          end: "yes",
          then: "After the first time they give you the key.",
          thought: "They have a dog too. We talked about the dog.",
        },
        {
          say: "We’re fully insured, so you’ve got nothing to worry about.",
          end: "gone",
          then: "It’s good to know. It wasn’t the question.",
          thought: "Insured for what? What usually happens?",
        },
      ],
      miss: {
        end: "gone",
        then: "They decide to keep cleaning on Sundays.",
        thought: "It’s weird to have a stranger in the house anyway.",
      },
      keep: "Let them meet you first. The key comes later.",
    },
    {
      id: "unhappy",
      who: "The client who’s unhappy",
      scene: "It’s Saturday. You see the name on the screen.",
      line: "I came home and the bathroom wasn’t done.",
      replies: [
        {
          say: "That’s strange, I’m sure we did it. Did you check properly?",
          end: "gone",
          then: "They checked. They’re standing in it.",
          thought: "Now I have to prove it?",
        },
        {
          say: "I’m so, so sorry. This has never happened. I feel terrible. I’ll give you the whole month for free.",
          end: "gone",
          then: "They only wanted a clean bathroom. Now it’s awkward.",
          thought: "I don’t want a free month. I want a bathroom.",
        },
        {
          say: "Thanks for telling me. I’ll come back today at 3 or tomorrow at 9. Which one is better?",
          end: "yes",
          then: "You’re there at 3. They stay for years.",
          thought: "OK. Things happen. They came.",
        },
      ],
      miss: {
        end: "gone",
        then: "You decide to call on Monday. On Sunday they write a review.",
        thought: "They saw it was me.",
      },
      keep: "Two times to choose from is the best apology.",
    },
  ],
};

const stay: Trade = {
  id: "stay",
  label: "Hotel, retreat, holiday house",
  callers: [
    {
      id: "cheaper",
      who: "The one who saw it on a booking site",
      scene: "You’re making beds.",
      line: "I see you on the booking site. Is it cheaper if I book with you?",
      replies: [
        {
          say: "It’s the same price everywhere, so it really doesn’t matter to us. You can book wherever is easiest for you.",
          end: "gone",
          then: "They book on the site. You pay the commission.",
          thought: "Fine, my card is saved there anyway.",
        },
        {
          say: "It’s the same price, and with me you choose the room. Do you want the morning sun or the quiet one?",
          end: "yes",
          then: "The quiet one. They pay you directly.",
          thought: "I didn’t know there was a quiet one.",
        },
        {
          say: "Shh, don’t tell them. I’ll do it for much less if you pay cash.",
          end: "gone",
          then: "They get a bit nervous.",
          thought: "And if I need to cancel, who do I call?",
        },
      ],
      miss: {
        end: "gone",
        then: "They book it on the booking site, because it’s open.",
        thought: "Easy.",
      },
      keep: "Give them something only you can give: the choice.",
    },
    {
      id: "group",
      who: "The teacher with a group of 14",
      scene: "You’re in the kitchen, and something is on the stove.",
      line: "I run yoga weekends. Could you take 14 people in the winter?",
      replies: [
        {
          say: "Yes! Have a look at the website, all the rooms are there.",
          end: "gone",
          then: "The website shows beds and a pool. It doesn’t say where 14 mats go.",
          thought: "I need a floor, not a pool.",
        },
        {
          say: "14 is a lot for us. It could be a bit tight. Up to you.",
          end: "gone",
          then: "They choose a place that sounds happier about it.",
          thought: "If you’re not sure, I’m not sure.",
        },
        {
          say: "Yes, in winter we’d love it. What does the day look like? Then I’ll tell you about the floor, the food and the beds.",
          end: "yes",
          then: "They come in June, and again in August.",
          thought: "They asked about the day. The other place asked for a deposit.",
        },
      ],
      miss: {
        end: "gone",
        then: "14 people sleep somewhere else, in your quiet month.",
        thought: "I have four places on my list.",
      },
      keep: "Ask what their day looks like. Then talk about rooms.",
    },
    {
      id: "special",
      who: "The one with an anniversary",
      scene: "You’re checking someone in.",
      line: "It’s our 20th anniversary. Is your place romantic?",
      replies: [
        {
          say: "Very romantic! We have stunning views and luxury rooms.",
          end: "gone",
          then: "They say it sounds lovely. They keep looking.",
          thought: "They all have stunning views.",
        },
        {
          say: "Some couples come here and don’t leave the balcony. Tell me what you two like, and I’ll tell you if it’s for you.",
          end: "yes",
          then: "They like silence and good bread. You have both.",
          thought: "I can already see that balcony.",
        },
        {
          say: "Congratulations! We have an anniversary package with wine, roses, chocolate and a late check out. Shall I add it to your booking?",
          end: "gone",
          then: "They don’t drink wine. They didn’t want to say it.",
          thought: "I asked about the place, and I got a price list.",
        },
      ],
      miss: {
        end: "gone",
        then: "They wanted to surprise someone today. They find another place by lunch.",
        thought: "I had ten minutes while she was in the shower.",
      },
      keep: "Tell them one thing you really see there.",
    },
    {
      id: "notforyou",
      who: "The one who wants a party",
      scene: "You’re watering the garden.",
      line: "We’re eight guys, it’s a bucks weekend. Is there a bar close by?",
      replies: [
        {
          say: "Sure, eight is fine! Just keep it down a little after ten.",
          end: "gone",
          then: "They don’t. The other three rooms want their money back.",
          thought: "Why did they take us, if it’s that kind of place?",
        },
        {
          say: "No. We don’t take groups like that.",
          end: "gone",
          then: "It’s your right. It ends up in a review.",
          thought: "Groups like what?",
        },
        {
          say: "You’d be bored here, the loudest thing is the frogs. Try the town, there are bars you can walk to.",
          end: "kind",
          then: "They laugh. One of them comes back in spring with his wife.",
          thought: "Ha. Fair. My wife would love that, though.",
        },
      ],
      miss: {
        end: "gone",
        then: "They book online without asking. Eight guys arrive on Friday.",
        thought: "The website said “fun for everyone”.",
      },
      keep: "Say who it’s not for. The right people hear it too.",
    },
    {
      id: "cancel",
      who: "The one who’s afraid to book",
      scene: "It’s late, and you’re closing the gate.",
      line: "My mum isn’t well. If I book and I have to cancel, do I lose everything?",
      replies: [
        {
          say: "I’m sorry to hear that. It’s all on the website, under terms and conditions, and if anything isn’t clear you can write to us.",
          end: "gone",
          then: "They find it. It’s 900 words.",
          thought: "I understand that I’ll lose everything.",
        },
        {
          say: "Up to a week before, you get it all back. After that, you can move the date.",
          end: "yes",
          then: "They book. They come on the first date.",
          thought: "OK. I can plan something nice, even now.",
        },
        {
          say: "I’m sure she’ll be fine! Don’t think about that now.",
          end: "gone",
          then: "They go quiet.",
          thought: "You don’t know my mum.",
        },
      ],
      miss: {
        end: "gone",
        then: "They take it as an answer. They stay home.",
        thought: "It’s not a good time anyway.",
      },
      keep: "Say the rule in one sentence, and write it down for them.",
    },
    {
      id: "reviewed",
      who: "The one who read a bad review",
      scene: "You’re drinking coffee, and for once you’re sitting.",
      line: "I read a review that said it was cold in the rooms. Is that true?",
      replies: [
        {
          say: "I remember that guest, and they complained about everything, even the birds. Look at the other reviews, they’re all good.",
          end: "gone",
          then: "They do look. One of the good ones mentions a blanket.",
          thought: "So it’s cold, and they’re angry about it.",
        },
        {
          say: "It was true, that was in July. We put heaters in every room in August. Bring socks anyway.",
          end: "yes",
          then: "They book, and they bring socks.",
          thought: "If they tell me about July, I believe them about August.",
        },
        {
          say: "Not at all, the rooms are always warm and cosy.",
          end: "gone",
          then: "They read the review again.",
          thought: "Someone here isn’t telling the truth.",
        },
      ],
      miss: {
        end: "gone",
        then: "The review is the last thing they heard about you.",
        thought: "I guess it’s cold.",
      },
      keep: "If it was true, say it, and say what you changed.",
    },
  ],
};

export const TRADES: Trade[] = [trades, clinic, office, cleaning, stay];

export const CALLS_PER_GAME = 5;
