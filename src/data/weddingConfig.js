/**
 * Wedding Invitation Website Configuration
 * Central source of truth for all wedding details, content, and settings.
 * Edit this file to customize names, dates, photos, venue, and funds.
 */

export const weddingConfig = {
  // Couple Information
  couple: {
    bride: "Cristalyn",
    groom: "Ben",
    monogram: "B & C",
    hashtag: "#BenAndCristalyn",
    weddingDate: "Sunday, June 27, 2027",
    ceremonyTime: "3:00 PM PST",
    // Countdown target ISO string
    countdownTarget: "2027-06-27T15:00:00-07:00",
    tagline: "We can't wait to celebrate our next chapter with our closest family and friends.",
  },

  // Hero Section
  hero: {
    title: "Ben & Cristalyn",
    subtitle: "Request the pleasure of your company at their wedding celebration",
    dateDisplay: "June 27, 2027 • Chula Vista, California",
    rsvpButtonText: "RSVP Now",
    detailsButtonText: "View Event Details",
    backgroundImage: "/hero.jpg",
    backgroundPosition: "object-[72%_35%]",
  },

  // Our Story / Walk Down Memory Lane
  story: {
    sectionTitle: "Walk Down Memory Lane",
    sectionSubtitle: "From studying God's word in Santa Cruz to our forever in San Diego.",
    milestones: [
      {
        id: "milestone-1",
        date: "September 2024",
        title: "Where We First Met",
        description: "Our paths first crossed at Vintage Faith Church's Young Adults group at The Abbey in Santa Cruz. We quickly became close friends going to many different church events together and growing in our faith together.",
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
        location: "The Abbey • Santa Cruz, CA",
      },
      {
        id: "milestone-2",
        date: "January 5, 2025",
        title: "Officially Dating",
        description: "After months of spending time together as friends, we went on our first date during the winter of 2024. On January 5th 2025, we made it official and embarked on a new season of courtship.",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
        location: "Santa Cruz, California",
      },
      {
        id: "milestone-3",
        date: "May 2026",
        title: "Navigating Long Distance",
        description: "After over a year of going to school together, serving at our church, and spending lots of time together, we both finished up our education and moved out of Santa Cruz, Cristalyn back to San Diego and Ben to the bay area. However, our next chapter of long distance began with confidence that we would be reunited one day for good. Our long distance chapter has been marked by nightly phone calls, airport reunions, and sneaking away to visit each other as much as possible.",
        image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
        location: "California",
      },
      {
        id: "milestone-4",
        date: "September 5, 2026",
        title: "The Proposal at West Cliff",
        description: "We reunited in Santa Cruz for a walk along West Cliff, our favorite spot to walk and relax during our busy times in college. Overlooking the ocean, Ben asked the question and our forever was cemented.",
        image: "/proposal.jpg",
        location: "Santa Cruz, California",
      },
      {
        id: "milestone-5",
        date: "June 27, 2027",
        title: "The Beginning of Forever",
        description: "Surrounded by our dearest friends and family, we will exchange vows, celebrate, and start our beautiful lifelong adventure as husband and wife.",
        image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
        location: "Ceremony church • Factory of Dreams",
      }
    ],
  },

  // The Wedding Party (5 Bridesmaids & 5 Groomsmen)
  weddingParty: {
    sectionTitle: "The Wedding Party",
    sectionSubtitle: "Meet the wonderful people standing beside us on our special day.",
    bridesmaids: [
      {
        id: "bm-1",
        name: "Alex",
        role: "Maid of Honor",
        relation: "Maid of Honor",
        blurb: "Best friends since 7th grade, Alex changed the meaning of friendship when she came into my life. Showing me that family isn’t defined by blood, but instead unconditional love through all seasons of life. I wouldn’t be half the woman I am today if it wasn’t for her. My greatest cheerleader, best friend, and sunshine personified. Everyone needs an Alex in their life. (Just not mine I’m very territorial)",
        image: "/alex.jpg",
        imagePosition: "object-[55%_center]",
      },
      {
        id: "bm-2",
        name: "Helen",
        role: "Sister of the Bride",
        relation: "Sister of the Bride",
        blurb: "Growing up I took a lot of pride being the oldest sister, only because it meant I had Helen by my side. Life was not easy on us growing up but it was bearable because we had each other. In the darkest of times I could turn to Helen and laugh over the silliest things. I am so grateful that Jesus has gifted me the blessing of sisterhood with Helen. She's always the first person to laugh at my jokes, and defend me even if I’m wrong. My sister and built-in best friend.",
        image: "",
      },
      {
        id: "bm-3",
        name: "Alexis",
        role: "Bridesmaid",
        relation: "Bridesmaid",
        blurb: "There is no doubt in my mind that Jesus Himself placed Alexis in my life to remind me of His goodness. Our friendship was immediate, from the day I met her I knew this girl was going to be in my life forever. My favorite dance partner, my sister in Christ, my best friend. Alexis has made me feel seen in ways most people wouldn’t understand. She is the first person to remind you exactly who you are when you need it most. I am so lucky to have her.",
        image: "/alexis.jpg",
        imagePosition: "object-[center_32%]",
      },
      {
        id: "bm-4",
        name: "Katie",
        role: "Bridesmaid",
        relation: "Bridesmaid",
        blurb: "The most social girl I know! I hit the roommate lottery because becoming friends with Katie was so easy. I cherish all of our memories deeply and look back on them when I need a good laugh. She's the first person to hype you up or tell you if your outfit looks bad on you. She is the realest best friend I have. I am so grateful the Lord's plan worked the way it did because I can’t imagine my life without Katie in it. The most loving lady out there.",
        image: "/katie.jpg",
        imagePosition: "object-[center_22%]",
      },
      {
        id: "bm-5",
        name: "Teresa",
        role: "Bridesmaid",
        relation: "Bridesmaid",
        blurb: "From sharing a bunkbed in college to lifelong friendship. Teresa is the friend I go to when I wish I had an older sister. She’s the first person to take care of you when you are sick, and always knows with just one look if you had a bad day. In another life we were definitely sisters. To this day I am in awe with how the Lord shaped her heart. My soul sister, my best friend, and the most caring person I know.",
        image: "/teresa.jpg",
        imagePosition: "object-[center_22%]",
      },
    ],
    groomsmen: [
      {
        id: "gm-1",
        name: "Philip",
        role: "Best Man",
        relation: "Best Man",
        blurb: "Philip is my younger brother of two years. We have seen every phase of each other’s lives, mostly from the front row, but since college from a bit of a distance. Through it all I am so proud to have him as my younger brother. He is someone who always wants the best for those that he cares about, and displays his love by holding them and himself accountable and to the highest standard. He is the best guy to have in your corner since you know he will always tell you what you need to hear without beating around the bush. I am so thankful to have him in my life pushing me to be a better person every single day.",
        image: "/philip.jpg",
      },
      {
        id: "gm-2",
        name: "Zach",
        role: "Groomsman",
        relation: "Groomsman",
        blurb: "I have known Zach starting from when we were in Cub Scouts together at 5 years old. Fast forward a few years and we were playing video games together in middle school, graduating together from Casa Grande high school, rooming together our freshman year of college, and then graduating UCSC together last summer. We’ve done it all, from going on a powerlifting arc together during college to sneaking chips into the library to feast at lunch during middle school. Zach is a great and generous guy who is always willing to step up to help out his friends.",
        image: "/zach.jpg",
        imagePosition: "object-[center_12%]",
      },
      {
        id: "gm-3",
        name: "Landon",
        role: "Groomsman",
        relation: "Groomsman",
        blurb: "I met Landon the summer before my junior year at UCSC, at a young adults church group in Santa Cruz. I was looking for a new church community to call home, and I truly feel like God put him in my life at the perfect moment. We hit it off the first time we started talking, and he was the one who invited me to Vintage Faith church where I met Cristalyn (thanks bro I owe you one), which became my home church for the rest of my college years. Since then, we have always encouraged each other in our walk with the Lord, from serving in young adults ministry together to being accountability partners for each other, words cannot express how thankful I am to have him in my life. Landon inspires me every day with his heart for stewarding his life and opportunities in a way that glorifies God.",
        image: "/landon.jpg",
        imagePosition: "object-[center_20%]",
      },
      {
        id: "gm-4",
        name: "Caelan",
        role: "Groomsman",
        relation: "Groomsman",
        blurb: "I first met Caelan years ago when his family moved from Alabama to Petaluma so his dad could be the new pastor of our church. Soon after, COVID struck, and he, Philip, and I spent many hours together serving at our church, going to the beach, watching all sorts of films and media together, and much much more. Some of my fondest memories are going on mission trips to Mexico together and growing in our faith. Caelan also goes to UCSC, and was present for the early stages of Cristalyn and I’s friendship before we started dating, as we all would go to different church events together in Santa Cruz. He is always a great time to be around, and I am so thankful for his presence in my life, he is like another younger brother to me.",
        image: "/caelan.jpg",
        imagePosition: "object-[center_22%]",
      },
      {
        id: "gm-5",
        name: "Milan",
        role: "Groomsman",
        relation: "Groomsman",
        blurb: "I met Milan my freshman year of college, and was housemates with him for the rest of my college years. Sharing the same computer science major, we had a lot of the same classes together, and laughed our way through more classes than I can count (that we definitely should’ve been paying more attention to). Right before I graduated college, he and a few other friends introduced me to rock climbing, and we continue to climb together in the bay area even after graduation. Milan is a very thoughtful guy, and always a blast to be around, whether we were shooting hoops or gaming together in college.",
        image: "",
      },
    ],
  },

  // Venue & Schedule Logistics
  logistics: {
    sectionTitle: "Logistics & Venue",
    sectionSubtitle: "All the details you need for a seamless and memorable celebration.",
    ceremonyVenue: {
      name: "Ceremony Church",
      address: "Address coming soon",
      city: "San Diego, California",
      cityDisplay: "Address to be announced",
      googleMapsUrl: "",
      note: "Please arrive by 2:30 PM. The church address will be added here soon.",
    },
    venue: {
      name: "Factory of Dreams",
      address: "261 3rd Ave",
      city: "Chula Vista, CA 91910",
      cityDisplay: "Chula Vista, California",
      googleMapsUrl: "https://maps.google.com/?q=Factory+of+Dreams+261+3rd+Ave+Chula+Vista+CA+91910",
      parkingInfo: "After the ceremony, guests will drive to Factory of Dreams. Convenient parking is located along 3rd Ave and in adjacent parking areas. Rideshare drop-off (Uber and Lyft) is readily accessible directly in front of the venue.",
      note: "Cocktail hour, dinner, and the reception will be held at Factory of Dreams. Cocktail or formal attire is welcomed.",
    },
    schedule: [
      {
        time: "2:30 PM",
        event: "Guest Arrival",
        location: "Ceremony Church",
        description: "Please arrive and be seated ahead of the ceremony.",
      },
      {
        time: "3:00 PM",
        event: "The Wedding Ceremony",
        location: "Ceremony Church",
        description: "Ben & Cristalyn exchange vows in the presence of God, family, and dearest friends.",
      },
      {
        time: "4:30 PM",
        event: "Ceremony Ends & Cocktail Hour",
        location: "Factory of Dreams",
        description: "The ceremony concludes, then guests drive to Factory of Dreams for cocktail hour.",
      },
      {
        time: "6:30 PM",
        event: "Dinner & Toasts",
        location: "Factory of Dreams",
        description: "A seated dinner featuring delicious cuisine, heartfelt toasts, and shared memories.",
      },
      {
        time: "8:00 PM",
        event: "Dancing & Celebration",
        location: "Factory of Dreams",
        description: "Cake cutting, first dance, and a full evening of music and celebration on the dance floor!",
      },
      {
        time: "11:00 PM",
        event: "Sparkler Send-Off",
        location: "Factory of Dreams",
        description: "Send off the newlyweds under a canopy of sparklers before the evening concludes.",
      }
    ],
    calendarEvent: {
      title: "Ben & Cristalyn's Wedding",
      description: "Ceremony at 3:00 PM at the church, then cocktail hour, dinner, and celebration at Factory of Dreams in Chula Vista, California.",
      location: "Ceremony church, then Factory of Dreams, 261 3rd Ave, Chula Vista, CA 91910",
      startDate: "20270627T213000Z", // 2:30 PM PDT arrival
      endDate: "20270628T060000Z",   // 11:00 PM PDT
    }
  },

  // FAQ Section
  faq: {
    sectionTitle: "Frequently Asked Questions",
    sectionSubtitle: "Helpful details to make your visit easy and enjoyable.",
    items: [
      {
        id: "faq-1",
        question: "Are plus-ones allowed?",
        answer: "To keep our celebration intimate and meaningful, our invitations and reserved seats are strictly for the named guests on your invitation envelope and online RSVP lookup. If your reservation includes a spouse or partner, their name will appear when you search your name in the RSVP form.",
      },
      {
        id: "faq-3",
        question: "What is the dress code?",
        answer: "The dress code is Formal / Cocktail Attire. We warmly invite our guests to wear warm beige, neutral earth tones, terracotta, sage, navy, or classic black.",
      },
      {
        id: "faq-4",
        question: "Is there parking at the venue?",
        answer: "Yes, convenient parking is available along 3rd Ave and in adjacent parking areas. If you choose to celebrate with drinks, we strongly encourage taking the guest shuttle from the hotel block or using local Uber/Lyft services.",
      },
      {
        id: "faq-5",
        question: "What if I have dietary restrictions or allergies?",
        answer: "Our caterer is exceptional and will gladly accommodate vegetarian, vegan, gluten-free, dairy-free, and nut-free diets. Please indicate your dietary requirements when completing your RSVP below.",
      },
      {
        id: "faq-6",
        question: "By when should I submit my RSVP?",
        answer: "Please kindly submit your RSVP by May 27, 2027 so we can provide final seating and dining counts to our venue and culinary team.",
      },
    ],
  },

  // Registry
  registry: {
    sectionTitle: "Registry",
    sectionSubtitle: "Your presence at our celebration is the greatest gift of all. If you would like to give something, our registry is on Amazon.",
    amazonUrl: "https://www.amazon.com/wedding/guest-view/FT2R38A7MJ4Q",
    buttonText: "View Our Amazon Registry",
  },

  // RSVP Form & Submission Settings
  rsvp: {
    sectionTitle: "RSVP",
    sectionSubtitle: "Please enter your name to find your invitation and confirm your attendance by May 27, 2027.",
    formName: "wedding-rsvp",
    // Google Sheets Webhook URL
    googleSheetWebhookUrl: "https://script.google.com/macros/s/AKfycbyCG7fV1QJyG1nUlGxYzK-vpzegx_sJ_e6cfO5mozZjY00ti-KvQJ8re1Il15s6OMrMaw/exec",
    deadline: "May 27, 2027",
    dietaryOptions: [
      "No Restrictions",
      "Vegetarian",
      "Vegan",
      "Gluten-Free",
      "Dairy-Free",
      "Nut Allergy",
      "Other (Specify Below)",
    ],
  },
};
