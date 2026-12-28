/* Everything customers read, see and choose on the site.
   The easy way to change any of this is the admin panel (admin.html).
   Wherever you see {name} the site puts the business name, so the name only lives in ONE place: right here. */
var SITE_CONTENT = {
  site: {
    name: "Soothing Steps",
    tagline: "Custom-made orthotics",
    logo: "",
    phone: "",
    email: "",
    instagram: "",
    location: "New York, NY",
    hours: ""
  },
  theme: { ink: "#0F3557", accent: "#1768AC", sky: "#A9D2F1", mist: "#EAF4FC", warm: "#F4A62A", clouds: true, motion: true },
  announcement: { show: true, text: "Two pairs ordered together are {price_two}. You save {save_two}." },
  tabs: [
    { id: "how", label: "How it works", show: true, builtin: true },
    { id: "order", label: "Order form", show: true, builtin: true },
    { id: "reviews", label: "Reviews", show: true, builtin: true },
    { id: "faq", label: "FAQ", show: true, builtin: true },
    { id: "contact", label: "Contact", show: true, builtin: true }
  ],
  pages: [
    { id: "privacy", label: "Privacy", show: true, nav: false, footer: true, title: "Privacy policy", blocks: [
      { type: "text", text: "This page explains what {name} collects when you order custom orthotics, and what we do with it.\n\n## What we collect\n- Your name, email, phone number and shipping address\n- Your quiz and order form answers, including foot size, where your feet hurt and any conditions you tell us about\n- Your order history\n\nCard payments are handled by Stripe. We never see or store your card number.\n\n## How we use it\n- To make, ship and support your orthotics\n- To let you reorder without starting over\n- To email you about your order\n\nWe share your order details with the lab that makes your orthotics and the companies that carry payments, email and packages for us. We do not sell your information.\n\n## Your choices\nYou can edit your details or delete your account at any time from the account page. We keep a record of completed orders where the law or our accounting requires it. For anything else, use the [contact page](#/contact)." }
    ] },
    { id: "terms", label: "Terms", show: true, nav: false, footer: true, title: "Terms of sale", blocks: [
      { type: "text", text: "These terms apply to every order placed with {name}.\n\n## Made for you\nEvery pair is made to order from impressions of your own feet. Production starts once the lab has your impressions.\n\n## Payment\nWe accept FSA, HSA, credit and debit cards. We do not accept insurance and we do not file claims for you.\n\n## Who can order\nOur orthotics are for adults 18 and over. We do not make children's orthotics or diabetic insoles.\n\n## Not medical advice\nThe quiz helps you choose options. It is not a diagnosis and does not replace an exam. See a podiatrist about severe pain, a new injury, numbness or a wound that is not healing.\n\n## Problems with your order\nContact us through the [contact page](#/contact) and we will help." }
    ] }
  ],
  home: {
    question: "Do you need orthotics?",
    intro: "Then you're in the right place. At {name} you choose the orthotic you want and need, and we make it from impressions of your own feet. Every pair is podiatry backed and built for a quality you can feel.",
    primaryButton: "Start the quiz",
    secondaryButton: "Fill out the order form",
    heroImage: "img/hero.webp",
    seal: { show: true, text: "Podiatry Backed Orthotics", center: "30", centerSmall: "years" },
    stylesTitle: "Pick the pair that fits your day",
    stylesText: "Start with a style. You choose the length, covers and support after that.",
    layersTitle: "Four layers, each one your choice",
    layers: [
      { title: "Top cover", text: "The surface your foot rests on. Choose from five materials.", image: "img/layer-top.webp" },
      { title: "Support pads", text: "Cushioning and pads placed only where you ask for them.", image: "img/layer-pad.webp" },
      { title: "Shell", text: "The shaped core that holds your arch. Formed over your own impressions.", image: "img/layer-shell.webp" },
      { title: "Bottom cover", text: "An optional layer that grips and protects the underside.", image: "img/layer-bottom.webp" }
    ],
    backing: { show: true, title: "Backed by 30 years in podiatric medicine", text: "Our orthotics are backed by a podiatric physician with 30 years of experience in the field. That experience guides the options we offer, the questions we ask and the way each order is prepared for the lab." },
    priceTitle: "One clear price for custom-made",
    priceText: "Each pair can be a different style. The lower price applies to the second pair in the same order.",
    showReviews: true, reviewsTitle: "What customers say",
    closingTitle: "Your feet, your choices, your orthotics",
    closingText: "The quiz takes a few minutes, and your answers save as you go."
  },
  how: {
    title: "How to order your orthotics",
    intro: "Fill out the quiz or the order form and check out. From there, everything happens by mail.",
    steps: [
      { title: "Build your pair", text: "Take the quiz, or fill out the order form yourself. Either way you choose the style, length, covers and support.", image: "img/oth-globe.webp" },
      { title: "Step into the foam", text: "We ship you a box with soft foam inside. Step into it to leave an impression of each foot. Instructions are in the box.", image: "img/kit.webp" },
      { title: "Mail your impressions", text: "Send the box to the address in your instructions. We email you when the lab has it.", image: "img/parcel.webp" },
      { title: "We craft and ship", text: "The lab makes your orthotics, usually in 10 to 14 business days after your impressions arrive. Then we ship them to you.", image: "img/pair.webp" }
    ],
    breakTitle: "Breaking in your orthotics",
    breakIntro: "New orthotics change how your feet carry your weight, so give your body time to adjust. Most people need about two weeks.",
    breakIn: [
      { title: "Day 1", text: "Wear them for about one hour, then take them out." },
      { title: "Days 2 to 7", text: "Add about one hour each day. Mild tiredness in your feet or legs is common." },
      { title: "Week 2", text: "Keep building up until you can wear them all day in comfort." },
      { title: "Sports and long days", text: "Wait until a full normal day feels comfortable before you run or train in them." }
    ],
    breakWarning: "Stop wearing them and contact us if you get sharp pain, blisters, numbness or a sore spot."
  },
  faq: [
    { q: "Are they truly custom-made?", a: "Yes. Every pair is made from impressions of your own feet and built to the style, length, covers and support you choose. We don't sell pre-made or one-size insoles." },
    { q: "How do I order my custom orthotics?", a: "Take the quiz or fill out the order form, then check out. We mail you a foam impression kit with instructions. Once your impressions are back, our lab begins crafting your orthotics." },
    { q: "How long does it take to receive my orthotics?", a: "Making them typically takes 10 to 14 business days after we receive your foot impressions. Shipping time depends on where you live." },
    { q: "Will I feel immediate relief?", a: "Usually not right away. Your feet need time to adjust to their new support, so relief comes from following the break-in instructions. Start with about an hour on the first day and build up over about two weeks. See the [break-in guide](#/how)." },
    { q: "Do you accept insurance?", a: "No. We do not accept insurance. We accept FSA, HSA, credit and debit cards. You get an itemized receipt with every order." },
    { q: "Can I use my FSA or HSA card?", a: "Yes. Enter it at checkout like any other card. Your plan decides what it covers, so check with your plan administrator if you're unsure." },
    { q: "Do you keep my info?", a: "Yes. Your account securely keeps your details, your quiz answers and every order, so returning customers can reorder the same orthotics without starting over. You can update your details or delete your account whenever you like." },
    { q: "What does a second pair cost?", a: "The first pair is {price1}. When you order two pairs together, the second is {price2}, so both come to {price_two}. The two pairs can be different styles." },
    { q: "Can I order for a child, or if I have diabetes?", a: "We make orthotics for adults 18 and over, and we don't make diabetic insoles. If you have diabetes or numbness in your feet, please see a podiatrist in person, because poorly matched inserts can cause sores you may not feel." }
  ],
  reviews: { title: "Reviews and comments", intro: "Share how your orthotics are working for you. We check each post before it appears." , empty: "No reviews yet. Yours could be the first." },
  contact: { title: "Contact us", intro: "Send a message and we'll reply by email.", showForm: true },
  checkout: {
    noticeTitle: "Before you pay",
    notice: "We do not accept insurance. We only accept FSA, HSA, credit and debit cards.",
    agree: "I understand that {name} does not accept insurance, and that my orthotics are custom-made for me.",
    thanksTitle: "Thank you. Your order is in.",
    thanksText: "We emailed your receipt. Next, watch your mailbox for the foam impression kit."
  },
  screen: {
    title: "Before we begin",
    help: "We want to be sure mail-order orthotics are safe for you.",
    minor: "Our orthotics are made for adults 18 and over, so we can't take this order. A podiatrist who treats children can help.",
    diabetes: "We don't make diabetic insoles. With diabetes or numb feet, an insert that isn't fitted in person can cause sores you may not feel. Please see a podiatrist, who can fit you safely."
  },
  pricing: { currency: "USD", pairs: [220, 130], shipping: 0, shippingLabel: "Shipping", countries: "United States" },
  quiz: {
    title: "Build your orthotics",
    intro: "Answer in plain English. We translate it for the lab.",
    signIn: "Create a free account first. It saves your answers as you go, so you can stop and pick up again on any device.",
    suggested: "Matches your answers",
    note: "Suggestions are a guide, not a diagnosis.",
    questions: [
      { id: "size", type: "size", title: "Who are these for?", help: "The lab puts this at the top of your work order.", required: true, onForm: true, show: true },
      { id: "pain", type: "footmap", title: "Where do your feet hurt?", help: "Tap every spot that bothers you. Skip this if nothing hurts.", required: false, onForm: true, show: true, lab: "Pain" },
      { id: "conditions", type: "multi", title: "Has a clinician told you that you have any of these?", help: "Choose all that apply.", required: false, onForm: false, show: true, lab: "Reported conditions", options: [
        { id: "pf", label: "Plantar fasciitis", help: "Sore tissue along the bottom of the foot, often worst with the first steps in the morning.", lab: "Plantar fasciitis", image: "img/c-plantar-fasciitis.webp" },
        { id: "spur", label: "Heel spur", help: "A bony growth under the heel bone.", lab: "Heel spur", image: "img/c-heel-spur.webp" },
        { id: "neuroma", label: "Neuroma", help: "An irritated nerve between the toes. It can feel like standing on a pebble.", lab: "Neuroma", image: "img/c-neuroma.webp" },
        { id: "met", label: "Ball-of-foot pain", help: "Also called metatarsalgia. Soreness where you push off.", lab: "Metatarsalgia", image: "img/c-metatarsalgia.webp" },
        { id: "flat", label: "Flat feet", help: "The arch sits low or touches the floor.", lab: "Pes planus", image: "img/c-flat-feet.webp" },
        { id: "cavus", label: "High arches", help: "The arch sits high, so the heel and ball carry more weight.", lab: "Pes cavus", image: "img/c-high-arch.webp" },
        { id: "pron", label: "Ankles that roll inward", help: "Also called overpronation.", lab: "Overpronation", image: "img/c-overpronation.webp" },
        { id: "bigtoe", label: "Stiff or sore big toe joint", help: "Includes bunions and arthritis in the big toe.", lab: "1st MTP joint pain / bunion", image: "img/c-big-toe.webp" },
        { id: "lld", label: "One leg shorter than the other", help: "A difference that a clinician has measured.", lab: "Leg length discrepancy", image: "img/c-leg-length.webp" },
        { id: "none", label: "None of these", help: "", lab: "None reported", image: "img/c-none.webp", exclusive: true, skipLab: true }
      ] },
      { id: "arch", type: "single", title: "What do your arches look like?", help: "Stand up and look at the inside edge of your foot.", required: true, onForm: false, show: true, lab: "Arch type", options: [
        { id: "flat", label: "Low or flat", help: "Most of the inside edge touches the floor.", lab: "Low / flat", image: "img/arch-flat.webp" },
        { id: "normal", label: "Medium", help: "There's a gentle gap under the inside edge.", lab: "Neutral", image: "img/arch-normal.webp" },
        { id: "high", label: "High", help: "There's a tall gap under the inside edge.", lab: "High", image: "img/arch-high.webp" },
        { id: "unsure", label: "I'm not sure", help: "That's fine. Your foam impression will show the lab.", lab: "Not sure", image: "img/c-unsure.webp", skipLab: true }
      ] },
      { id: "use", type: "single", title: "What will you do in them most?", help: "", required: true, onForm: false, show: true, lab: "Primary use", options: [
        { id: "walk", label: "Everyday walking and work", help: "A mix of walking, sitting and errands.", lab: "Everyday walking / work", image: "img/use-walk.webp" },
        { id: "run", label: "Running or sports", help: "Repeated impact and quick changes of direction.", lab: "Running / sport", image: "img/use-run.webp" },
        { id: "stand", label: "Standing all day", help: "Long hours on hard floors.", lab: "Prolonged standing", image: "img/use-stand.webp" },
        { id: "dress", label: "Dress or formal shoes", help: "Snug shoes with little spare room.", lab: "Dress / formal shoes", image: "img/use-dress.webp" }
      ] },
      { id: "feel", type: "single", title: "How should they feel underfoot?", help: "", required: true, onForm: false, show: true, lab: "Preferred feel", options: [
        { id: "firm", label: "Firm and supportive", help: "Your foot stays on top, with little give.", lab: "Firm", image: "img/feel-firm.webp" },
        { id: "soft", label: "Soft and cushioned", help: "Your foot sinks in a little.", lab: "Soft", image: "img/feel-soft.webp" },
        { id: "balanced", label: "A balance of both", help: "Cushion on top with support beneath.", lab: "Balanced", image: "img/feel-balanced.webp" },
        { id: "any", label: "No preference", help: "", lab: "No preference", image: "img/feel-any.webp", skipLab: true }
      ] },
      { id: "style", type: "single", title: "Choose your style", help: "Each style comes with a starting set of choices. You can change them in the next steps.", required: true, onForm: true, show: true, lab: "Orthotic", build: "shell", options: [
        { id: "sport", label: "Sport", help: "Cushioned and steady, for active days and athletic shoes. Starts with a deep heel cup and a multi-color foam cover.", lab: "Sport", form: "type.sport", price: 0, image: "img/style-sport.webp", layer: "sport", suggest: ["use:run", "use:stand"], presets: { mods: { deepheel: { side: "both" } }, top: "multi", length: "full" } },
        { id: "semi", label: "Semi-flex", help: "Supports your arch but bends with your step. Starts at a shorter length with a cushioned Spenco cover.", lab: "Semi-Flex", form: "type.semi", price: 0, image: "img/style-semi.webp", layer: "semi", suggest: ["use:walk"], presets: { top: "spenco", length: "met" } },
        { id: "dress", label: "Dress", help: "Slim, to fit snug dress shoes. Starts with a leather cover.", lab: "Dress", form: "type.dress", price: 0, image: "img/style-dress.webp", layer: "dress", suggest: ["use:dress"], presets: { top: "leather", length: "met" } }
      ] },
      { id: "mods", type: "sided", title: "Do you want added support?", help: "Included in the price. Choose the foot for each one, or skip this step.", required: false, onForm: true, show: true, lab: "Modifications", options: [
        { id: "metpad", label: "Ball-of-foot pad", help: "A soft dome behind the ball of your foot. It spreads the toe bones and eases pressure on sore spots and irritated nerves.", lab: "Metatarsal Pad", form: "mod.met", price: 0, image: "img/mod-met-pad.webp", layer: "met-pad", suggest: ["pain:ball", "pain:between", "conditions:neuroma", "conditions:met"] },
        { id: "heelspur", label: "Heel cushion ring", help: "A padded ring that keeps weight off the sore center of your heel.", lab: "Heel Spur Pad", form: "mod.spur", price: 0, image: "img/mod-heel-spur.webp", layer: "heel-spur", suggest: ["pain:heel", "conditions:spur"] },
        { id: "deepheel", label: "Deeper heel cup", help: "Taller sides that hold your heel steady.", lab: "Deep Heel Cup", form: "mod.deep", price: 0, image: "img/mod-deep-heel.webp", layer: "deep-heel", suggest: ["conditions:pron", "arch:flat"] },
        { id: "heelpost", label: "Heel stabilizer", help: "A firm block under the heel that limits side-to-side rolling.", lab: "Extrinsic Heel Post", form: "mod.post", price: 0, image: "img/mod-heel-post.webp", layer: "heel-post", under: true, suggest: ["conditions:pron"] },
        { id: "archfill", label: "Filled-in arch", help: "Fills the hollow under the arch, so it flattens less when you step.", lab: "Arch Fill", form: "", price: 0, image: "img/oth-arch-fill.webp", layer: "arch-fill", under: true, suggest: ["pain:arch"] },
        { id: "raycut", label: "Relief channel for the big toe side", help: "Trims material along the inside edge, from the arch to the big toe joint, so the joint can drop and bend freely.", lab: "1st Ray Cut Out", form: "", price: 0, image: "img/oth-ray-cut.webp", layer: "ray-cut" }
      ] },
      { id: "extras", type: "sided", title: "Do you need any special features?", help: "Each one adds $10 to the pair. Most people skip these unless a clinician suggested one.", required: false, onForm: true, show: true, lab: "Other", options: [
        { id: "globe", label: "Extra-soft layered build", help: "Three layers: a cushioned top, soft foam beneath it and a leather underside.", lab: "GLOBE Orthotic: Plastazote under Spenco top; leather bottom", form: "oth.globe", price: 10, noSide: true, image: "img/oth-globe.webp", layer: "", suggest: ["feel:soft"], needs: { top: ["spenco"], bottom: ["leather"] } },
        { id: "ucbl", label: "High-sided full control", help: "Tall walls wrap your heel and midfoot. The most controlling option.", lab: "UCBL", form: "oth.ucbl", price: 10, noSide: true, image: "img/oth-ucbl.webp", layer: "ucbl", suggest: [] },
        { id: "mortons", label: "Stiff support under the big toe", help: "A firm strip that limits how much a painful big toe joint bends.", lab: "Morton's Extension", form: "oth.mortons", price: 10, image: "img/oth-mortons.webp", layer: "mortons", suggest: ["pain:bigtoe", "conditions:bigtoe"], needs: { length: ["full"] } },
        { id: "toefiller", label: "Toe filler", help: "Fills the space in your shoe if you are missing a toe or part of the forefoot.", lab: "Toe Filler", form: "oth.filler", price: 10, image: "img/oth-toe-filler.webp", layer: "toe-filler", suggest: [], needs: { length: ["full"] } },
        { id: "cut1", label: "Cut-out under the big toe joint", help: "Removes material under the big toe joint to take pressure off it.", lab: "Met-head Cutout: 1st", form: "oth.cut1", price: 10, image: "img/oth-cut-1.webp", layer: "cut-1", suggest: [] },
        { id: "cut5", label: "Cut-out under the little toe joint", help: "Removes material under the little toe joint to take pressure off it.", lab: "Met-head Cutout: 5th", form: "oth.cut5", price: 10, image: "img/oth-cut-5.webp", layer: "cut-5", suggest: ["pain:outer"] },
        { id: "archreinf", label: "Reinforced arch", help: "A stronger arch that resists flattening under heavier loads.", lab: "Arch Reinforcement", form: "oth.arch", price: 10, image: "img/oth-arch-reinf.webp", layer: "arch-reinf", under: true, suggest: [] },
        { id: "heellift", label: "Heel lift", help: "Raises one or both heels. Choose this only if a clinician measured the height you need.", lab: "Heel Lift", form: "oth.lift", price: 10, image: "img/oth-heel-lift.webp", layer: "heel-lift", under: true, suggest: ["conditions:lld"], input: { label: "Height", unit: "mm", min: 1, max: 12 } }
      ] },
      { id: "length", type: "single", title: "How long should they be?", help: "Longer covers more of your foot. Shorter leaves more room for your toes.", required: true, onForm: true, show: true, lab: "Extension", build: "length", options: [
        { id: "full", label: "Full length", help: "Heel to toe tips. You take out the insole that came with the shoe.", lab: "Full", form: "ext.full", price: 0, image: "img/len-full.webp", layer: "full" },
        { id: "sulcus", label: "To the base of the toes", help: "Cushions the ball of your foot and leaves your toes free.", lab: "Sulcus", form: "ext.sulcus", price: 0, image: "img/len-sulcus.webp", layer: "sulcus" },
        { id: "met", label: "To the ball of the foot", help: "The shortest. Best for tight shoes.", lab: "Methead", form: "ext.met", price: 0, image: "img/len-met.webp", layer: "met", suggest: ["use:dress"] }
      ] },
      { id: "top", type: "single", title: "What should touch your foot?", help: "This is the top cover.", required: true, onForm: true, show: true, lab: "Top Cover", build: "top", options: [
        { id: "spenco", label: "Cushioned fabric (Spenco)", help: "Springy foam rubber under smooth fabric. It helps cut down on rubbing.", lab: "Spenco", form: "top.spenco", price: 0, image: "img/top-spenco.webp", layer: "spenco", suggest: ["feel:soft", "feel:balanced"] },
        { id: "perf", label: "Breathable foam (perforated EVA)", help: "Light foam with small holes that let air through.", lab: "Perforated EVA", form: "top.perf", price: 0, image: "img/top-perf.webp", layer: "perf", suggest: ["use:stand"] },
        { id: "leather", label: "Leather", help: "Thin, smooth and long-wearing. Takes up the least room.", lab: "Leather", form: "top.leather", price: 0, image: "img/top-leather.webp", layer: "leather", suggest: ["use:dress", "feel:firm"] },
        { id: "multi", label: "Multi-color foam (EVA)", help: "Lightweight, springy foam in a speckled pattern.", lab: "Multi-Color EVA", form: "top.multi", price: 0, image: "img/top-multi.webp", layer: "multi", suggest: ["use:run"] },
        { id: "plastazote", label: "Extra-soft foam (Plastazote)", help: "Very soft foam that molds to your foot as you wear it.", lab: "Plastazote", form: "top.plastazote", price: 0, image: "img/top-plastazote.webp", layer: "plastazote", suggest: ["feel:soft"] }
      ] },
      { id: "bottom", type: "single", title: "What should go underneath?", help: "The bottom cover sits against your shoe.", required: true, onForm: true, show: true, lab: "Bottom cover", options: [
        { id: "none", label: "No bottom cover", help: "The bare shell. The thinnest choice.", lab: "None", form: "", price: 0, image: "img/bot-none.webp", skipLab: true },
        { id: "suede", label: "Suede", help: "Soft and grippy, so it stays put in the shoe.", lab: "Suede", form: "", price: 0, image: "img/bot-suede.webp" },
        { id: "vinyl", label: "Vinyl", help: "Smooth and easy to wipe clean.", lab: "Vinyl", form: "", price: 0, image: "img/bot-vinyl.webp" },
        { id: "eva", label: "Foam (EVA)", help: "Light, with a little extra cushioning.", lab: "EVA", form: "", price: 0, image: "img/bot-eva.webp" },
        { id: "cork", label: "Cork", help: "Natural, light and slightly springy.", lab: "Cork", form: "", price: 0, image: "img/bot-cork.webp" },
        { id: "spenco", label: "Cushioned fabric (Spenco)", help: "Adds a springy layer under the shell.", lab: "Spenco", form: "", price: 0, image: "img/bot-spenco.webp" },
        { id: "leather", label: "Leather", help: "Thin and long-wearing.", lab: "Leather", form: "", price: 0, image: "img/bot-leather.webp" },
        { id: "plastazote", label: "Extra-soft foam (Plastazote)", help: "Very soft foam underneath.", lab: "Plastazote", form: "", price: 0, image: "img/bot-plastazote.webp" }
      ] },
      { id: "notes", type: "text", title: "Anything else the lab should know?", help: "Shoe type, past orthotics, or instructions from your podiatrist.", placeholder: "Type your notes here", required: false, onForm: true, show: true, lab: "Customer note", max: 400 }
    ]
  }
};
if (typeof module !== "undefined") module.exports = SITE_CONTENT;
