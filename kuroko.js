(function () {
  var IMG_FOLDER = "";

  var players = [
    { n: "Tetsuya Kuroko", s: "Seirin High", no: 11, role: "Phantom sixth man", h: "168 cm", w: "57 kg", color: "#6ec6f5", g: ["seirin", "gom"], pic: "kuroko.jpg",
      skills: ["Misdirection", "Ignite Pass", "Vanishing Drive"],
      bio: "Kuroko has almost no presence on the court, so defenders lose track of him. He cannot score much, but his passes make his teammates shine. He is the shadow that needs a strong light.",
      stats: { Power: 20, Speed: 55, Shooting: 30, Defense: 45, Passing: 98 } },
    { n: "Taiga Kagami", s: "Seirin High", no: 10, role: "Ace, power forward", h: "190 cm", w: "82 kg", color: "#e0452f", g: ["seirin"], pic: "kagami.jpg",
      skills: ["Meteor Jam", "Zone", "Huge jumps"],
      bio: "Kagami grew up playing in America and has an amazing leap. He is Kuroko’s light, the partner who turns every pass into points. He is loud and competitive, and he loves big meals.",
      stats: { Power: 92, Speed: 80, Shooting: 65, Defense: 75, Passing: 50 } },
    { n: "Daiki Aomine", s: "Touou Academy", no: 5, role: "Ace", h: "192 cm", w: "85 kg", color: "#3b6fe0", g: ["gom"], pic: "aomine.jpg",
      skills: ["Formless Shot", "Zone", "Explosive speed"],
      bio: "Aomine plays with no fixed style, so nobody can predict his next move. He can score from almost any position and angle. He is the ace of Touou and Kuroko’s former light.",
      stats: { Power: 85, Speed: 95, Shooting: 90, Defense: 70, Passing: 55 } },
    { n: "Ryota Kise", s: "Kaijo High", no: 7, role: "Forward", h: "189 cm", w: "77 kg", color: "#f2c230", g: ["gom"], pic: "kise.jpg",
      skills: ["Perfect Copy", "Fast dribbling"],
      bio: "Kise is a model who can copy any move after seeing it once. He joined basketball late but grew very fast. He is friendly and loves a challenge, especially against his old teammates.",
      stats: { Power: 70, Speed: 85, Shooting: 85, Defense: 78, Passing: 65 } },
    { n: "Seijuro Akashi", s: "Rakuzan High", no: 4, role: "Captain, point guard", h: "173 cm", w: "65 kg", color: "#d1203f", g: ["gom"], pic: "akashi.jpg",
      skills: ["Emperor Eye", "Ankle Break"],
      bio: "Akashi was the captain of the Generation of Miracles and leads Rakuzan. With the Emperor Eye he sees what opponents will do next. He is calm, sharp and used to winning.",
      stats: { Power: 60, Speed: 82, Shooting: 80, Defense: 85, Passing: 95 } },
    { n: "Atsushi Murasakibara", s: "Yosen High", no: 9, role: "Center", h: "208 cm", w: "100 kg", color: "#8a5be0", g: ["gom"], pic: "murasakibara.jpg",
      skills: ["Giant reach", "Strong rebounds", "Tough defense"],
      bio: "Murasakibara is the tallest of the group and guards the hoop like a wall. He loves snacks and can look bored, but his size and power make him very hard to score against.",
      stats: { Power: 95, Speed: 50, Shooting: 70, Defense: 98, Passing: 40 } },
    { n: "Shintaro Midorima", s: "Shutoku High", no: 6, role: "Shooting guard", h: "195 cm", w: "79 kg", color: "#3fb36b", g: ["gom"], pic: "midorima.jpg",
      skills: ["Long-range shot", "High-arc three", "Hawk-like focus"],
      bio: "Midorima is a sharp shooter who can score from almost anywhere on the court. His shots fly in a very high arc and rarely miss. He is serious and careful, and he follows his daily horoscope and lucky item.",
      stats: { Power: 65, Speed: 60, Shooting: 99, Defense: 70, Passing: 60 } },

    // ----- Seirin -----
    { n: "Junpei Hyuga", s: "Seirin High", no: 4, role: "Captain, shooting guard", h: "178 cm", w: "63 kg", color: "#6ec6f5", g: ["seirin"], pic: "hyuga.jpg",
      skills: ["Clutch Time", "Three-point shot"],
      bio: "Hyuga is the captain of Seirin. He is usually calm, but in clutch moments his focus rises and his three-point shots become deadly.",
      stats: { Power: 55, Speed: 60, Shooting: 88, Defense: 60, Passing: 60 } },
    { n: "Shun Izuki", s: "Seirin High", no: 5, role: "Point guard", h: "174 cm", w: "62 kg", color: "#6ec6f5", g: ["seirin"], pic: "izuki.jpg",
      skills: ["Eagle Eye", "Court vision"],
      bio: "Izuki sees the whole court at once. His wide view lets him pass well and read the opponent's moves.",
      stats: { Power: 45, Speed: 70, Shooting: 60, Defense: 65, Passing: 85 } },
    { n: "Teppei Kiyoshi", s: "Seirin High", no: 7, role: "Center", h: "193 cm", w: "83 kg", color: "#6ec6f5", g: ["seirin"], pic: "kiyoshi.jpg",
      skills: ["Right of Phantom", "Post Defense", "Great hands"],
      bio: "Kiyoshi is the strong center of Seirin. He is gentle and kind off the court, and he has very skilled hands and good game sense.",
      stats: { Power: 85, Speed: 65, Shooting: 75, Defense: 88, Passing: 75 } },
    { n: "Rinnosuke Mitobe", s: "Seirin High", no: 8, role: "Center", h: "190 cm", w: "78 kg", color: "#6ec6f5", g: ["seirin"], pic: "mitobe.jpg",
      skills: ["Strong defense", "Rebounds"],
      bio: "Mitobe is a quiet player who rarely speaks. He protects the hoop with strong defense and steady teamwork.",
      stats: { Power: 75, Speed: 50, Shooting: 45, Defense: 80, Passing: 55 } },
    { n: "Shinji Koganei", s: "Seirin High", no: 6, role: "Shooting guard", h: "176 cm", w: "62 kg", color: "#6ec6f5", g: ["seirin"], pic: "koganei.jpg",
      skills: ["Mid-range shot", "Energy"],
      bio: "Koganei is a cheerful, energetic player with a good mid-range shot. He keeps the team's mood high.",
      stats: { Power: 50, Speed: 70, Shooting: 72, Defense: 55, Passing: 55 } },
    { n: "Satoshi Tsuchida", s: "Seirin High", no: 9, role: "Power forward", h: "180 cm", w: "70 kg", color: "#6ec6f5", g: ["seirin"], pic: "tsuchida.jpg",
      skills: ["Solid defense", "Rebounds"],
      bio: "Tsuchida is a hardworking player who supports the team with steady defense and rebounds.",
      stats: { Power: 65, Speed: 55, Shooting: 50, Defense: 65, Passing: 50 } },
    { n: "Koichi Kawahara", s: "Seirin High", no: 14, role: "Forward", h: "175 cm", w: "68 kg", color: "#6ec6f5", g: ["seirin"], pic: "kawahara.jpg",
      skills: ["Hustle", "Team play"],
      bio: "Kawahara is a dependable teammate who works hard and is ready to step in when Seirin needs him.",
      stats: { Power: 55, Speed: 55, Shooting: 50, Defense: 55, Passing: 50 } },
    { n: "Hiroshi Fukuda", s: "Seirin High", no: 12, role: "Forward", h: "178 cm", w: "70 kg", color: "#6ec6f5", g: ["seirin"], pic: "fukuda.jpg",
      skills: ["Strong will", "Team spirit"],
      bio: "Fukuda is a strong-hearted player who keeps working hard to improve and earn his place on the court.",
      stats: { Power: 55, Speed: 50, Shooting: 50, Defense: 55, Passing: 45 } },
    { n: "Koki Furihata", s: "Seirin High", no: 13, role: "Guard", h: "169 cm", w: "60 kg", color: "#6ec6f5", g: ["seirin"], pic: "furihata.jpg",
      skills: ["Courage", "Fast growth"],
      bio: "Furihata starts as a nervous first-year but grows braver in every match, showing real courage under pressure.",
      stats: { Power: 40, Speed: 65, Shooting: 50, Defense: 50, Passing: 55 } },

    // ----- Shutoku -----
    { n: "Kazunari Takao", s: "Shutoku High", no: 10, role: "Point guard", h: "176 cm", w: "68 kg", color: "#3fb36b", g: ["shutoku"], pic: "takao.jpg",
      skills: ["Hawk Eye", "Court vision", "Quick passing"],
      bio: "Takao is a cheerful point guard with a wide view of the court. His sharp eyes let him read the game and feed Midorima the perfect pass.",
      stats: { Power: 50, Speed: 78, Shooting: 65, Defense: 65, Passing: 88 } },
    { n: "Kimiyoshi Otsubo", s: "Shutoku High", no: 4, role: "Captain, center", h: "197 cm", w: "92 kg", color: "#3fb36b", g: ["shutoku"], pic: "otsubo.jpg",
      skills: ["Strong inside play", "Rebounds", "Leadership"],
      bio: "Otsubo is the calm and strong captain of Shutoku. He protects the paint and keeps the team steady in hard matches.",
      stats: { Power: 88, Speed: 50, Shooting: 65, Defense: 85, Passing: 55 } },
    { n: "Satoshi Miyaji", s: "Shutoku High", no: 5, role: "Forward", h: "184 cm", w: "72 kg", color: "#3fb36b", g: ["shutoku"], pic: "miyaji.jpg",
      skills: ["Mid-range shot", "Fighting spirit"],
      bio: "Miyaji is a hot-headed but reliable forward. He plays with a lot of heart and is proud of Shutoku.",
      stats: { Power: 62, Speed: 65, Shooting: 75, Defense: 62, Passing: 55 } },
    { n: "Kimura Shinsuke", s: "Shutoku High", no: 7, role: "Forward", h: "187 cm", w: "78 kg", color: "#3fb36b", g: ["shutoku"], pic: "kimura.jpg",
      skills: ["Steady play", "Rebounds"],
      bio: "Kimura is a hardworking forward who supports the team with steady play and effort.",
      stats: { Power: 65, Speed: 55, Shooting: 58, Defense: 65, Passing: 50 } },
    { n: "Yuya Takao", s: "Shutoku High", no: 8, role: "Guard", h: "175 cm", w: "65 kg", color: "#3fb36b", g: ["shutoku"], pic: "yuya.jpg",
      skills: ["Team play", "Hustle"],
      bio: "A dependable member of the Shutoku squad who works hard and is ready when the team needs him.",
      stats: { Power: 50, Speed: 62, Shooting: 55, Defense: 58, Passing: 55 } },

    // ----- Kaijo -----
    { n: "Yukio Kasamatsu", s: "Kaijo High", no: 4, role: "Captain, point guard", h: "178 cm", w: "71 kg", color: "#f2c230", g: ["kaijo"], pic: "kasamatsu.jpg",
      skills: ["Leadership", "Strong defense", "Accurate shooting"],
      bio: "Kasamatsu is the captain of Kaijo. He is serious and strict, and he keeps the team in line, especially Kise. He plays steady defense and takes shots when it matters.",
      stats: { Power: 60, Speed: 72, Shooting: 75, Defense: 82, Passing: 78 } },
    { n: "Yoshitaka Moriyama", s: "Kaijo High", no: 8, role: "Shooting guard", h: "182 cm", w: "70 kg", color: "#f2c230", g: ["kaijo"], pic: "moriyama.jpg",
      skills: ["Unusual three-point shot", "Quick release"],
      bio: "Moriyama is a playful shooter who can score from strange positions and angles. He is talkative and cheerful, but his shots are no joke.",
      stats: { Power: 55, Speed: 68, Shooting: 85, Defense: 60, Passing: 62 } },
    { n: "Koji Kobori", s: "Kaijo High", no: 6, role: "Power forward", h: "185 cm", w: "75 kg", color: "#f2c230", g: ["kaijo"], pic: "kobori.jpg",
      skills: ["Solid inside play", "Rebounds"],
      bio: "Kobori is a reliable forward who supports the team with steady play and hard work under the hoop.",
      stats: { Power: 68, Speed: 58, Shooting: 58, Defense: 68, Passing: 55 } },
    { n: "Mitsuhiro Hayakawa", s: "Kaijo High", no: 5, role: "Center", h: "190 cm", w: "82 kg", color: "#f2c230", g: ["kaijo"], pic: "hayakawa.jpg",
      skills: ["Rebounds", "Inside defense"],
      bio: "Hayakawa is the tall player who guards the hoop for Kaijo. He is quiet and dependable in the paint.",
      stats: { Power: 75, Speed: 50, Shooting: 55, Defense: 75, Passing: 50 } },
    { n: "Shinya Nakamura", s: "Kaijo High", no: 9, role: "Forward", h: "184 cm", w: "74 kg", color: "#f2c230", g: ["kaijo"], pic: "nakamura.jpg",
      skills: ["Hustle", "Team play"],
      bio: "Nakamura is a hardworking teammate who is always ready to step in and help Kaijo when needed.",
      stats: { Power: 62, Speed: 58, Shooting: 55, Defense: 62, Passing: 52 } },

    // ----- Touou -----
    { n: "Yoshinori Susa", s: "Touou Academy", no: 6, role: "Forward", h: "184 cm", w: "73 kg", color: "#3b6fe0", g: ["touou"], pic: "susa.jpg",
      skills: ["Steady play", "Team support"],
      bio: "Susa is a dependable forward of Touou. He supports the team with steady play and works hard in the shadow of the stronger players.",
      stats: { Power: 60, Speed: 60, Shooting: 58, Defense: 60, Passing: 55 } },
    { n: "Shoichi Imayoshi", s: "Touou Academy", no: 4, role: "Captain, forward", h: "186 cm", w: "78 kg", color: "#3b6fe0", g: ["touou"], pic: "imayoshi.jpg",
      skills: ["Sharp mind", "Court reading", "Mid-range shot"],
      bio: "Imayoshi is the clever captain of Touou. He is calm, smiles often, and reads the game well. He keeps the team together and sets up plays for Aomine.",
      stats: { Power: 65, Speed: 68, Shooting: 80, Defense: 75, Passing: 80 } },
    { n: "Kosuke Wakamatsu", s: "Touou Academy", no: 7, role: "Forward", h: "190 cm", w: "80 kg", color: "#3b6fe0", g: ["touou"], pic: "wakamatsu.jpg",
      skills: ["Strong drive", "Fighting spirit"],
      bio: "Wakamatsu is a hot-blooded player who often argues with Aomine. He is tough and fights hard on the court.",
      stats: { Power: 75, Speed: 68, Shooting: 70, Defense: 70, Passing: 55 } },
    { n: "Ryo Sakurai", s: "Touou Academy", no: 13, role: "Shooting guard", h: "175 cm", w: "62 kg", color: "#3b6fe0", g: ["touou"], pic: "sakurai.jpg",
      skills: ["Quick-release three", "Long-range shot"],
      bio: "Sakurai is a polite and nervous first-year who says sorry a lot. But his quick-release three-point shot is very accurate.",
      stats: { Power: 40, Speed: 65, Shooting: 90, Defense: 50, Passing: 55 } },

    // ----- Yosen -----
    { n: "Tatsuya Himuro", s: "Yosen High", no: 8, role: "Shooting guard", h: "183 cm", w: "73 kg", color: "#8a5be0", g: ["yosen"], pic: "himuro.jpg",
      skills: ["Mirage Shot", "Skilled shooting", "Quick moves"],
      bio: "Himuro is a calm and skilled guard of Yosen. He was raised in America and is like an older brother to Kagami. His shooting form is beautiful and hard to stop.",
      stats: { Power: 60, Speed: 80, Shooting: 90, Defense: 72, Passing: 75 } },
    { n: "Kenichi Okamura", s: "Yosen High", no: 5, role: "Captain, power forward", h: "198 cm", w: "95 kg", color: "#8a5be0", g: ["yosen"], pic: "okamura.jpg",
      skills: ["Strong rebounds", "Leadership", "Inside power"],
      bio: "Okamura is the captain of Yosen. He looks older than his age, but he is a kind leader who works hard to support the team under the hoop.",
      stats: { Power: 85, Speed: 50, Shooting: 60, Defense: 80, Passing: 55 } },
    { n: "Kensuke Fukui", s: "Yosen High", no: 6, role: "Forward", h: "184 cm", w: "75 kg", color: "#8a5be0", g: ["yosen"], pic: "fukui.jpg",
      skills: ["Steady play", "Hustle"],
      bio: "Fukui is a reliable forward of Yosen. He plays with steady effort and supports the team in tough games.",
      stats: { Power: 65, Speed: 62, Shooting: 62, Defense: 65, Passing: 55 } },
    { n: "Liu Wei", s: "Yosen High", no: 7, role: "Center", h: "195 cm", w: "85 kg", color: "#8a5be0", g: ["yosen"], pic: "liu.jpg",
      skills: ["Strong inside play", "Rebounds"],
      bio: "Liu is a strong foreign exchange student who plays in the paint for Yosen. He is quiet, tough, and good at fighting for rebounds.",
      stats: { Power: 80, Speed: 55, Shooting: 58, Defense: 75, Passing: 50 } },

    // ----- Rakuzan -----
    { n: "Reo Mibuchi", s: "Rakuzan High", no: 6, role: "Shooting guard", h: "184 cm", w: "72 kg", color: "#d1203f", g: ["rakuzan"], pic: "mibuchi.jpg",
      skills: ["Heavenly Spin", "Rolling shot", "Stylish moves"],
      bio: "Mibuchi is one of the Uncrowned Kings of Rakuzan. He is elegant and a bit dramatic, and his spinning shot lets him score from tricky angles.",
      stats: { Power: 65, Speed: 78, Shooting: 88, Defense: 75, Passing: 72 } },
    { n: "Eikichi Nebuya", s: "Rakuzan High", no: 7, role: "Center", h: "200 cm", w: "98 kg", color: "#d1203f", g: ["rakuzan"], pic: "nebuya.jpg",
      skills: ["Raw power", "Strong rebounds", "Inside force"],
      bio: "Nebuya is the strong center of Rakuzan. He is loud and cheerful, and his power under the hoop is very hard to stop.",
      stats: { Power: 92, Speed: 55, Shooting: 70, Defense: 85, Passing: 50 } },
    { n: "Kotaro Hayama", s: "Rakuzan High", no: 8, role: "Small forward", h: "190 cm", w: "78 kg", color: "#d1203f", g: ["rakuzan"], pic: "hayama.jpg",
      skills: ["Fast dribbling", "Quick drives", "Agile moves"],
      bio: "Hayama is a fast and playful forward with sharp dribbling. He is energetic and loves to attack quickly.",
      stats: { Power: 70, Speed: 92, Shooting: 80, Defense: 72, Passing: 65 } },
    { n: "Chihiro Mayuzumi", s: "Rakuzan High", no: 9, role: "Forward", h: "176 cm", w: "60 kg", color: "#d1203f", g: ["rakuzan"], pic: "mayuzumi.jpg",
      skills: ["Misdirection", "Low presence", "Sharp passing"],
      bio: "Mayuzumi has a very weak presence on the court, so opponents often lose track of him. He uses this to pass and play in the shadows.",
      stats: { Power: 40, Speed: 65, Shooting: 55, Defense: 55, Passing: 85 } },

    // ----- Kirisaki Daiichi -----
    { n: "Makoto Hanamiya", s: "Kirisaki Daiichi", no: 4, role: "Captain, power forward", h: "188 cm", w: "78 kg", color: "#9aa3b2", g: [], pic: "hanamiya.jpg",
      skills: ["Spider's Web", "Rough tactics", "Sharp mind"],
      bio: "Hanamiya is the captain of Kirisaki Daiichi. He is clever and cold, and he leads the team with rough tactics meant to break the rhythm of strong opponents.",
      stats: { Power: 70, Speed: 65, Shooting: 75, Defense: 78, Passing: 80 } },
    { n: "Kentaro Seto", s: "Kirisaki Daiichi", no: 5, role: "Point guard", h: "177 cm", w: "65 kg", color: "#9aa3b2", g: [], pic: "seto.jpg",
      skills: ["Quick hands", "Ball steal", "Rough play"],
      bio: "Seto is a sharp guard who works with Hanamiya to disturb the opponent's flow with fast hands and tricky play.",
      stats: { Power: 50, Speed: 75, Shooting: 62, Defense: 72, Passing: 70 } },
    { n: "Kojiro Furuhashi", s: "Kirisaki Daiichi", no: 6, role: "Forward", h: "184 cm", w: "72 kg", color: "#9aa3b2", g: [], pic: "furuhashi.jpg",
      skills: ["Tricky moves", "Team play"],
      bio: "Furuhashi is a forward who follows Hanamiya's style and supports the team with aggressive play.",
      stats: { Power: 62, Speed: 65, Shooting: 62, Defense: 65, Passing: 55 } },
    { n: "Hiroshi Yamazaki", s: "Kirisaki Daiichi", no: 7, role: "Center", h: "198 cm", w: "92 kg", color: "#9aa3b2", g: [], pic: "yamazaki.jpg",
      skills: ["Inside power", "Rebounds"],
      bio: "Yamazaki is the tall center of Kirisaki Daiichi. He uses his size and strength to fight under the hoop.",
      stats: { Power: 80, Speed: 50, Shooting: 58, Defense: 75, Passing: 45 } },
    { n: "Kazuya Hara", s: "Kirisaki Daiichi", no: 8, role: "Forward", h: "186 cm", w: "76 kg", color: "#9aa3b2", g: [], pic: "hara.jpg",
      skills: ["Rough play", "Hustle"],
      bio: "Hara is a rough and relaxed forward who plays aggressively and supports Hanamiya's tactics.",
      stats: { Power: 68, Speed: 62, Shooting: 60, Defense: 68, Passing: 50 } },
    { n: "Itsuki", s: "Kirisaki Daiichi", no: 9, role: "Forward", h: "180 cm", w: "70 kg", color: "#9aa3b2", g: [], pic: "itsuki.jpg",
      skills: ["Team play", "Hustle"],
      bio: "A member of the Kirisaki Daiichi squad who works hard and is ready when the team needs him.",
      stats: { Power: 58, Speed: 58, Shooting: 55, Defense: 58, Passing: 50 } },

    // ----- Fukuda Sōgō -----
    { n: "Eiji", s: "Fukuda Sōgō Academy", no: 4, role: "Edit role", h: "180 cm", w: "70 kg", color: "#e08a2f", g: [], pic: "eiji.jpg",
      skills: ["Edit skill"],
      bio: "A player of Fukuda Sōgō Academy. Edit this description with your own facts.",
      stats: { Power: 60, Speed: 60, Shooting: 60, Defense: 60, Passing: 60 } },
    { n: "Muto", s: "Fukuda Sōgō Academy", no: 5, role: "Edit role", h: "180 cm", w: "70 kg", color: "#e08a2f", g: [], pic: "muto.jpg",
      skills: ["Edit skill"],
      bio: "A player of Fukuda Sōgō Academy. Edit this description with your own facts.",
      stats: { Power: 60, Speed: 60, Shooting: 60, Defense: 60, Passing: 60 } },
    { n: "Kazuya", s: "Fukuda Sōgō Academy", no: 6, role: "Edit role", h: "180 cm", w: "70 kg", color: "#e08a2f", g: [], pic: "kazuya.jpg",
      skills: ["Edit skill"],
      bio: "A player of Fukuda Sōgō Academy. Edit this description with your own facts.",
      stats: { Power: 60, Speed: 60, Shooting: 60, Defense: 60, Passing: 60 } },
    { n: "Aiko", s: "Fukuda Sōgō Academy", no: 7, role: "Edit role", h: "180 cm", w: "70 kg", color: "#e08a2f", g: [], pic: "aiko.jpg",
      skills: ["Edit skill"],
      bio: "A player of Fukuda Sōgō Academy. Edit this description with your own facts.",
      stats: { Power: 60, Speed: 60, Shooting: 60, Defense: 60, Passing: 60 } },
    { n: "Shoyo", s: "Fukuda Sōgō Academy", no: 8, role: "Edit role", h: "180 cm", w: "70 kg", color: "#e08a2f", g: [], pic: "shoyo.jpg",
      skills: ["Edit skill"],
      bio: "A player of Fukuda Sōgō Academy. Edit this description with your own facts.",
      stats: { Power: 60, Speed: 60, Shooting: 60, Defense: 60, Passing: 60 } },
    { n: "Takuro", s: "Fukuda Sōgō Academy", no: 9, role: "Edit role", h: "180 cm", w: "70 kg", color: "#e08a2f", g: [], pic: "takuro.jpg",
      skills: ["Edit skill"],
      bio: "A player of Fukuda Sōgō Academy. Edit this description with your own facts.",
      stats: { Power: 60, Speed: 60, Shooting: 60, Defense: 60, Passing: 60 } },

    // ----- Jabberwock -----
    { n: "Nash Gold Jr.", s: "Jabberwock", no: 4, role: "Ace, forward", h: "198 cm", w: "95 kg", color: "#b04ad6", g: [], pic: "nash.jpg",
      skills: ["Street ball power", "Strong drives", "Leadership"],
      bio: "Nash Gold Jr. is the ace of the American street team Jabberwock. He plays with raw power and confidence, and he leads his team against the strongest Japanese players.",
      stats: { Power: 95, Speed: 88, Shooting: 88, Defense: 85, Passing: 70 } },
    { n: "Jason Silver", s: "Jabberwock", no: 8, role: "Center, main antagonist", h: "210 cm", w: "115 kg", color: "#b04ad6", g: [], pic: "silver.jpg",
      skills: ["Raw physical gifts", "Athleticism"],
      bio: "The apex predator of Jabberwock. Standing at an imposing 210 cm and weighing 115 kg, Jason Silver is the dominant center of the American streetball team Jabberwock.",
      stats: { Power: 95, Speed: 75, Shooting: 70, Defense: 90, Passing: 55 } },
    { n: "Nick", s: "Jabberwock", no: 6, role: "Shooting guard", h: "190 cm", w: "85 kg", color: "#b04ad6", g: [], pic: "nick.jpg",
      skills: ["High-arc outside shooting", "Flashy streetball ball-handling"],
      bio: "A shooting guard of Jabberwock with a high-arc outside shot and flashy streetball ball-handling.",
      stats: { Power: 70, Speed: 70, Shooting: 80, Defense: 65, Passing: 60 } },
    { n: "Allen", s: "Jabberwock", no: 7, role: "Small forward", h: "190 cm", w: "85 kg", color: "#b04ad6", g: [], pic: "allen.jpg",
      skills: ["Explosive streetball handles", "High-speed fadeaway jumper"],
      bio: "A small forward of Jabberwock with explosive streetball handles and a high-speed fadeaway jumper.",
      stats: { Power: 70, Speed: 78, Shooting: 75, Defense: 65, Passing: 60 } },
    { n: "Zack", s: "Jabberwock", no: 9, role: "Power forward", h: "190 cm", w: "85 kg", color: "#b04ad6", g: [], pic: "zack.jpg",
      skills: ["Pressure defense", "Streetball ball-handling"],
      bio: "The starting power forward of Jabberwock, known for pressure defense and streetball ball-handling.",
      stats: { Power: 78, Speed: 68, Shooting: 62, Defense: 78, Passing: 58 } }
  ];

  // ----- 12 teams -----
  var teams = [
    { n: "Seirin High", code: "SR", region: "Tokyo", color: "#6ec6f5", pic: "",
      style: "Fast teamwork", ace: "Kagami",
      key: ["Kuroko", "Kagami", "Hyuga", "Izuki", "Kiyoshi", "Mitobe", "Koganei", "Tsuchida", "Kawahara", "Fukuda", "Furihata"],
      bio: "A young school team that grows with every match. Seirin relies on quick passing and teamwork, with Kuroko and Kagami as its light and shadow.",
      stats: { Offense: 80, Defense: 70, Teamwork: 98, Speed: 85, Size: 65 } },
    { n: "Teiko Middle School", code: "TK", region: "Tokyo", color: "#9fb0d0", pic: "",
      style: "Overwhelming talent", ace: "Aomine",
      key: ["Akashi", "Aomine", "Kise", "Midorima", "Murasakibara", "Kuroko"],
      bio: "The famous middle school team where the Generation of Miracles played together and won titles again and again. Their talent was so high that the team slowly fell apart.",
      stats: { Offense: 98, Defense: 95, Teamwork: 55, Speed: 90, Size: 85 } },
    { n: "Shutoku High", code: "ST", region: "Tokyo", color: "#3fb36b", pic: "",
      style: "Solid and accurate", ace: "Midorima",
      key: ["Midorima", "Takao", "Otsubo", "Miyaji", "Kimura", "Yuya Takao"],
      bio: "A strong team known for discipline and hard work. Midorima’s long-range shots and Takao’s sharp eyes make them dangerous.",
      stats: { Offense: 88, Defense: 85, Teamwork: 85, Speed: 75, Size: 82 } },
    { n: "Kaijo High", code: "KJ", region: "Kanagawa", color: "#f2c230", pic: "",
      style: "Fast and aggressive", ace: "Kise",
      key: ["Kise", "Kasamatsu", "Moriyama", "Kobori", "Hayakawa", "Nakamura"],
      bio: "A school with a long basketball history and a strong, fast defense. Kise’s copy skill gives them a big boost in tough games.",
      stats: { Offense: 85, Defense: 85, Teamwork: 80, Speed: 88, Size: 75 } },
    { n: "Touou Academy", code: "TO", region: "Tokyo", color: "#3b6fe0", pic: "",
      style: "Strong offense", ace: "Aomine",
      key: ["Aomine", "Susa", "Imayoshi", "Wakamatsu", "Sakurai"],
      bio: "A team full of strong players, led by Aomine’s unpredictable scoring. They play a powerful offense and trust their ace to win.",
      stats: { Offense: 95, Defense: 80, Teamwork: 65, Speed: 90, Size: 80 } },
    { n: "Yosen High", code: "YS", region: "Akita", color: "#8a5be0", pic: "",
      style: "Iron-wall defense", ace: "Murasakibara",
      key: ["Murasakibara", "Himuro", "Okamura", "Fukui", "Liu Wei"],
      bio: "A team from Akita with a wall-like defense. With Murasakibara guarding the hoop, it is very hard to score against them.",
      stats: { Offense: 80, Defense: 98, Teamwork: 78, Speed: 65, Size: 98 } },
    { n: "Rakuzan High", code: "RK", region: "Kyoto", color: "#d1203f", pic: "",
      style: "Disciplined, win at all cost", ace: "Akashi",
      key: ["Akashi", "Mibuchi", "Nebuya", "Hayama", "Mayuzumi"],
      bio: "One of the strongest schools in Japan, famous for its talented starters and for winning every title. Akashi leads the team as captain.",
      stats: { Offense: 95, Defense: 90, Teamwork: 90, Speed: 88, Size: 88 } },
    { n: "Kirisaki Daiichi", code: "KD", region: "Tokyo", color: "#9aa3b2", pic: "",
      style: "Rough tactics", ace: "Hanamiya",
      key: ["Makoto Hanamiya", "Kentaro Seto", "Kojiro Furuhashi", "Hiroshi Yamazaki", "Kazuya Hara", "Itsuki"],
      bio: "A team known for dirty and rough tactics led by Hanamiya. They try to break the rhythm of strong opponents.",
      stats: { Offense: 70, Defense: 75, Teamwork: 80, Speed: 70, Size: 70 } },
    { n: "Fukuda Sōgō Academy", code: "FS", region: "Shizuoka", color: "#e08a2f", pic: "",
      style: "Powerhouse from Shizuoka", ace: "—",
      key: ["Eiji", "Muto", "Kazuya", "Aiko", "Shoyo", "Takuro"],
      bio: "A fictional high school basketball powerhouse from Shizuoka that competes in the Winter Cup.",
      stats: { Offense: 70, Defense: 70, Teamwork: 70, Speed: 70, Size: 70 } },
    { n: "Jabberwock", code: "JW", region: "USA", color: "#b04ad6", pic: "",
      style: "Street ball power", ace: "Nash Gold Jr.",
      key: ["Nash Gold Jr.", "Silver", "Nick", "Allen", "Zack"],
      bio: "A strong American street basketball team seen in the movies. They play rough and powerful basketball against the Japanese players.",
      stats: { Offense: 95, Defense: 88, Teamwork: 60, Speed: 90, Size: 95 } },
    { n: "Vorpal Swords", code: "VS", region: "Japan", color: "#e0452f", pic: "",
      style: "All-star team", ace: "Kagami",
      key: ["Kagami", "Kuroko", "Aomine", "Kise", "Midorima", "Murasakibara"],
      bio: "A Japanese all-star team made of players who used to be rivals. They join together to face a strong opponent.",
      stats: { Offense: 98, Defense: 92, Teamwork: 85, Speed: 95, Size: 90 } }
  ];

  var grid = document.getElementById("grid"),
      detail = document.getElementById("detail"),
      cards = [],
      currentTeam = -1;

  // ----- picture slot: tries jpg, jpeg, png, webp -----
  var EXTS = ["jpg", "jpeg", "png", "webp"];

  window.nextImg = function (img) {
    var i = +img.dataset.i + 1;
    if (i >= EXTS.length) { img.remove(); return; }
    img.dataset.i = i;
    img.src = img.dataset.base + "." + EXTS[i];
  };

  function picHTML(pic, label, alt) {
    var html = '<div class="pic"><em class="ph-no">' + label + '</em>';
    if (pic) {
      var base = IMG_FOLDER + pic.replace(/\.[^.]+$/, "");
      html += '<img src="' + base + '.' + EXTS[0] + '" data-base="' + base + '" data-i="0" alt="' + alt + '" ' +
              'onload="this.parentNode.classList.add(\'ok\')" onerror="nextImg(this)">';
    }
    return html + '</div>';
  }

  function barsHTML(stats) {
    return Object.keys(stats).map(function (k) {
      return '<div class="bar"><span>' + k + '</span><i data-v="' + stats[k] + '%"></i></div>';
    }).join("");
  }

  function animateBars() {
    setTimeout(function () {
      detail.querySelectorAll(".bar i").forEach(function (el) { el.style.setProperty("--v", el.dataset.v); });
    }, 30);
  }

  function scrollToDetail(scroll) {
    if (scroll && detail.getBoundingClientRect().top > window.innerHeight * 0.6) {
      detail.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // hanapin ang player: eksaktong pangalan muna, tapos isang salita sa pangalan
  function findPlayer(name) {
    var q = name.toLowerCase(), i;
    for (i = 0; i < players.length; i++) {
      if (players[i].n.toLowerCase() === q) return i;
    }
    for (i = 0; i < players.length; i++) {
      if (players[i].n.toLowerCase().split(" ").indexOf(q) > -1) return i;
    }
    return -1;
  }

  // ----- build player cards -----
  players.forEach(function (p, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "card";
    b.style.setProperty("--c", p.color);
    b.dataset.g = p.g.join(" ");
    b.setAttribute("aria-pressed", "false");
    b.innerHTML = picHTML(p.pic, p.no, p.n) +
      '<div class="info"><b>' + p.n + '</b><span>' + p.s + '</span></div>';
    b.addEventListener("click", function () { select(i, true); });
    grid.appendChild(b);
    cards.push(b);
  });

  // ----- build team cards -----
  teams.forEach(function (t, j) {
    var idx = players.length + j;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "card";
    b.style.setProperty("--c", t.color);
    b.dataset.g = "team";
    b.setAttribute("aria-pressed", "false");
    b.innerHTML = picHTML(t.pic, t.code, t.n) +
      '<div class="info"><b>' + t.n + '</b><span>' + t.region + '</span></div>';
    b.addEventListener("click", function () { select(idx, true); });
    grid.appendChild(b);
    cards.push(b);
  });

  // ----- show one player or one team -----
  function select(i, scroll, from) {
    cards.forEach(function (c, k) { c.setAttribute("aria-pressed", k === i); });
    if (i < players.length) { showPlayer(players[i], from); }
    else { currentTeam = i; showTeam(teams[i - players.length]); }
    animateBars();
    scrollToDetail(scroll);
  }

  function showPlayer(p, from) {
    detail.style.setProperty("--c", p.color);
    var back = (typeof from === "number" && from > -1)
      ? '<button type="button" class="chip back" data-t="' + from + '">← Back to ' + teams[from - players.length].n + '</button>'
      : '';
    detail.innerHTML =
      '<div class="d-pic">' + picHTML(p.pic, p.no, p.n) + '</div>' +
      '<div class="d-left">' + back +
        '<h2>' + p.n + '</h2>' +
        '<p class="school">' + p.s + ' · ' + p.role + '</p>' +
        '<p>' + p.bio + '</p>' +
        '<ul class="facts">' +
          '<li><small>Height</small><b>' + p.h + '</b></li>' +
          '<li><small>Weight</small><b>' + p.w + '</b></li>' +
          '<li><small>Jersey</small><b>#' + p.no + '</b></li>' +
        '</ul>' +
      '</div>' +
      '<div class="d-right">' +
        '<h3>Signature skills</h3>' +
        '<ul class="skills">' + p.skills.map(function (s) { return "<li>" + s + "</li>"; }).join("") + '</ul>' +
        '<h3>Skill rating</h3>' + barsHTML(p.stats) +
        '<p class="note">Ratings are my own fan opinion, not official. Height and weight may differ slightly between sources.</p>' +
      '</div>';
  }

  // simpleng profile para sa pangalang wala pang entry sa players
  function showGeneric(name, from) {
    var t = teams[from - players.length];
    detail.style.setProperty("--c", t.color);
    detail.innerHTML =
      '<div class="d-pic">' + picHTML("", name.charAt(0), name) + '</div>' +
      '<div class="d-left">' +
        '<button type="button" class="chip back" data-t="' + from + '">← Back to ' + t.n + '</button>' +
        '<h2>' + name + '</h2>' +
        '<p class="school">' + t.n + '</p>' +
        '<p>Profile coming soon.</p>' +
      '</div>' +
      '<div class="d-right"></div>';
  }

  function showTeam(t) {
    detail.style.setProperty("--c", t.color);
    detail.innerHTML =
      '<div class="d-pic">' + picHTML(t.pic, t.code, t.n) + '</div>' +
      '<div class="d-left">' +
        '<h2>' + t.n + '</h2>' +
        '<p class="school">' + t.region + ' · ' + t.style + '</p>' +
        '<p>' + t.bio + '</p>' +
        '<ul class="facts">' +
          '<li><small>Region</small><b>' + t.region + '</b></li>' +
          '<li><small>Ace</small><b>' + t.ace + '</b></li>' +
          '<li><small>Players</small><b>' + t.key.length + '</b></li>' +
        '</ul>' +
      '</div>' +
      '<div class="d-right">' +
        '<h3>Players</h3>' +
        '<ul class="skills">' + t.key.map(function (name) {
          var i = findPlayer(name);
          return i > -1
            ? '<li><button type="button" class="chip" data-p="' + i + '">' + name + '</button></li>'
            : '<li><button type="button" class="chip" data-x="' + name + '">' + name + '</button></li>';
        }).join("") + '</ul>' +
        '<h3>Team rating</h3>' + barsHTML(t.stats) +
        '<p class="note">Ratings are my own fan opinion, not official.</p>' +
      '</div>';
  }

  // ----- click sa player / back button sa loob ng detail -----
  detail.addEventListener("click", function (e) {
    var b = e.target.closest(".chip");
    if (!b) return;
    if (b.dataset.p) {
      select(+b.dataset.p, false, currentTeam);
    } else if (b.dataset.x) {
      showGeneric(b.dataset.x, currentTeam);
    } else if (b.dataset.t) {
      select(+b.dataset.t, false);
    } else {
      return;
    }
    detail.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // ----- filters -----
  function applyFilter(f) {
    cards.forEach(function (c) {
      var groups = c.dataset.g.split(" ");
      if (f === "all") { c.hidden = groups.indexOf("team") > -1; }   // all = players lang
      else { c.hidden = groups.indexOf(f) === -1; }
    });
  }

  document.querySelectorAll(".filters button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filters button").forEach(function (x) { x.setAttribute("aria-pressed", x === btn); });
      applyFilter(btn.dataset.f);
    });
  });

  // ----- start -----
  applyFilter("all");
  select(0, false);
  document.getElementById("yr").textContent = new Date().getFullYear();
})();