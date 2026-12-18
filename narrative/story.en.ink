// ============================================================================
// SAPATAMA — 5-DAY FRIENDLY MPLS SIMULATION FOR SMP & SMA (English Edition)
// Official Indonesian Regulatory Framework:
//   - Permendikdasmen No. 12/2026 on Friendly MPLS (updating Permendikbud 18/2016)
//   - Permendikbudristek No. 46/2023 on Violence Prevention in Schools (PPKSP / TPPK)
//   - Law No. 35/2014 on Child Protection (Art. 54 & 76C)
//   - 7 Habits of Great Indonesian Children (7 KAIH) & 8 Graduate Profile Dimensions
//   - Martin Joos's 5 Speech Registers (Frozen, Formal, Consultative, Casual, Intimate)
// ============================================================================

VAR current_slot = 1
VAR max_slots = 5

VAR score_safety = 3
VAR score_habits = 3
VAR score_social = 3
VAR score_growth = 3

VAR nadia_part = 1
VAR rafi_part = 1
VAR zahra_part = 1
VAR rani_part = 1
VAR bagas_part = 1

VAR trust_nadia = 0
VAR trust_rafi = 0
VAR trust_zahra = 0
VAR trust_rani = 0
VAR trust_bagas = 0

VAR flag_pledge_reflected = false
VAR flag_welcomed_nadia = false
VAR flag_stood_for_rafi = false
VAR flag_reported_tppk = false
VAR flag_joined_showcase = false
VAR flag_digital_wise = false
VAR flag_helped_bagas = false
VAR flag_refused_fee = false
VAR flag_7kaih_commit = false
VAR flag_register_wise = false
VAR flag_rejected_hazing = false
VAR flag_joined_bad_habit = false

VAR student_gender = "male"
VAR s_role = "New Student (Boy)"
VAR s_call = "you"
VAR s_pronoun = "new classmate"

VAR school_level = "SMP"
VAR track_id = "smp_sains"
VAR track_category = "sains_riset"
VAR track_name = "Youth Science & Discovery"
VAR school_name = "Sapatama"
VAR grade_label = "Grade VII"
VAR phase_label = "Phase D • Junior High"
VAR gugus_name = "Science Discovery Squad"
VAR club_showcase = "Youth Science Club (KIR)"
VAR nadia_worry = "feeling nervous around new lab tools"
VAR nadia_activity = "building a clean-water filter together"
VAR zahra_idea = "hosting a joyful eco-science demo corner"
VAR zahra_role = "a water filtration and safe chemistry demo"
VAR rani_temptation = "filming a classmate's lab spill for laughs"
VAR bagas_anchor = "hands-on models and nature observation"
VAR day2_activity = "checking balanced nutrition in healthy packed lunches"
VAR day5_showcase = "Friendly Mini Science Discovery Expo"
VAR growth_focus = "Scientific curiosity, bold questions, and safe teamwork"

VAR school_region = "kabupaten"
VAR speech_style = "formal"
VAR reg_label = "Regency"
VAR reg_full_label = "Regency / Semi-Urban School"
VAR reg_opening = "Morning energy buzzes at the school gate."
VAR reg_tour = "Students from diverse backgrounds make our campus vibrant."
VAR reg_digital = "batch WhatsApp groups and social feeds are buzzing from day one"
VAR reg_food = "balanced home-packed lunches and clean canteen options"
VAR reg_risk = "roadside hangouts and disguised online betting links in teen chats"

-> intro_opening

=== intro_opening ===
#bg:school_exterior:blur #char_clear #speaker:none #bgm:school_morning #register:frozen
Day 1 of Friendly School Orientation (MPLS Ramah) at {school_name} ({reg_full_label}) begins! {reg_opening}

#char_right:mark:neutral #speaker:mark #register:frozen
"With full mindfulness, we open this five-day Friendly MPLS under Permendikdasmen Regulation No. 12 of 2026 on MPLS, Permendikbudristek No. 46 of 2023 on Violence Prevention (PPKSP), and Child Protection Law No. 35 of 2014."

#speaker:mark #register:frozen #choice_side:left
"We solemnly pledge to uphold our school as a safe, comfortable, inclusive, hazing-free, fee-free, and joyful second home for every incoming {grade_label} student!"
* {speech_style == "formal"} [I am ready to join Friendly MPLS with discipline, courtesy, and respect for every member of this school.]
    ~ flag_pledge_reflected = true
    ~ score_safety += 1
    ~ score_social += 1
    #char_right:mark:happy #speaker:mark #stat:safety:+1
    What an admirable spirit! May these five days launch a meaningful learning journey for you at {school_name}.
    -> intro_pagi_ceria
* {speech_style == "casual"} [Awesome, Pak! Super relieved and excited that MPLS here is warm, fun, and zero-hazing!]
    ~ flag_pledge_reflected = true
    ~ score_safety += 1
    ~ score_social += 1
    #char_right:mark:happy #speaker:mark #stat:social:+1
    Love that bright energy! Remember, this school is your second home — let's care for it together!
    -> intro_pagi_ceria
* [Hoping these five MPLS days go smoothly and joyfully!]
    ~ score_habits += 1
    #char_right:mark:happy #speaker:mark
    They surely will! Let's kick off Pagi Ceria with Pak Arif and Kak Laras.
    -> intro_pagi_ceria

=== intro_pagi_ceria ===
#bg:sports_field:blur #char_left:jamie:happy #char_right:anais:happy #speaker:jamie #bgm:outdoor_breeze #register:consultative
Welcome to {school_name}, {grade_label} ({phase_label}) newcomer! I'm Pak Arif, MPLS Coordinator and your squad advisor in {gugus_name} for {track_name}.

#speaker:jamie
{reg_tour} Under Permendikdasmen No. 12/2026, all 5 days are teacher-guided with zero absurd props, zero fees, warm 5S courtesy (Smile, Greet, Welcome, Polite, Respectful), and the 7 Habits of Great Indonesian Children!

#speaker:anais #register:casual #choice_side:left
Hey everyone! I'm Kak Laras, Student Council Chair. Under the 2026 rule, student mentors are screened to ensure zero history of violence — we're here to help you explore {club_showcase} joyfully, never to yell or haze!
* {school_level == "SMP"} [Nice to meet you, Pak Arif & Kak Laras! Coming straight from primary school felt nerve-wracking, yet I already feel much calmer.]
    ~ score_social += 1
    #char_right:anais:happy #speaker:anais #stat:social:+1
    Totally normal to feel butterflies starting junior high! In {gugus_name} we look out for each other from day one.
    -> intro_to_hub
* {school_level == "SMA"} [Thank you for the warm welcome! I'm excited to explore {track_name} and plan my Grade X path.]
    ~ score_growth += 1
    #char_left:jamie:happy #speaker:jamie #stat:growth:+1
    Fantastic drive! Grade X is the ideal launchpad for discovering your strengths across the 8 Graduate Profile Dimensions.
    -> intro_to_hub
* [Ready for Pagi Ceria and meeting new friends in {gugus_name}!]
    ~ score_habits += 1
    #char_right:anais:happy #speaker:anais
    That's the spirit! After morning stretches and singing "Hari Baru", you have break time to greet new classmates around campus!
    -> intro_to_hub

=== intro_to_hub ===
#speaker:none
You step into {school_name}'s bright courtyard. The campus map opens — choose a new classmate to greet on Day 1!
#return_hub
-> END

=== post_episode_router ===
~ current_slot += 1
{
- current_slot == 2:
    -> spine_day_1
- current_slot == 3:
    -> spine_day_2
- current_slot == 4:
    -> spine_day_3
- current_slot == 5:
    -> spine_day_4
- else:
    -> mpls_finale
}

// ============================================================================
// ARC 1: WELCOMING NADIA (5S KINDNESS & INCLUSION)
// ============================================================================
=== nadia_adapt_1 ===
#bg:classroom_empty:blur #char_left:none #char_right:abby:worried #speaker:none #bgm:calm_indoor #register:casual
During break in {gugus_name}'s room, you spot Nadia sitting alone in the corner hugging her notebook — clearly {nadia_worry}.

#speaker:abby #choice_side:left
Oh... hi. Sorry, I'm just sitting quietly here. Feels like everyone already has friend groups from their old school...
* {speech_style == "formal"} [Hello Nadia, pleasure to meet you! Please join our group — every new student belongs equally here.]
    ~ flag_welcomed_nadia = true
    ~ trust_nadia += 2
    ~ score_social += 2
    #char_right:abby:happy #speaker:abby #stat:social:+1
    That is so kind! Thank you for greeting me first — 5S hospitality at {school_name} really feels genuine!
    -> nadia_1_share
* {speech_style == "casual"} [Hey Nadia! Don't sit alone in the corner — come hang out with us, I barely know anyone yet either!]
    ~ flag_welcomed_nadia = true
    ~ trust_nadia += 2
    ~ score_social += 2
    #char_right:abby:happy #speaker:abby #stat:social:+1
    Haha, what a relief! I thought I was the only awkward newcomer today. Thanks so much for saying hi!
    -> nadia_1_share
* [No worries if you want space — you'll get used to it eventually.]
    #char_right:abby:worried #speaker:abby
    Yeah... thanks for stopping by. Honestly I was hoping to chat with someone before the next session starts.
    #char_clear #speaker:none
    Nadia looks back down at her notebook. You realise taking one extra minute to include someone means the world on Day 1.
    -> nadia_1_end

=== nadia_1_share ===
#char_right:abby:thoughtful #speaker:abby #register:intimate #choice_side:left
Honestly, I barely slept last night worrying about fitting into {grade_label}. Though hearing we're both in {track_name} makes me curious...
* [Let's try {nadia_activity} together so it feels relaxed!]
    ~ trust_nadia += 2
    ~ score_growth += 1
    ~ score_social += 1
    #char_right:abby:happy #speaker:abby #stat:growth:+1
    Really?! Doing it as a pair makes it way less scary — count me in!
    -> nadia_1_end
* [I had butterflies too! Let's try the Sleep Early habit (7 KAIH) tonight so we feel fresh tomorrow.]
    ~ trust_nadia += 1
    ~ score_habits += 2
    #char_right:abby:happy #speaker:abby #stat:habits:+1
    Good point — proper rest definitely keeps morning nerves calm!
    -> nadia_1_end

=== nadia_1_end ===
~ nadia_part = 2
#complete_arc:nadia:1
-> post_episode_router

=== nadia_adapt_2 ===
#bg:science_lab:blur #char_left:none #char_right:abby:neutral #speaker:none #bgm:school_morning #register:consultative
During {club_showcase} exploration, Nadia jots down a brilliant idea in her notebook, yet her hands shake when it's time to speak.

#char_left:natalie:happy #char_right:abby:worried #speaker:natalie #choice_side:left
Anyone else from {gugus_name} want to add an idea for our {track_name} activity?
* [Invite Nadia to co-share: "Nadia has a great idea, Bu — may we present it together?"]
    ~ trust_nadia += 2
    ~ score_social += 2
    ~ score_growth += 1
    #char_right:abby:happy #speaker:abby #stat:social:+1
    Thanks for backing me up! We thought we could make our activity inclusive so every {grade_label} student gets a turn!
    #char_left:natalie:happy #speaker:natalie
    Wonderful! Lifting each other up is true Collaboration & Communication under the 8 Graduate Profile Dimensions!
    -> nadia_2_end
* [Read Nadia's note aloud while proudly crediting her name]
    ~ trust_nadia += 1
    ~ score_social += 1
    #char_right:abby:happy #speaker:abby
    Thanks for giving me credit — next time I promise I'll speak up myself!
    -> nadia_2_end
* [Jump in with your own idea instead to keep things moving]
    ~ trust_nadia -= 1
    #char_right:abby:worried #speaker:abby
    Oh... sure, your idea works too. I'll just keep my notes closed then.
    #speaker:none
    Nadia closes her notebook quietly, wishing she had been given space to share.
    -> nadia_2_end

=== nadia_2_end ===
~ nadia_part = 3
#complete_arc:nadia:2
-> post_episode_router

=== nadia_adapt_3 ===
#bg:debate_hall:blur #char_left:none #char_right:abby:thoughtful #speaker:abby #bgm:calm_indoor #register:intimate #choice_side:left
Right before our {day5_showcase} showcase at {school_name}, my heart is still racing... do you really think I can go onstage?
* [You've got this, Nadia! Friendly MPLS celebrates courage together — nobody is here to judge you.]
    ~ trust_nadia += 2
    ~ score_social += 2
    ~ score_growth += 1
    #char_right:abby:happy #speaker:abby #stat:growth:+1
    Thank you! From hiding in the corner on Day 1 to stepping onstage with {gugus_name} — I can't wait!
    -> nadia_3_end
* [Let's take one slow breath and walk through our cue together — nice and easy!]
    ~ trust_nadia += 2
    ~ score_habits += 1
    ~ score_social += 1
    #char_right:abby:happy #speaker:abby #stat:habits:+1
    Deep breath in... and out... wow, that really calms my nerves! Thanks for being my first true friend at {school_name}!
    -> nadia_3_end

=== nadia_3_end ===
#char_left:jamie:happy #speaker:jamie #register:consultative
Pak Arif smiles warmly: "That is the heart of Friendly MPLS — no newcomer stands alone!"
~ nadia_part = 99
#complete_arc:nadia:3
-> post_episode_router

// ============================================================================
// ARC 2: STAND UP FOR RAFI (ANTI-HAZING REG. 12/2026 & TPPK 46/2023)
// ============================================================================
=== rafi_safe_1 ===
#bg:hallway_crowded:blur #char_left:connor:worried #char_right:rahul:amused #speaker:none #bgm:tension_soft #register:casual
In a quiet hallway corner of {school_name} out of teachers' sight, Kak Dito (an older student not on the official MPLS team) blocks Rafi with a smirk.

#speaker:rahul
{
- school_level == "SMP":
    Hey Grade VII newbie! Tomorrow you're wearing mismatched socks, a candy necklace, and a sack backpack to prove "junior grit"! Don't snitch to teachers!
- else:
    Hey Grade X newbie! If you want "official" batch status, tomorrow bring a cardboard helmet and buy seniors snacks behind the canteen!
}

#char_left:connor:worried #speaker:connor
Wait... the Principal just said under Permendikdasmen No. 12/2026 absurd props, hazing, and fees are strictly banned...

#speaker:rahul #choice_side:left
Rules on paper don't beat old seniority traditions! What are you staring at, newbie?
* [Stay calm and firm: "Sorry Kak, Permendikdasmen 12/2026 and the Child Protection Law ban hazing and absurd props. Come on Rafi, let's see Pak Arif!"]
    ~ flag_stood_for_rafi = true
    ~ trust_rafi += 2
    ~ score_safety += 3
    #char_right:rahul:annoyed #speaker:rahul #stat:safety:+1
    Tch! Newbies quoting regulations now! Watch the group chat later...
    #char_right:none #char_left:connor:happy #speaker:connor
    Thank you so much for standing with me! My hands were shaking!
    -> rafi_1_end
* [Guide Rafi safely away and immediately fetch Kak Laras (OSIS Chair) & Pak Arif]
    ~ flag_stood_for_rafi = true
    ~ trust_rafi += 2
    ~ score_safety += 2
    ~ score_social += 1
    #char_right:anais:thoughtful #speaker:anais #stat:safety:+1
    Smart move staying calm! Kak Dito wasn't approved for MPLS because Regulation 12/2026 requires violence-free character for student mentors. Let's report this safely to Bu Ratna (TPPK)!
    -> rafi_1_end
* [Stay quiet out of fear of getting targeted next]
    ~ score_safety -= 1
    #char_left:connor:worried #speaker:connor
    You're... not helping me? I really hoped a squadmate would walk with me to tell a teacher...
    #speaker:none
    Kak Dito walks off laughing while Rafi looks crushed. Silence leaves hazing unchecked.
    -> rafi_1_end

=== rafi_1_end ===
~ rafi_part = 2
#complete_arc:rafi:1
-> post_episode_router

=== rafi_safe_2 ===
#bg:staffroom:blur #char_left:connor:worried #char_right:julia:thoughtful #speaker:none #bgm:calm_indoor #register:formal
Next morning, Rafi shows screenshots of cyber-mockery threats from an unknown account ({reg_digital}). You both visit Bu Ratna (Counsellor & TPPK Anti-Violence Lead).

#speaker:julia #register:formal #choice_side:left
Thank you for coming to the TPPK desk. Under Permendikbudristek No. 46/2023 (PPKSP), verbal and cyber bullying are among the 6 protected violence categories with confidential reporting. How would you like to present your report?
* {speech_style == "formal"} [Respectfully, Bu Ratna, we wish to submit a formal report regarding prop coercion and cyberbullying threats against Rafi, along with screenshot evidence for safe TPPK review.]
    ~ flag_reported_tppk = true
    ~ trust_rafi += 2
    ~ score_safety += 2
    ~ score_social += 1
    #char_right:julia:happy #speaker:julia #stat:safety:+1
    Clear, poised, and evidence-based! Using Formal register helps TPPK log the facts accurately, protect reporters, and ensure fair restorative action!
    -> rafi_2_end
* {speech_style == "casual"} [Bu Ratna, here are the threat screenshots against Rafi — we need TPPK protection so MPLS stays safe and bully-free.]
    ~ flag_reported_tppk = true
    ~ trust_rafi += 2
    ~ score_safety += 2
    #char_right:julia:happy #speaker:julia #stat:safety:+1
    Brave move saving evidence and coming straight to TPPK! Your identities are protected while our team handles intervention and support.
    -> rafi_2_end
* [Maybe we should just roast them back in the group chat to get even, Bu.]
    ~ score_safety -= 1
    #char_right:julia:worried #speaker:julia
    Please don't — retaliating online only escalates harm and breaks digital ethics. Let TPPK address it safely and fairly.
    -> rafi_2_end

=== rafi_2_end ===
~ rafi_part = 3
#complete_arc:rafi:2
-> post_episode_router

=== rafi_safe_3 ===
#bg:sports_field:blur #char_left:steven:happy #char_right:connor:happy #speaker:connor #bgm:outdoor_breeze #register:casual #choice_side:left
Thanks to Bu Ratna and Pak Arif, TPPK stepped in firmly and Kak Dito sincerely apologised! Bima and I feel completely safe now — thank you for having my back!
* [Anytime, Rafi! In a safe school, every student deserves to learn without fear.]
    ~ trust_rafi += 2
    ~ score_safety += 1
    ~ score_social += 2
    #char_right:connor:happy #speaker:connor #stat:social:+1
    100% agreed! Let's join Pagi Ceria with Bima!
    -> rafi_3_end
* [Props to you for reporting bravely too — that's real Child Protection awareness!]
    ~ trust_rafi += 2
    ~ score_safety += 2
    #char_left:steven:happy #speaker:steven #stat:safety:+1
    Right! Speaking up to TPPK isn't "snitching" — it's keeping our whole campus safe!
    -> rafi_3_end

=== rafi_3_end ===
~ rafi_part = 99
#complete_arc:rafi:3
-> post_episode_router

// ============================================================================
// ARC 3: ZAHRA'S TALENT QUEST (8 GRADUATE PROFILE DIMENSIONS)
// ============================================================================
=== zahra_talent_1 ===
#bg:debate_hall:blur #char_left:none #char_right:zoe:happy #speaker:zoe #bgm:school_morning #register:casual
Hey {gugus_name} teammate! I'm Zahra! Watching {club_showcase} gave me a fun idea: what if we try {zahra_idea} for Day 5?

#char_left:grace:thoughtful #char_right:zoe:happy #speaker:grace #choice_side:left
Cool idea, yet isn't that ambitious for brand-new {grade_label} students? What if classmates prefer sticking to cliques?
* [Back Zahra: "Friendly MPLS is all about discovering our strengths! Let's shape {zahra_role} so everyone in {gugus_name} gets a joyful part!"]
    ~ flag_joined_showcase = true
    ~ trust_zahra += 2
    ~ score_growth += 2
    ~ score_social += 1
    #char_right:zoe:happy #speaker:zoe #stat:growth:+1
    Yes!! True Critical Reasoning and Creativity — every voice in {gugus_name} makes it stronger!
    -> zahra_1_end
* [Plan wisely: "Great idea — let's keep tasks light and use free campus materials so nobody's family pays a rupiah!"]
    ~ flag_joined_showcase = true
    ~ trust_zahra += 2
    ~ score_growth += 2
    ~ score_safety += 1
    #char_left:grace:happy #speaker:grace #stat:growth:+1
    Smart and inclusive — zero cost, maximum creativity!
    -> zahra_1_end
* [Sounds tiring — I'd rather just sit in the audience.]
    #char_right:zoe:thoughtful #speaker:zoe
    Aw... I was really hoping you'd join our core squad team. Jump in anytime if you change your mind!
    -> zahra_1_end

=== zahra_1_end ===
~ zahra_part = 2
#complete_arc:zahra:1
-> post_episode_router

=== zahra_talent_2 ===
#bg:classroom_students:blur #char_left:anandita:annoyed #char_right:zoe:annoyed #speaker:none #bgm:tension_soft #register:consultative
While preparing {zahra_role}, Zahra and Rani clash: Zahra wants deep educational substance while Rani wants catchy modern visuals.

#speaker:zoe #choice_side:left
If it's all flashy social-media style, the whole Friendly MPLS message gets lost!
* [Bridge both strengths: "What if we combine Zahra's meaningful message with Rani's fresh visual design? Together it'll shine!"]
    ~ trust_zahra += 2
    ~ trust_rani += 1
    ~ score_social += 2
    ~ score_growth += 1
    #char_right:zoe:happy #char_left:anandita:happy #speaker:zoe #stat:social:+1
    Actually... that solves everything! Deep meaning plus eye-catching style!
    -> zahra_2_end
* [Hold a fair group vote listening to every {gugus_name} member]
    ~ trust_zahra += 1
    ~ score_social += 2
    #char_left:anandita:neutral #speaker:anandita #stat:social:+1
    Fair enough — when everyone votes openly, I'm happy to back the team decision!
    -> zahra_2_end

=== zahra_2_end ===
~ zahra_part = 3
#complete_arc:zahra:2
-> post_episode_router

=== zahra_talent_3 ===
#bg:debate_hall:blur #char_left:natalie:happy #char_right:zoe:happy #speaker:natalie #bgm:school_morning #register:consultative #choice_side:left
Dress rehearsal for {day5_showcase} went wonderfully! Bu Sinta and Kak Laras applaud {gugus_name}'s unity.
* [It's a true team effort by all of {gugus_name} — even classmates who felt shy on Day 1!]
    ~ trust_zahra += 2
    ~ score_social += 2
    ~ score_growth += 1
    #char_right:zoe:happy #speaker:zoe #stat:growth:+1
    Absolutely! Exploring talents feels twice as joyful when we lift each other up!
    -> zahra_3_end
* [Thank you for mentoring us, Bu Sinta — we're excited to join {club_showcase} this term!]
    ~ trust_zahra += 1
    ~ score_growth += 2
    #char_left:natalie:happy #speaker:natalie #stat:growth:+1
    {club_showcase} welcomes every single one of you!
    -> zahra_3_end

=== zahra_3_end ===
~ zahra_part = 99
#complete_arc:zahra:3
-> post_episode_router

// ============================================================================
// ARC 4: RANI'S SOCIAL MEDIA TRAP & 7 HABITS SLEEP
// ============================================================================
=== rani_digital_1 ===
#bg:classroom_students:blur #char_left:none #char_right:anandita:worried #speaker:none #bgm:calm_indoor #register:casual
Between MPLS sessions, Rani yawns constantly after scrolling until 2 AM. Suddenly she sneaks her phone camera up, about to try {rani_temptation}.

#speaker:anandita #choice_side:left
Psst! Watch — if I drop this in the batch chat, everyone's gonna laugh and blow it up! Cool, right?
* [Gently speak up: "Please don't, Ran — imagine being in their shoes. Under Friendly MPLS and PPKSP 46/2023, posting embarrassing clips without consent is cyberbullying."]
    ~ flag_digital_wise = true
    ~ trust_rani += 2
    ~ score_growth += 2
    ~ score_safety += 2
    #char_right:anandita:thoughtful #speaker:anandita #stat:growth:+1
    Whoa... good catch. I just wanted quick likes and didn't think how deeply it could hurt a classmate. Deleting it right now.
    -> rani_1_end
* [Suggest a consent-based positive photo: "Let's take an awesome squad selfie everyone approves of instead!"]
    ~ flag_digital_wise = true
    ~ trust_rani += 2
    ~ score_social += 2
    ~ score_growth += 1
    #char_right:anandita:happy #speaker:anandita #stat:social:+1
    Way better and totally safe! Let's ask Nadia and everyone to join!
    -> rani_1_end
* [Chuckle and let her post it anyway]
    ~ flag_joined_bad_habit = true
    ~ score_safety -= 1
    ~ score_growth -= 1
    #char_right:anandita:worried #speaker:anandita
    Uh oh... five minutes later people are upset and Kak Laras called it out. I really regret posting without thinking...
    -> rani_1_end

=== rani_1_end ===
~ rani_part = 2
#complete_arc:rani:1
-> post_episode_router

=== rani_digital_2 ===
#bg:hallway_empty:blur #char_left:anais:neutral #char_right:anandita:thoughtful #speaker:anandita #bgm:calm_indoor #register:intimate #choice_side:left
Honestly... I scroll till 2 AM from FOMO because I want to fit in fast in {grade_label}. Yet every morning I'm wiped out at Pagi Ceria...
* [Encourage warmly: "You don't need viral drama to belong, Ran. Let's do the 7 Habits challenge together: screens off at 9 PM so we Sleep Early and Wake Up Early!"]
    ~ trust_rani += 2
    ~ score_habits += 2
    ~ score_social += 1
    #char_right:anandita:happy #speaker:anandita #stat:habits:+1
    Thanks for not judging me... deal! Phone stays off my bed at nine tonight!
    -> rani_2_end
* [Invite her to channel her camera skill into Kak Laras's positive school media team]
    ~ trust_rani += 2
    ~ score_growth += 2
    #char_left:anais:happy #speaker:anais #stat:growth:+1
    Your creative eye is perfect for positive, consent-first school storytelling!
    -> rani_2_end

=== rani_2_end ===
~ rani_part = 3
#complete_arc:rani:2
-> post_episode_router

=== rani_digital_3 ===
#bg:sports_field:blur #char_left:none #char_right:anandita:happy #speaker:anandita #bgm:outdoor_breeze #register:casual #choice_side:left
Look! I woke up refreshed for Pagi Ceria, and Bu Sinta praised our {gugus_name} photo highlight because everyone gave happy consent!
* [Awesome turnaround, Rani! Proof that 7 Habits and kind digital ethics brighten every day!]
    ~ trust_rani += 2
    ~ score_habits += 1
    ~ score_growth += 2
    #char_right:anandita:happy #speaker:anandita #stat:habits:+1
    Thank you for being honest with me in such a caring way!
    -> rani_3_end

=== rani_3_end ===
~ rani_part = 99
#complete_arc:rani:3
-> post_episode_router

// ============================================================================
// ARC 5: REACHING OUT TO BAGAS (ANTI-ONLINE GAMBLING & INTIMATE EMPATHY)
// ============================================================================
=== bagas_peer_1 ===
#bg:school_exterior:blur #char_left:none #char_right:ethan:worried #speaker:none #bgm:tension_soft #register:casual
Near {school_name}'s back gate at break, Bagas looks tense shaking off outsiders near the fence. In this {reg_label} setting, {reg_risk}.

#speaker:ethan #choice_side:left
Hey... it's nothing. Just head back inside without me.
* {speech_style == "casual"} [Easy, Gas — not trying to pry, just checking you're safe. Let's head back to {gugus_name} together!]
    ~ flag_helped_bagas = true
    ~ trust_bagas += 2
    ~ score_social += 2
    #char_right:ethan:thoughtful #speaker:ethan #stat:social:+1
    ...Thanks for caring. Someone outside pitched a "bonus cash game" link that's clearly online gambling and dared me to skip tomorrow. Didn't know how to walk away.
    -> bagas_1_end
* {speech_style == "formal"} [Hello Bagas, I just wanted to make sure you are safe. Let's walk back inside the school yard together.]
    ~ flag_helped_bagas = true
    ~ trust_bagas += 2
    ~ score_safety += 2
    #char_right:ethan:thoughtful #speaker:ethan #stat:safety:+1
    Thanks for stepping over. Someone outside offered an online gambling link and urged me to skip school — glad you arrived so I could leave right away.
    -> bagas_1_end
* [Alright then, heading back first.]
    #char_right:ethan:worried #speaker:ethan
    Sure... thanks. (Bagas sighs heavily as his phone buzzes again with tempting outside messages.)
    -> bagas_1_end

=== bagas_1_end ===
~ bagas_part = 2
#complete_arc:bagas:1
-> post_episode_router

=== bagas_peer_2 ===
#bg:hallway_empty:blur #char_left:none #char_right:ethan:worried #speaker:ethan #bgm:calm_indoor #register:intimate #choice_side:left
Can I be totally honest? I briefly considered trying that betting app to earn my own pocket money... yet today's MPLS session warned online gambling is rigged to trap teens in addiction, right?
* [Support warmly: "100% rigged, Gas — the house always wins and traps players. Let's talk safely with Bu Ratna (BK) and pour your energy into {bagas_anchor}!"]
    ~ flag_helped_bagas = true
    ~ trust_bagas += 3
    ~ score_safety += 2
    ~ score_growth += 2
    #char_left:julia:happy #char_right:ethan:thoughtful #speaker:julia #stat:growth:+1
    Bu Ratna greets you both warmly: "Saying no to online gambling, vaping, and risky hangouts shows real teen independence! Counselling is always a judgement-free safe space."
    -> bagas_2_end
* [Help Bagas block the unknown contacts right away and refocus together on {gugus_name}'s positive project]
    ~ flag_helped_bagas = true
    ~ trust_bagas += 2
    ~ score_safety += 2
    ~ score_habits += 1
    #char_right:ethan:happy #speaker:ethan #stat:safety:+1
    Blocked every single one! Huge weight off my chest — thanks for looking out for me!
    -> bagas_2_end

=== bagas_2_end ===
~ bagas_part = 3
#complete_arc:bagas:2
-> post_episode_router

=== bagas_peer_3 ===
#bg:classroom_empty:blur #char_left:none #char_right:ethan:happy #speaker:ethan #bgm:school_morning #register:intimate #choice_side:left
I thought my first week at {school_name} would be miserable, yet having a real friend like you made me excited about {bagas_anchor}!
* [We grow stronger together in {grade_label}, Bagas — looking out for each other all the way!]
    ~ trust_bagas += 2
    ~ score_social += 2
    ~ score_habits += 1
    #char_right:ethan:happy #speaker:ethan #stat:social:+1
    Count on it! Sticking with the 7 Habits and good company from here on out!
    -> bagas_3_end

=== bagas_3_end ===
~ bagas_part = 99
#complete_arc:bagas:3
-> post_episode_router

// ============================================================================
// DAILY MPLS RAMAH SPINE EVENTS (DAYS 1..4)
// ============================================================================
=== spine_day_1 ===
#bg:hallway_crowded:blur #char_left:none #char_right:rahul:amused #speaker:none #bgm:tension_soft #register:casual
Near dismissal on Day 1, after touring {school_name}, Kak Dito intercepts newcomers demanding sudden cash fees for "mandatory orientation props".

#speaker:rahul #choice_side:left
Fork over Rp25,000 each right now for ribbon hats and extra name-tags — no questions asked!
* [Refuse calmly and verify with Pak Arif (Permendikdasmen 12/2026 strictly bans MPLS fees)]
    ~ flag_refused_fee = true
    ~ score_safety += 2
    ~ score_growth += 1
    #char_left:jamie:neutral #char_right:rahul:worried #speaker:jamie #stat:safety:+1
    Pak Arif steps in immediately: "Thank you for verifying! Under Permendikdasmen No. 12/2026, Friendly MPLS is completely free of fees and financial burden. Kak Dito, come with me to Student Affairs!"
    #return_hub
    -> END
* [Suggest classmates pause and check the official parent-approved MPLS schedule first]
    ~ flag_refused_fee = true
    ~ score_safety += 2
    ~ score_social += 1
    #char_right:anais:happy #speaker:anais #stat:safety:+1
    Kak Laras cheers: "Brilliant! Schools must share the official schedule and rules with parents upfront — there are zero secret fees!"
    #return_hub
    -> END
* [Pay quickly just to avoid confrontation and go home]
    ~ score_safety -= 1
    #char_right:jamie:thoughtful #speaker:jamie
    Pak Arif spots what happened, returns your money immediately, and reminds everyone: "Always check with teachers first — Friendly MPLS strictly forbids fees."
    #return_hub
    -> END

=== spine_day_2 ===
#bg:sports_field:blur #char_left:none #char_right:natalie:happy #speaker:natalie #bgm:outdoor_breeze #register:consultative
Good morning on Day 2 of Friendly MPLS! After Pagi Ceria stretches, let's live out the **7 Habits of Great Indonesian Children (7 KAIH)**: Wake Early, Worship/Reflect, Exercise, Eat Healthy, Love Learning, Engage in Community, and Sleep Early!

#speaker:natalie #choice_side:left
In this {reg_label} setting, we're sharing {reg_food} alongside {day2_activity}. Which habit will you champion starting today?
* {school_region == "3t" or school_region == "desa"} [Celebrate nutritious local home-grown food and stay active & punctual without pricey snacks!]
    ~ flag_7kaih_commit = true
    ~ score_habits += 3
    ~ score_social += 1
    #char_right:natalie:happy #speaker:natalie #stat:habits:+1
    Wonderful! Fresh local food from your {reg_label} community is healthier, sustainable, and builds genuine gratitude!
    #return_hub
    -> END
* [Commit to Sleeping Early and Waking Early so every morning feels focused and joyful!]
    ~ flag_7kaih_commit = true
    ~ score_habits += 2
    ~ score_growth += 1
    #char_right:natalie:happy #speaker:natalie #stat:habits:+1
    Smart choice! Quality sleep powers teen focus, mood, and memory!
    #return_hub
    -> END
* [Stay consistent with Healthy Eating and regular Exercise with squadmates!]
    ~ flag_7kaih_commit = true
    ~ score_habits += 2
    ~ score_social += 1
    #char_right:natalie:happy #speaker:natalie #stat:habits:+1
    Awesome! Healthy energy makes Loving Learning even easier!
    #return_hub
    -> END

=== spine_day_3 ===
#bg:classroom_students:blur #char_left:julia:thoughtful #char_right:jamie:happy #speaker:julia #bgm:calm_indoor #register:formal
Welcome to Day 3's core workshop! As **TPPK** Coordinator (Permendikbudristek No. 46/2023), I want everyone to recognise the **6 violence types** we prevent together: physical, psychological, bullying/cyberbullying, sexual, discrimination/intolerance, and violent policies.

#speaker:jamie #register:consultative #choice_side:left
Alongside safety, a vital 5S skill for {grade_label} students is shifting **speech registers (Martin Joos's 5 Registers)** for each audience. How will you practice communication at school?
* [Match the register: Formal with the Principal & TPPK reports, Consultative in squad discussions, and respectful Casual with classmates!]
    ~ flag_register_wise = true
    ~ score_social += 3
    ~ score_growth += 1
    #char_right:jamie:happy #speaker:jamie #stat:social:+1
    Spot on! Mastering Martin Joos's five registers — Frozen, Formal, Consultative, Casual, and empathetic Intimate — is the hallmark of an articulate, respectful student!
    #return_hub
    -> END
* [Use casual slang with everyone, including the Principal, so things stay chill.]
    ~ score_social -= 1
    #char_right:jamie:thoughtful #speaker:jamie
    Careful there — casual warmth works great with friends, yet addressing teachers or filing official TPPK reports deserves poised Formal language.
    #return_hub
    -> END
* [Speak like a stiff legal textbook even when chatting at lunch with new friends.]
    ~ score_growth += 1
    #char_right:jamie:thoughtful #speaker:jamie
    Politeness is wonderful, though relaxed, friendly Casual speech helps friendships blossom naturally at break!
    #return_hub
    -> END

=== spine_day_4 ===
#bg:school_exterior:blur #char_left:anais:worried #char_right:rahul:annoyed #speaker:none #bgm:tension_soft #register:casual
Late Day 4 before the showcase, a secret message pressures newcomers to attend an unofficial "evening initiation" off-campus to prove loyalty.

#speaker:rahul #choice_side:left
Skip tonight's off-campus meet-up and don't expect to be treated as part of the batch! Let's go!
* [Refuse firmly and report in Formal register to Pak Darmawan and Pak Arif about the unsupervised off-campus activity!]
    ~ flag_rejected_hazing = true
    ~ score_safety += 3
    ~ score_social += 1
    #bg:staffroom:blur #char_left:anais:happy #char_right:mark:happy #speaker:mark #register:formal #stat:safety:+1
    Pak Darmawan praises your courage: "Thank you for reporting formally! Under Permendikdasmen 12/2026, all MPLS activities must stay within school hours under teacher supervision — we are halting this immediately and keeping you safe!"
    #return_hub
    -> END
* [Encourage {gugus_name} friends to head straight home safely to keep families calm and protect Sleep Early (7 KAIH)]
    ~ flag_rejected_hazing = true
    ~ score_safety += 2
    ~ score_habits += 2
    #char_left:anais:happy #char_right:none #speaker:anais #stat:habits:+1
    Kak Laras walks you to the gate: "That's real solidarity! True unity shines onstage tomorrow, never through after-hours pressure!"
    #return_hub
    -> END
* [Go along briefly because saying no to a senior feels awkward]
    ~ flag_joined_bad_habit = true
    ~ score_safety -= 2
    ~ score_habits -= 1
    #speaker:none
    Pak Arif and Student Affairs quickly disperse the unofficial gathering. You head home late wishing you had trusted your judgement and stayed safe.
    #return_hub
    -> END

// ============================================================================
// DAY 5 FINALE: TALENT SHOWCASE & FRIENDLY MPLS GRADUATION
// ============================================================================
=== mpls_finale ===
#bg:debate_hall:blur #char_left:jamie:happy #char_right:mark:happy #speaker:mark #bgm:school_morning #register:formal #choice_side:left
Congratulations! You've completed all 5 days of Friendly MPLS at {school_name} ({reg_full_label}), crowned by {day5_showcase} with {gugus_name}! How does starting {grade_label} feel?
* {speech_style == "formal"} [Thank you sincerely, Pak Principal and teachers. Five days of Friendly MPLS made me feel safe, valued, and ready to grow at {school_name}.]
    #speaker:mark
    Poised and inspiring! Let Pak Arif share your Friendly MPLS character reflection.
    -> finale_eval
* {speech_style == "casual"} [So much fun, Pak! Friendly MPLS genuinely made school feel welcoming, safe, and full of awesome new friends!]
    #speaker:mark
    Thrilled to hear it — that is education that truly honours every child! Over to Pak Arif for your reflection!
    -> finale_eval
* [I discovered my passion in {track_name} and feel ready to live the 7 Habits every day!]
    #speaker:mark
    Brilliant! Let's review your 4 Friendly MPLS character pillars!
    -> finale_eval

=== finale_eval ===
#speaker:jamie #register:formal
Guided by **Permendikdasmen No. 12/2026**, **Permendikbudristek No. 46/2023 (PPKSP)**, **Child Protection Law No. 35/2014**, and the **7 Habits & 8 Graduate Profile Dimensions**, here is your 5-day reflection at {school_name}:

#speaker:jamie #register:consultative
{
- flag_joined_bad_habit:
    On **Safe School & Anti-Violence**: your heart is kind — keep reminding yourself to say a firm no to off-campus seniority pressure and hurtful online posts.
- score_safety >= 6:
    On **Safe School & Anti-Violence**: your courage rejecting hazing, fees, and cyber-threats through TPPK sets a shining example for {grade_label}!
- else:
    On **Safe School & Anti-Violence**: you understand your right to a safe school — always feel empowered to reach out to BK/TPPK whenever needed!
}

#speaker:jamie
{score_habits >= 5:
    On **7 Habits of Great Indonesian Youth**: your enthusiasm for Pagi Ceria, nutritious {reg_label} meals, exercise, and Sleeping Early truly shines!
- else:
    On **7 Habits of Great Indonesian Youth**: keep nurturing steady sleep, morning movement, and healthy meals to power your school days!
}

#speaker:jamie
{
- score_social >= 6 and flag_register_wise:
    On **5S Culture, Empathy & Communication**: your warm inclusion and poised switching across Martin Joos's 5 registers (Formal with teachers, Consultative in squads, warm Casual & Intimate with friends) are remarkably mature!
- score_social >= 6:
    On **5S Culture, Empathy & Communication**: your 5S warmth turned {gugus_name} into a welcoming second family!
- else:
    On **5S Culture, Empathy & Communication**: you've built a great start — keep greeting peers with 5S warmth and collaboration!
}

#speaker:jamie
{score_growth >= 5:
    And on **Self-Growth, Critical Thinking & Digital Ethics**: your spark in {track_name} ({growth_focus}) plus vigilance against cyberbullying and online gambling stand out strongly!
- else:
    And on **Self-Growth, Critical Thinking & Digital Ethics**: keep exploring {club_showcase} and always think before sharing online!
}

#bg:school_exterior:blur #char_clear #speaker:none #register:casual
As the Day 5 closing bell rings joyfully at {school_name}'s gate, a close new friend from {gugus_name} jogs over...

{
- trust_rafi >= 3 or rafi_part == 99:
    #char_right:connor:happy #speaker:connor
    Thanks for having my back this week! Because of you, {school_name} truly feels like a safe second home!
    #speaker:connor #choice_side:left
    Ready for Monday's first classes together?
    * [You bet, Rafi! Here's to an awesome new chapter!]
        #speaker:connor
        See you Monday!
        -> finale_end_trigger
- trust_nadia >= 3 or nadia_part == 99:
    #char_right:abby:happy #speaker:abby
    Thanks for saying hi when I sat alone on Day 1! I'm not scared of {grade_label} anymore!
    #speaker:abby #choice_side:left
    See you at our first {club_showcase} meet-up!
    * [Definitely, Nadia! Can't wait to create together!]
        #speaker:abby
        Yay — see you Monday!
        -> finale_end_trigger
- trust_zahra >= 3 or zahra_part == 99:
    #char_right:zoe:happy #speaker:zoe
    Our {day5_showcase} showcase rocked! Loved teaming up with you in {gugus_name}!
    #speaker:zoe #choice_side:left
    Ready to rock {club_showcase} together?
    * [Totally ready, Zahra! Let's build awesome things!]
        #speaker:zoe
        See you Monday!
        -> finale_end_trigger
- trust_bagas >= 3 or bagas_part == 99:
    #char_right:ethan:happy #speaker:ethan
    Thanks for being a genuine friend who never judged and kept me on a good path!
    #speaker:ethan #choice_side:left
    Let's sit together Monday and crush our goals!
    * [Deal, Bagas! Looking out for each other all the way!]
        #speaker:ethan
        Deal — see you Monday!
        -> finale_end_trigger
- else:
    #char_right:anais:happy #speaker:anais
    Congrats on graduating Friendly MPLS at {school_name}! Loved your positive energy all week!
    #speaker:anais #choice_side:left
    Ready to make unforgettable memories in {grade_label}?
    * [Ready, Kak Laras! Thanks for such a warm, memorable MPLS!]
        #speaker:anais
        Welcome officially to the {school_name} family!
        -> finale_end_trigger
}

=== finale_end_trigger ===
#end_term
-> END
