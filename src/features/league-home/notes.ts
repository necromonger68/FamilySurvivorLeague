/**
 * The commissioner's notes to the league, keyed by the week whose page shows
 * them. This is the file the commissioner edits each week; LeagueMessage
 * renders whichever note matches the week being viewed, and a week with no
 * note simply shows none rather than an old one shouting about a week gone by.
 *
 * Every fact in a note is checked against the real schedule and the real
 * results before it is published: a made-up stat in a note to the whole family
 * would be found out by Sunday lunch. The callout's deadline is asserted
 * against the schedule by notes.test.ts.
 *
 * Other people's picks for a week stay hidden until that week locks, so a note
 * published before the lock never names anyone's pick for that week.
 */
export interface LeagueNote {
  heading: string
  /** Paragraphs, in order. */
  lines: string[]
  /**
   * The instruction that costs a life if missed — where to send a pick, when it
   * locks, what missing costs — set apart from the banter so nobody skims past it.
   */
  callout?: string
  /**
   * Post this note before the previous week is officially over: as soon as
   * every pick in that week has a result, even if games nobody picked (say,
   * Monday night) are still to be played. See noteWeekFor.
   *
   * Only for a note written before its own week locks (a recap and preview),
   * so it must not name anyone's pick for its own week.
   */
  postEarly?: boolean
}

/**
 * Week 7, after the lock. It names every pick, so it replaced the welcome note
 * (and its "text me before 7:10" callout) only once the week had locked.
 */
const WEEK_7_PICKS: LeagueNote = {
  heading: 'Word from the commissioner',
  lines: [
    'The picks are in, and the crow that lives at the top of this page has started taking notes. He doesn’t say much. He doesn’t need to. He just looked at the Steelers line and tilted his head.',
    'Let’s start with the Harkovs. Michele, Steve, Jordan and Eli: four Harkovs, one team, one 8:30 Sunday morning kickoff in New Orleans. A third of this league is riding on a breakfast game. Aaron looked at the family plan, said “no thank you,” and took the Jets. Aaron, either you know something or the group chat is about to get very quiet.',
    'Now, Eden. Eden is a Bears fan. Everybody knows Eden is a Bears fan. And yet, with a life on the line, Eden picked the 49ers, the home team of Aunt Michele, Uncle Steve, and cousins Jordan, Aaron and Eli. A lovely gesture, except not one of those five picked the 49ers themselves. Eden is backing the Harkovs’ team harder than the Harkovs are. Somebody in that house owes Eden dinner.',
    'Then there’s Orit, who married my brother Eyal. Eyal bleeds navy and orange. Orit picked the Patriots. To beat the Bears. Tonight. In Chicago. In the first game of the week, so the whole house finds out before dessert. And Eyal, the die-hard? He took the Panthers. So nobody in that marriage trusted Chicago this week, but only one of them will be openly cheering against it from the couch. The crow respects it. He has also asked whether Orit has somewhere else to sleep tonight.',
    'Everyone else: Karin on the Vikings, Robin on the Browns, Tzvi on the Broncos, and your commissioner on the Texans. Twelve players, nine teams, and not a single one of you picked the Bears, including both Bears fans. Chicago, I’m sorry. Even your own people are on the run.',
    'Remember, you have two lives. Lose one this week and you’re still in it, just with a worse seat and a crow watching you a little more closely.',
  ],
  callout:
    'Your week 7 pick locked at 7:10 PM Thursday, so it’s out of your hands now. Next week works the same way: text me your pick before the lock, and a missed pick still costs a life.',
}

/**
 * Week 8, after the lock. It names every pick, so it replaced the week 7
 * recap only once the week had locked. Records and kickoffs checked against
 * the ESPN scoreboard.
 */
const WEEK_8_PICKS: LeagueNote = {
  heading: 'Word from the commissioner',
  lines: [
    'The picks are in, and the crow is bored. He was promised chaos. Instead, seven of the twelve of you picked the same team, which is the first thing this family has agreed on since the group chat was created.',
    'Cincinnati hosts Tennessee on Sunday at noon, and seven of you are on it: me, Steve, Michele, Jordan, Robin, Tzvi and Orit. That’s not a survivor pick, that’s a carpool. The Bengals are 4–2. The Titans are 1–6. On paper it’s the safest game of the week, which is exactly what Houston looked like last week, and we all know how that went. Orit and I are both on our last life, so if Cincinnati trips, two of us are out and five more are down to their last one. If you see me in a Bengals jersey on Sunday, no you didn’t.',
    'Over in the HP Israel household, the couple split for the second week running, which at this point is less a strategy and more a tradition. Orit joined the carpool. Eyal, still refusing to pick his own Bears, took Jacksonville (4–2) at home against Indianapolis (2–5), the same Colts that Karin’s Vikings beat last week. And Karin looked at the Patriots, the team that cost her mother a life seven days ago, and said “I can fix them.” New England is 4–3 and plays at Miami (1–5) on Sunday afternoon. If it works, Karin wins the next family dinner. Robin and Tzvi joined the Bengals carpool, presumably in the same car.',
    'The Harkovs, last week a united front of four Steelers, have splintered. Steve, Michele and Jordan joined the carpool. Eli went his own way with Green Bay (4–3), at home against Carolina (3–3) tonight, the same Carolina that turned it over four times last week and cost Uncle Eyal a life. So Eli finds out first, and the rest of us get to watch. Aaron, true to form, went solo again and took Buffalo (5–1) at home against Baltimore. Aaron, last week your solo run cost you a life, and you’re on your last one. Most people would take the hint. The crow respects that you didn’t.',
    'Eden, a Bears fan who backed the 49ers last week, has now picked the Cowboys. Dallas (3–4) hosts Arizona (2–5) on Sunday. That’s two weeks in a row of picking a team nobody in Chicago is allowed to like. The crow has questions.',
    'Which brings us to the Bears. They’re 5–2, they play at Seattle on Monday night, and for the second week in a row not one of you picked them. That includes every Bears fan in this family, which is most of it. Chicago, I’m sorry again.',
    'Five of you are on your last life: me, Orit, Eyal, Eden and Aaron. The other seven still have two. The crow has sharpened his pencil. Enjoy Sunday.',
  ],
  callout:
    'Your week 8 pick locked at 7:10 PM Thursday, so it’s out of your hands now. Next week works the same way: text me your pick before the lock, and a missed pick still costs a life.',
}

/**
 * Week 9, after the lock. It names every pick, so it replaced the week 8
 * recap only once the week had locked. Records and kickoffs checked against
 * the ESPN scoreboard.
 */
const WEEK_9_PICKS: LeagueNote = {
  heading: 'Word from the commissioner',
  lines: [
    'The picks are in, and this week the crow has company. Five of you picked an animal, four of you picked the 49ers, and two of you picked people. The crow has asked to be moved to a quieter page.',
    'Let’s start with the Harkovs, who have gotten the band back together. In Week 7 it was four Harkovs on the Steelers. This week it’s Steve, Michele, Eli and Jordan, all on San Francisco, at home against the Raiders on Sunday afternoon. For Michele, our half-49ers, half-Bears fan, this is a big day: the 49ers at 3:25, the Bears at 7:20, and for one Sunday her heart is whole. Eden backed the Harkovs’ 49ers back in Week 7 and lost a life for it. Now the Harkovs are finally backing them too. Eden would like it on the record that she was early.',
    'And Aaron? Aaron has now left the family plan three weeks running. This time he took the Rams at Washington, which means his new family plan is with his cousin Karin. Karin, undefeated so far, did not ask for a Harkov. She has one now.',
    'Over in the HP Israel household, the zoo is open. Orit, who picked the Bengals last week because of the family cat, has moved on to her other love, horses, and took the Broncos. Denver plays at Carolina. The Panthers. So on Sunday, Orit’s horse takes on a cat. Zoey has been informed, and her assistant commissioner title is under review. Eyal took the Lions at Miami, so that’s a cat too, and the third straight week the couple went different ways. And Robin took Jacksonville, the team her dad rode to a 42–7 win last week, which makes her the first of us to find out: the Jaguars play at Baltimore tonight.',
    'Robin’s husband Tzvi, meanwhile, took the Cowboys, the same Cowboys who knocked Eden out of the league last Sunday. Dallas plays at Indianapolis. The Colts. Horses. So on Sunday, Orit is riding a horse and her son-in-law is trying to beat one. Thanksgiving is going to be interesting.',
    'Your commissioner took Kansas City, at home against the 2–6 Jets. Yes, those Jets, who cost Aaron a life in Week 7. I’m on my last life, so I went with the most boring pick on the board. Don’t judge me. Judge Eyal.',
    'And the Bears? They’re 6–2, they host Tampa Bay on Sunday night, and for the third week in a row nobody picked them. At this point it’s not an oversight, it’s a family tradition. The crow has started wearing navy and orange out of pity.',
    'Four of you are on your last life: me with a Chief, Orit with a horse, Eyal with a cat, and Aaron with a Ram and his cousin. Everyone else still has two. Robin, good luck tonight. We’ll all be watching, and Eyal will be rooting for whatever helps Eyal.',
  ],
  callout:
    'Your week 9 pick locked at 7:10 PM Thursday, so it’s out of your hands now. Next week works the same way: text me your pick before the lock, and a missed pick still costs a life.',
}

/**
 * Week 10, after the lock. It names every pick, so it replaced the week 9
 * recap only once the week had locked. Records and kickoffs checked against
 * the ESPN scoreboard.
 */
const WEEK_10_PICKS: LeagueNote = {
  heading: 'Word from the commissioner',
  lines: [
    'The picks are in, and for the first time this season, all eleven of you sent yours without a single reminder. Not one nudge. Last week I said the reminders might stop, and apparently that’s all it took. Karin, Steve and Eyal, that’s four weeks in a row. Everyone else: see? You could do it all along. The crow had been practicing his reminder voice all week and never got to use it. He’s filed a second complaint.',
    'Let’s start with the Harkovs, who are back together, mostly. Steve, Jordan and Eli are on the 7–1 Bills, at the 2–7 Jets on Sunday at noon. Michele is on the Bills too, though she took the scenic route. She asked for the Bengals first, found out she’d already used them in Week 8, and then, completely on her own, landed on the exact same team as her husband, her son and her daughter. Pure coincidence. Just like Weeks 7, 8 and 9, when she also happened to pick exactly what Steve picked. Your commissioner is not saying there’s a secret Harkov group chat. Your commissioner is just asking questions. And yes, those are the same Jets who cost Aaron a life in Week 7, so the Harkovs are finally avenging him. Aaron won’t be there to see it.',
    'Because Aaron has left the family plan for the fourth week running. If there is a group chat, he has clearly muted it. He’s alone on the Bengals, at home against Pittsburgh on Sunday night. Those are the Steelers his whole family rode in Week 7. His mom tried to follow him to Cincinnati and got turned away at the door. Aaron is on his last life and in the last game of the weekend, so he gets to watch everyone else finish before he even kicks off. Aaron, we’ll be up. Probably.',
    'Over in the HP Israel household, the Jaguars have become a family heirloom. Eyal rode them in Week 8 and Robin rode them in Week 9. This week Orit and Karin both took them, at 1–7 Tennessee on Sunday at noon. For Orit, it’s the natural next step: a cat in Week 8, a horse in Week 9, and now a jaguar, which is a cat that got a promotion. Zoey has been told she has competition. Your commissioner is on the Jaguars too, which makes three of us. Orit and I are both on our last life, and the Titans are 1–7. Nothing could possibly go wrong.',
    'Meanwhile Eyal and Robin took the Rams, the team Karin rode last week. So the household split right down the middle: the mother-daughter wing on the cat, father and daughter on the Rams. The Rams play at Arizona, the same Cardinals who knocked Eden, my own daughter, out of this league in Week 8. Eyal, if you win this one, you can tell Eden it was for her. She won’t believe you either.',
    'And tonight, Tzvi goes first. Last week it was his wife Robin on Thursday night. This week it’s Tzvi, with the 5–2–1 Giants at home against 2–5–1 Washington. Yes, both teams have a tie this season, and in this league a tie counts as a loss, so Tzvi needs an actual win. A game where nobody wins is exactly what Eyal roots for every week. Tzvi, good luck. The rest of us get to enjoy a Thursday night game with nothing on the line.',
    'The Bears are on bye, which means for the fourth week in a row, nobody picked the Bears. This time it isn’t even our fault. The crow is wearing navy and orange anyway.',
    'The final board: four on the Bills, three on the Jaguars, two on the Rams, one Giant and one Bengal. Nobody took the 49ers at Dallas, because every Harkov has already used them. Nobody took the 8:30 AM game in Munich either, which is the most sensible thing this family has ever done. Seven of us play at noon on Sunday, so by lunchtime most of the league will know where it stands. Four of us are on our last life: Orit and me on the Jaguars, Eyal on the Rams, and Aaron on the Bengals.',
  ],
  callout:
    'Your week 10 pick locked at 7:10 PM Thursday, so it’s out of your hands now. Next week works the same way: text me your pick before the lock, and a missed pick still costs a life.',
}

/**
 * Week 11, after the lock. It names every pick, so it replaced the week 10
 * recap only once the week had locked. Records and kickoffs checked against
 * the ESPN scoreboard; the week 12 lock (Wednesday 6:55 PM) checked against
 * evaluateSeason.
 */
const WEEK_11_PICKS: LeagueNote = {
  heading: 'Word from the commissioner',
  lines: [
    'The picks are in, and the Bears finally have a believer. After four weeks of this family treating Chicago like a stove you’re not supposed to touch, somebody touched it. The crow has put on his navy and orange and is pretending he always had them on.',
    'It was Eyal, of course, and he did it on his birthday. Our die-hard Bears fan turned a year older on Thursday and gave himself the 7–2 Bears, at home against the 3–6 Saints at noon on Sunday, with his last life on the line. Last week I asked whether “don’t pick the Bears” was a strategy or a superstition, and the birthday boy has volunteered to find out. Happy birthday, Eyal. For once, the whole family will be rooting for you. Consider it your present. You would never return the favor.',
    'Meanwhile, Steve has gone into witness protection. He held off on sending his pick this week on purpose, to make sure nobody could copy him. Steve, the only person who has ever copied you is your wife. And this week, for the first time all season, she didn’t: Steve took the 7–2 Chiefs at home against the 3–7 Cardinals, and Michele took the Broncos with Jordan. Eli tried the Bills, found out he’d used them last week, and settled on the Panthers. That’s three different teams in one household. Either Steve’s plan worked, or the Harkov group chat is down. The investigation continues.',
    'And Aaron? After four straight weeks of leaving the family plan, Aaron finally rejoined it. He took the Broncos, same as his mom and his sister, in the one week the family plan fell apart. Aaron, your timing remains perfect.',
    'That makes the Broncos the most crowded team on the board: Michele, Jordan, Aaron and your commissioner, all at home against the 4–6 Raiders at 3:25 on Sunday. Orit started the horse craze in Week 9, and now four of us are riding it. Orit, meanwhile, has moved on.',
    'Orit took the Chiefs, and when I asked why, she sent me exactly one thing: 🏹. That’s it. That was the whole explanation. Your commissioner had no idea. So Orit spelled it out: she’s a Sagittarius. The archer. And the Chiefs have an arrowhead on their helmets. In Orit’s system this was obvious, and the rest of us just didn’t do our homework. That’s a cat, a horse, a cat with a promotion, and now her own star sign. Zoey would like to know what sign she is. Meanwhile, Steve held his pick back so nobody could copy him and still ended up with company. Steve, it wasn’t personal. It was astrological.',
    'Karin and Robin both took the 8–1 Bills, at home against the 1–8 Dolphins at noon. Four Harkovs rode the Bills last week, so the sisters have basically moved into a house the Harkovs just left. They’re also the only two in the HP Israel family with two lives left, and they picked the safest-looking game on the board. Karin and Robin, I asked you to stop showing off. You did not.',
    'Tzvi, on his last life after last Thursday’s heartbreak, took the 6–3 Steelers at the 2–7 Eagles. All four Harkovs rode the Steelers back in Week 7, so Tzvi is now the most Harkov member of the Herman household. And Eli’s Panthers host the 4–6 Ravens. Panthers. Big cats. Zoey approves.',
    'The final board: four on the Broncos, two on the Bills, two on the Chiefs, and one each on the Bears, the Steelers and the Panthers. Nobody took Thursday night’s game, so for the first time this season nobody goes first, and we all get to sweat together on Sunday. Seven of us play at noon. Five of us are on our last life: Aaron and me on the Broncos, Orit on the Chiefs, Eyal on the Bears and Tzvi on the Steelers.',
    'A word on reminders. Last week, all eleven of you sent your picks without a nudge. This week, the streak lasted exactly one week. Karin and Robin sent theirs in on their own, which, again, is showing off. Steve was holding his back on purpose, so he gets a pass. Eyal gets a birthday pass: he was busy reading his birthday wishes, and we all know he’d have remembered anyway. Everyone else needed a nudge. So here’s the important part: next week is Thanksgiving, and the NFL starts the week early. Week 12 opens Wednesday night with Green Bay at the Rams, so the lock is Wednesday at 6:55 PM, not Thursday. Between the travel and the turkey, I can’t promise anyone a nudge. Get your pick in before the turkey. Or at least before the pie.',
  ],
  callout:
    'Your week 11 pick locked at 7:10 PM Thursday, so it’s out of your hands now. Next week is different: the week 12 lock is 6:55 PM Wednesday, the night before Thanksgiving. Text me your pick before then, and a missed pick still costs a life.',
}

/**
 * Week 12, after the lock. It names every pick, so it replaced the week 11
 * recap only once the week had locked (Wednesday 6:55 PM, the night before
 * Thanksgiving). Records and kickoffs checked against the ESPN scoreboard.
 */
const WEEK_12_PICKS: LeagueNote = {
  heading: 'Word from the commissioner',
  lines: [
    'The picks are in, all ten of them, and it’s birthday week again. Eyal on the 19th, Michele on the 22nd, and today, the 25th, it’s Jordan’s turn. Three birthdays in seven days. The crow has stopped bringing cards and started bringing a calendar.',
    'Happy birthday, Jordan! The birthday girl asked for the Broncos first, which would have been lovely if she hadn’t already ridden them last week. So she took the 3–8 Jets at the 1–9 Dolphins instead. Aaron rode the Jets back in Week 7, so this week Jordan is following her brother. Somebody had to.',
    'Her mom gave her the best present in the league. Michele took the Jaguars, and she used Orit’s system to pick them. Jacksonville Jaguars. JJ. That’s what Michele calls Jordan. Michele put a pick on her daughter the day before her daughter’s birthday. That’s love. Orit, your system has its first convert.',
    'Steve took the Jaguars too. Last week he hid his pick so Michele couldn’t copy him, and she went her own way. This week Michele picked first, and Steve ended up on her team anyway. So who’s been copying whom all along? The Harkov group chat is back online.',
    'And Orit? Orit went rogue. No logos. No colors. No favorite animals. She took the 6–3–1 Giants at the 3–8 Colts, and she says she went with her head, not her heart. This is the woman who picked the Broncos because she loves horses, and this week she’s picking against the Colts. She’s hoping it doesn’t come back to haunt her. Orit, horses never forget. Also, the Giants are the team that cost your son-in-law a life in Week 10. Tzvi would like a word.',
    'Your commissioner took the Cowboys, at home against the 3–7 Eagles on Thanksgiving at 3:30. Yes, the same Cowboys who knocked Eden out in Week 8. Eden, this is either forgiveness or revenge. I haven’t decided. Robin took the Cowboys too, Tzvi’s Week 9 pick from back when he was still in the league. Robin is carrying on her husband’s legacy, one Cowboy at a time. Robin and I are the only two playing on Thanksgiving, so we go first. If we lose, the whole family finds out somewhere between the turkey and the pie, exactly like I warned you.',
    'Karin and Aaron both took the 4–6 Texans, at home against the 4–7 Ravens. That was my Week 7 pick, so I know what you’re in for. Karin is going for six for six, which at this point is just showing off. Aaron is on his last life, riding a 4–6 team. Aaron, your timing remains… interesting.',
    'Eyal took the 7–3 Bengals, at home against the 3–7 Saints. Back in Week 8, Eyal rooted against the Bengals because his wife and his baby sister were on them. This week he needs them. Bengals, it’s okay to hold a grudge. Just not this week.',
    'And Eli has Friday all to himself: the Broncos at Pittsburgh at 2:00, the day after Thanksgiving. That’s the Steelers, the Harkovs’ Week 7 team. Eli is the only one on Denver and the only one playing Friday, so he gets the TV and the leftovers.',
    'The final board: two on the Jaguars, two on the Cowboys and two on the Texans, plus one each on the Bengals, the Broncos, the Jets and the Giants. That’s seven teams for ten players. Nobody took Wednesday night, Bears–Lions or Chiefs–Bills. Robin and I go first on Thanksgiving afternoon, Eli goes on Friday, and everyone else sweats together at noon on Sunday. Four of us are on our last life: me on the Cowboys, Orit on the Giants, Eyal on the Bengals and Aaron on the Texans.',
    'Happy Thanksgiving, everyone, and happy birthday, Jordan. Eat well, and root for each other, at least until the turkey’s gone.',
  ],
  callout:
    'Your week 12 pick locked at 6:55 PM Wednesday, so it’s out of your hands now. Enjoy Thanksgiving. I’ll post the week 13 lock time with the recap, so text me your pick before then. A missed pick still costs a life.',
}

/**
 * Week 13, after the lock. It names every pick, so it replaced the week 12
 * recap only once the picks were in (the commissioner entered them late, after
 * the Thursday lock, and ruled that they count). Records and kickoffs checked
 * against the ESPN scoreboard.
 */
const WEEK_13_PICKS: LeagueNote = {
  heading: 'Word from the commissioner',
  lines: [
    'The picks are in, all nine of them, and before anyone asks: yes, they went in late. That’s on your commissioner. I was in Las Vegas this week for a conference, and somewhere between the keynote and the buffet, getting your picks into the system slipped past Thursday’s lock. So, by the power vested in me by absolutely nobody, I have ruled that they count. The crow has filed a formal objection. It has been overruled. What happens in Vegas stays in Vegas, except this, apparently, which is now in writing.',
    'In my defense, I’m already out of the league, so I had nothing riding on it. In Vegas, that makes me the only person in the building who didn’t lose this week.',
    'Now, the picks. Four of you are on the Broncos, at home against the 1–10 Dolphins on Sunday at 3:05: Karin, Steve, Robin and Eyal. Yes, the same Broncos who scored five points last Friday and cost Eli a life. Eli has opinions. Denver is the biggest favorite on the board, and four of you were happy to forget last week.',
    'Last week I asked who else was in the Harkov group chat. This week Michele went off on her own, and Steve still had company. It was Karin. Karin, that’s not a denial.',
    'Michele, meanwhile, has adopted Orit’s methods for good. Her family lives in the Bay Area, so she took Tampa Bay, at home against the 1–10 Chargers at noon. Last week it was JJ, this week it’s the Bay. Orit, you’ve created a monster.',
    'And speaking of Orit: she took the Packers at the 3–8 Saints. Why? G. As in Galia. Orit’s real first name. That’s a cat, a horse, a jaguar, a star sign, her head, and now her own initial. Orit, at this rate you’ll be picking by blood type by the playoffs.',
    'Robin is on the Broncos too, and Robin, I see what you did. Last week I told you to only watch games with a team your dad is rooting for. Your dad took the Broncos. You took the Broncos. You’re cleared to watch. If Denver loses, we’ll know it was Eyal all along.',
    'Last week I told you that only Eyal had ever picked the 9–2 Bears and the rest of you were just being stubborn. Two of you listened: Aaron and Jordan are both on the Bears, at home against the 8–3 Jaguars at noon. Eyal, our die-hard Bears fan, is not one of them, since he used them in Week 11. So on Sunday, he gets to root for the Bears at noon and the Broncos at three, and for once, he’s not rooting against anybody.',
    'Eli shook off last Friday and took the 8–3 Lions at the 3–8 Falcons at noon. That’s a big cat again, so Zoey approves, and nobody else in the family is on Detroit, so if it works, Eli gets to say he figured it out alone.',
    'The final board: four on the Broncos, two on the Bears, and one each on the Buccaneers, the Lions and the Packers. Nobody had Thursday night, when Kansas City beat the Rams 17–10. Five of you play at noon on Sunday, and the four Broncos sweat it out at 3:05. Five of you are on your last life: Robin and Eyal on the Broncos, Aaron on the Bears, Eli on the Lions and Orit on the Packers.',
    'One last thing: this week’s late picks were a one-time ruling, brought to you by Las Vegas. Next week I’ll be home, and the lock is the lock.',
  ],
  callout:
    'Your week 13 pick locked at 7:10 PM Thursday, and this week’s late picks were a one-time commissioner’s ruling. Next week, text me your pick before the lock, and a missed pick still costs a life.',
}

/**
 * Week 14, after the lock. It names every pick, so it replaces the week 13
 * recap only once the picks are in. Records, lines and kickoffs checked
 * against the ESPN scoreboard.
 */
const WEEK_14_PICKS: LeagueNote = {
  heading: 'Word from the commissioner',
  lines: [
    'The picks are in, all nine of them, and before the lock. Last week I promised I’d be home. I am in Iowa, for work. But every pick went in on time, and if some of them may or may not have been entered during meetings, that’s between me and my calendar. The crow has withdrawn his objection. My coworkers may be filing their own.',
    'First, happy birthday to Orit, whose birthday was Tuesday. That’s Eyal, Michele, Jordan and now Orit, four family birthdays in three weeks. The crow would like to know if anyone in this family was born in the spring.',
    'Now, the big story. Four of you are on the 10–2 Bears at the 1–11 Dolphins on Sunday at noon: Michele, Karin, Orit and Robin. Chicago is a 15.5-point favorite, the biggest on the board. Last week I told you three people had picked the Bears all season and all three won. The rest of you heard me.',
    'Orit, for the record, started the week on the Lions, thought about the Panthers, and landed on the Bears. That’s three teams in four days. She has tried colors, animals, a star sign, her head and her own initial. This week’s system appears to be all of them at once.',
    'And that means something historic: Eyal’s wife, both of his daughters and his sister are all on the Bears. For the first time this season, Eyal gets to root for the same team as his family. Enjoy it, everyone. It won’t last past noon.',
    'Because Eyal himself isn’t on the Bears. He used them in Week 11, so he took the 7–5 Browns at home against the 3–9 Falcons. Cleveland was Robin’s very first pick, back in Week 7. So Eyal will be rooting for his own team and for his daughter’s old one, which is the nicest thing I’ve ever written about him.',
    'Steve took the 9–3 Lions at home against the 2–10 Titans, so Eyal will be rooting for Tennessee. Steve, you’re his brother-in-law. You knew this when you married into the family.',
    'Eli, meanwhile, took the 9–3 Vikings at New England tonight. Eli has now picked the Packers, the Lions and the Vikings this season: all three of the Bears’ division rivals. Eli, your uncle has noticed. Your uncle is taking it personally. You’re first up, on your last life, at 7:15 tonight, and Eyal will be watching.',
    'Aaron took the 6–6 Panthers at home against the 3–9 Saints. Carolina was Eyal’s first pick of the season, so even Aaron is borrowing from the HP Israel playbook. And Jordan took the Jaguars, at home against the Steelers on Monday night. Back in Week 12, Michele picked Jacksonville because they’re “JJ.” This week, the real JJ picked them herself. Jacksonville is a 6.5-point favorite, and Jordan gets to sweat it out last, on Monday night.',
    'The final board: four on the Bears, and one each on the Vikings, the Browns, the Lions, the Panthers and the Jaguars. Eli plays tonight, seven of you play at noon on Sunday, and Jordan closes it out Monday. Five of you are on your last life: Orit and Robin on the Bears, Eyal on the Browns, Aaron on the Panthers and Eli on the Vikings.',
  ],
  callout:
    'Your week 14 pick locked at 7:10 PM Thursday. For next week, text me your pick before the lock. Reminders are not guaranteed, and a missed pick costs a life.',
}

/**
 * Week 15, after the lock. It names every pick, so it replaces the week 14
 * recap only once the picks are in. Records, lines and kickoffs checked
 * against the ESPN scoreboard.
 */
const WEEK_15_PICKS: LeagueNote = {
  heading: 'Word from the commissioner',
  lines: [
    'Last week I wrote that for one afternoon, Eyal and his whole household rooted for the same team. I said it wouldn’t last. I was wrong. It lasted, and it got worse. This week Eyal and his family are all rooting for the same team again. That team is the Green Bay Packers.',
    'Five of you took the 7–6 Packers at home against the 1–12 Dolphins on Sunday at noon: Michele, Robin, Jordan, Karin and Eyal. Green Bay is a 13.5-point favorite, the biggest on the board. It is also the Chicago Bears’ oldest rival, and this family is supposed to be a Bears family.',
    'Here is how Eyal, our die-hard Bears fan, sent in his pick, word for word: “I can’t believe I’m doing this but I’m picking… One minute I need to puke… Green Bay. Here it comes again,” followed by a nauseous emoji. Eyal, last Sunday night you rooted against the Packers. In Week 13 you rooted against Orit’s Packers. This week, you need them. The crow would like you to know that he has saved that text.',
    'Michele took it a little better: “It pains me to say this, but I’m picking Green Bay this week.” Meesh is back to the Bay system, since her family lives in the Bay Area. She really wanted the Chiefs, but Mahomes hurt his hamstring, and Michele has a network of friends and coworkers who keep her up to date on every injury report in the league. Michele has been half Bears fan, half 49ers fan for as long as anyone can remember. This week, for one Sunday only, she is also a little bit Packers. We will never speak of it again.',
    'Then there’s Robin: “I’m going Packers this week!” Exclamation point. No pain. No nausea. Robin, your dad is in a bad place this week, and you sound like you’re picking a brunch spot. Jordan and Karin took the Packers without saying a word about it, which in this family counts as a statement.',
    'So, to recap: Eyal’s sister, his niece and both of his daughters are on the Packers, and so is Eyal. For the second time in three weeks, Eyal is on the same side as his family. It’s just the wrong side.',
    'Sharky, meanwhile, went his own way: the 8–5 Seahawks at the 4–9 Eagles, Saturday at 4:00. That’s three weeks in a row Sharky and Meesh haven’t matched: Tampa Bay and Denver, then the Bears and the Lions, and now the Packers and Seattle. The Harkov group chat has officially gone quiet. And Sharky’s birthday is Sunday, so happy birthday, Steve. You get your present a day early, if Seattle wins on Saturday.',
    'But Sharky isn’t alone in Seattle. Orit took the Seahawks too. She hasn’t told us her system this week, but we know her history: a cat, a horse, a jaguar, an archer’s arrowhead, her own initial. This week, it’s a bird. The crow has noticed, and he’s choosing to be flattered. Orit is in Israel this week, so Saturday’s 4:00 game kicks off at midnight her time. Orit, you’re on your last life. Stay up.',
    'Eli took the 9–4 Jaguars at the 5–8 Texans on Sunday at noon. Last week, Jordan took Jacksonville and they beat the Steelers by 18, so this week her brother took them too. One catch: Houston is a 3.5-point favorite, so Eli, on his last life, is the only one of you picking an underdog. Zoey approves, though. It’s a big cat.',
    'And Aaron took the 6–6–1 Commanders at home against the 3–10 Falcons on Sunday at noon. Washington is a 5.5-point favorite, and nobody in this league had picked the Commanders all season until now. Last week, Washington beat Houston in overtime. Houston was Aaron’s Week 12 pick. Aaron has decided to forgive them.',
    'The final board: five on the Packers, two on the Seahawks, and one each on the Jaguars and the Commanders. Nobody had Thursday night’s 49ers at the Chargers. Steve and Orit go first on Saturday afternoon, and on Saturday night the 11–2 Bears visit the 11–2 Bills, which nobody picked either, so Eyal can root for Chicago on Saturday and Green Bay on Sunday and feel terrible about only one of them. Five of you are on your last life: Orit on the Seahawks, Robin and Eyal on the Packers, Eli on the Jaguars and Aaron on the Commanders.',
  ],
  callout:
    'Your week 15 pick locked at 7:10 PM Thursday. For next week, text me your pick before the lock. Reminders are not guaranteed, and a missed pick costs a life.',
}

/**
 * Week 16, after the lock. It names every pick, so it replaces the week 15
 * recap only once the picks are in. Records, lines and kickoffs checked
 * against the ESPN scoreboard.
 */
const WEEK_16_PICKS: LeagueNote = {
  heading: 'Word from the commissioner',
  lines: [
    'Before we get to football: Friday is Saba’s birthday. Happy birthday, Saba! That’s six family birthdays since November 19, and yours is the one that explains the rest of us.',
    'Saba, here’s how your family is doing. Three of your kids entered this league. Two are still alive, and the third is writing this note. Six of your grandkids entered, and four are still alive: Karin, Robin, Jordan and Eli. Add Orit and Sharky, who married into this, and that’s all eight survivors.',
    'Now, the picks. Last week I pointed out that Sharky was the only one who could still take either side of Friday’s Packers and Bears game, and that he’d be deciding which side of Eyal’s favorite rivalry he was on. Sharky looked at that offer and took the Vikings.',
    'Then Michele took the Vikings too. Her reason: Minnesota starts with an M, and so does Michele. That’s the whole scouting report. Last week she had a network of insiders and a hamstring update. This week she has the alphabet. It’s also the first time Sharky and Meesh have matched since Week 12, so the Harkov group chat is officially back on. For the record, Maya starts with an M too, and look where that got me.',
    'And then there’s Eyal, who also took the Vikings. Two weeks ago, I called out Eli for picking the Packers, the Lions and the Vikings, all three of the Bears’ division rivals, and said his uncle was taking it personally. Eyal took the Lions in Week 9. He took the Packers last week. And now, the Vikings. Eli, your uncle owes you an apology. The crow has the paperwork.',
    'So that’s three of you on the 10–4 Vikings, at home against the 6–7–1 Commanders on Saturday at 7:00. Minnesota is a 7-point favorite. You may remember Washington as the team that knocked Aaron out last week with 25 seconds left. Now Aaron’s mom, dad and uncle are all counting on Washington to lose again. Aaron, that’s not revenge, exactly, but it’s the thought that counts.',
    'Karin took the 9–5 Bengals at the 4–10 Colts on Saturday at 3:30. Cincinnati is a 7.5-point favorite, the biggest on the board. Eyal, Orit, Robin and Tzvi have all had their turn with the Bengals this season, so Karin completes the set for the HP Israel household. Zoey has waited eight weeks for this and would like everyone to know she never doubted it.',
    'Eli and Jordan both took the 8–6 Patriots at the 5–9 Jets on Sunday at noon, and the Jets are 3-point favorites. That makes Eli the league’s official underdog correspondent, two weeks in a row, on his last life. Two weeks ago, he needed the Patriots to lose, and they did, by one point. Jordan won with the Jets in Week 12, and now she needs them to lose. The Harkov kids do not do loyalty. They do results.',
    'And then there are the 11–3 Lions, at home against the 8–5–1 Giants on Monday night. Detroit is a 6-point favorite, and it has two of you: Orit and Robin, mother and daughter, both on their last life, in the very last game of the week. Robin had the Packers last week and has the Lions this week, so she’s one Vikings pick away from joining her dad and Eli in the club.',
    'Orit, you may recall, started Week 14 on the Lions, then thought about the Panthers, then took the Bears. It took her two weeks, but she got there. The Lions are also her third big cat of the season, after the Bengals and the Jaguars. And in Week 12 she took the Giants with her head, not her heart, and they won for her. On Monday, she needs them to lose. As for Eyal: his wife and his daughter need Detroit, and Detroit came into this week tied with his Bears at 11–3. Eyal, choose your words carefully on Monday night.',
    'Now, a confession. I keep saying I’m not going to remind people, and then I keep reminding people. This week I found a loophole: I told Eyal that while I may not be sending reminders, he may want to send his family one. Hint, hint. So poor Karin, who was the first one in this week, like always, got reminded anyway and texted me her pick all over again. Karin, you did nothing wrong. You never do. Orit and Robin, you were saved. And before anyone gets upset, I’ve done the same for plenty of you, so I’m being fair. But that’s it. No more freebies. The crow has asked for that in writing, and this is it.',
    'The final board: three on the Vikings, two on the Patriots, two on the Lions, and Karin on her own with the Bengals. Four of you are on your last life: Eyal on the Vikings, Eli on the Patriots, and Orit and Robin on the Lions. And nobody has the Packers or the Bears on Friday at noon, so Eyal gets to root for Chicago with nothing on the line but his happiness. Happy holidays, everyone, and happy birthday, Saba.',
  ],
  callout:
    'Your week 16 pick locked at 7:10 PM Thursday. For next week, text me your pick before the lock. There are no more reminders, and a missed pick costs a life.',
}

/**
 * Week 17, after the lock. It names every pick, so it replaces the week 16
 * recap only once the picks are in. Records, lines and kickoffs checked
 * against the ESPN scoreboard.
 */
const WEEK_17_PICKS: LeagueNote = {
  heading: 'Word from the commissioner',
  lines: [
    'I said no reminders. I sent no reminders. And all six of you got your picks in by 8:22 PM Wednesday, more than 22 hours before the deadline. So it turns out you could do this the whole time. The crow would like a word about the last ten weeks.',
    'He also kept the log, as promised. Meesh was first, at 7:03 PM Tuesday, three minutes after the window opened. Jordan was next, at 12:14 AM. Jordan, go to bed. Sharky came in at 7:43 Wednesday morning, before most people have had coffee. Then Orit, Karin and Robin all landed on Wednesday night between 7:33 and 8:22. That’s 49 minutes. Remember that number.',
    'Because Karin and Robin both took the 49ers. San Francisco is 13–2, at home against the 4–11 Eagles, and a 16.5-point favorite, the biggest on the board. It’s also the Harkovs’ home team, and not one Harkov still in this league can use it, because all three did back in Week 9. Last week I called this a family feud. Eyal’s daughters just walked into the Harkovs’ house, sat on the good couch, and took the remote.',
    'Meesh, our half-49ers fan, actually asked for the 49ers first. I had to tell her she’d already used them. So she took the Chiefs, the team that beat her 49ers 20–9 last week. That’s not a pick, that’s a rebound. She wanted Kansas City two weeks ago too, but Mahomes had a bad hamstring. He’s healthy now, and the 10–5 Chiefs are 7.5-point favorites at the 3–12 Chargers. Meesh goes first, Saturday night at 7:00.',
    'Jordan took the 10–5 Vikings at the 6–9 Jets. Let’s walk through that. Last week the Vikings took a life from her mom and a life from her dad. Last week the Jets took a life from her, 34–0. Jordan looked at the team that hurt her parents and the team that hurt her, and put her last life on that exact game. That’s not a pick either. That’s family therapy.',
    'Orit took the 13–2 Bills at the 1–14 Dolphins. So far she’s had a cat, a horse, a jaguar, a bear, a bird and a lion, and now she has a buffalo. At this point it’s not a system, it’s an ark. But here’s something she may not know: this family has picked against Miami 19 times this season and won 18 of them. The one loss was Aaron, in Week 7, and it’s the only game the Dolphins have won all year. Aaron, I’m sorry. I had to look it up, so now everyone has to know.',
    'And then there’s Sharky. Sharky took the Bears. The 12–3 Bears, at home against the 12–3 Lions, Sunday at 3:25, with first place on the line. Eyal, last week I told you to pick a side: your wife and daughters, or the Harkovs. Sharky has picked it for you. If your Bears win, Sharky lives, and he’s coming for your entire household. If your Bears lose, Sharky is out, and your family is one step closer to the title. You have waited all season for this game. Enjoy it.',
    'Robin, you have a problem too. When you watch your team, they lose. That’s just science. Your 49ers and your dad’s Bears both kick off at 3:25. Watch the 49ers, and you could knock yourself out. Watch the Bears, and you could knock Sharky out, and your dad may never speak to you again. The crow suggests a nice long walk.',
    'One more thing about those Eagles. On Thanksgiving, they beat Dallas by one point. That took a life from Robin, and it took me out of this league entirely. So Karin, Robin, beat them by 17. Beat them by 40. I’m the commissioner, so I’m completely neutral.',
    'But the biggest event this week isn’t a football game. It’s Eli’s birthday, and he’s turning 18. In Judaism, 18 is a lucky number, because the letters in chai, the Hebrew word for “life,” add up to 18. So Eli, who ran out of lives last week, is getting one for his birthday. It doesn’t count. The crow checked. But 18 is also exactly how many times this family has picked against Miami and won, so I’m not ruling anything out. Eli, your sister plays at noon and your dad plays at 3:25, so you’ll be spending your birthday weekend watching your family try to hang on to theirs. That’s seven family birthdays since November 19, and you’re the only one who gets a bonus life. Happy birthday, Eli. L’chaim!',
    'The final board: two on the 49ers, and one each on the Chiefs, the Vikings, the Bills and the Bears. Every one of you took a favorite. Meesh plays Saturday night, Orit and Jordan play Sunday at noon, and Karin, Robin and Sharky all sweat it out at 3:25. Five of you are on your last life. The sixth is Karin, who has two and can’t be knocked out this week no matter what happens. Zoey never doubted it. Happy New Year, everyone. Be safe tonight, and leave the crow some champagne.',
  ],
  callout:
    'Your week 17 pick locked at 7:10 PM Thursday. For week 18, the window opens Tuesday at 7:00 PM. Text me your team and the spread, and I’ll post the deadline with the recap. No reminders, and a missed pick costs a life.',
}

export const NOTES: Record<number, LeagueNote> = {
  7: WEEK_7_PICKS,
  8: WEEK_8_PICKS,
  9: WEEK_9_PICKS,
  10: WEEK_10_PICKS,
  11: WEEK_11_PICKS,
  12: WEEK_12_PICKS,
  13: WEEK_13_PICKS,
  14: WEEK_14_PICKS,
  15: WEEK_15_PICKS,
  16: WEEK_16_PICKS,
  17: WEEK_17_PICKS,
}
