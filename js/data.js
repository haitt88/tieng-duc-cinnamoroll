/**
 * Curriculum data — Schritte plus Neu A1.1
 * Lektion 1–7 fully implemented.
 */
const APP_DATA = {
  title: "Tiếng Đức A1 cùng Cinnamoroll",
  lektions: [
    {
      id: 1,
      title: "Guten Tag!",
      topic: "Chào hỏi & làm quen",
      intro: "Cùng Cinnamoroll học chào hỏi bằng tiếng Đức nhé!",
      unlocked: true,
      vocab: [
        {
          de: "Hallo!",
          vi: "Xin chào!",
          hint: "Dùng khi gặp bạn bè, thân mật",
          emoji: "👋",
          speak: "Hallo"
        },
        {
          de: "Guten Tag!",
          vi: "Chào (ban ngày)!",
          hint: "Chào lịch sự ban ngày",
          emoji: "☀️",
          speak: "Guten Tag"
        },
        {
          de: "Guten Morgen!",
          vi: "Chào buổi sáng!",
          hint: "Nói vào buổi sáng",
          emoji: "🌅",
          speak: "Guten Morgen"
        },
        {
          de: "Guten Abend!",
          vi: "Chào buổi tối!",
          hint: "Nói vào buổi tối",
          emoji: "🌆",
          speak: "Guten Abend"
        },
        {
          de: "Gute Nacht!",
          vi: "Chúc ngủ ngon!",
          hint: "Nói trước khi đi ngủ",
          emoji: "🌙",
          speak: "Gute Nacht"
        },
        {
          de: "Tschüss!",
          vi: "Tạm biệt!",
          hint: "Tạm biệt thân mật",
          emoji: "🙋",
          speak: "Tschüss"
        },
        {
          de: "Auf Wiedersehen!",
          vi: "Tạm biệt (lịch sự)!",
          hint: "Tạm biệt lịch sự",
          emoji: "🤝",
          speak: "Auf Wiedersehen"
        },
        {
          de: "Wie heißt du?",
          vi: "Bạn tên gì?",
          hint: "Hỏi tên bạn bè (thân mật)",
          emoji: "❓",
          speak: "Wie heißt du"
        },
        {
          de: "Ich heiße …",
          vi: "Mình tên là …",
          hint: "Giới thiệu tên mình",
          emoji: "😊",
          speak: "Ich heiße"
        },
        {
          de: "Danke!",
          vi: "Cảm ơn!",
          hint: "Nói khi muốn cảm ơn",
          emoji: "💖",
          speak: "Danke"
        },
        {
          de: "Bitte!",
          vi: "Không có gì! / Làm ơn!",
          hint: "Trả lời 'Danke' hoặc nhờ vả",
          emoji: "✨",
          speak: "Bitte"
        },
        {
          de: "Ja / Nein",
          vi: "Có / Không",
          hint: "Trả lời câu hỏi có-không",
          emoji: "👍",
          speak: "Ja"
        }
      ],
      practice: [
        { de: "Hallo!", vi: "Xin chào!", accept: ["hallo", "halo"] },
        { de: "Guten Tag!", vi: "Chào ban ngày!", accept: ["guten tag", "guten tag"] },
        { de: "Guten Morgen!", vi: "Chào buổi sáng!", accept: ["guten morgen"] },
        { de: "Guten Abend!", vi: "Chào buổi tối!", accept: ["guten abend"] },
        { de: "Gute Nacht!", vi: "Chúc ngủ ngon!", accept: ["gute nacht"] },
        { de: "Tschüss!", vi: "Tạm biệt!", accept: ["tschüss", "tschuss", "tchuess", "chus"] },
        { de: "Danke!", vi: "Cảm ơn!", accept: ["danke"] },
        { de: "Bitte!", vi: "Không có gì!", accept: ["bitte"] },
        { de: "Wie heißt du?", vi: "Bạn tên gì?", accept: ["wie heißt du", "wie heisst du", "wie heist du"] },
        { de: "Ich heiße Cinnamoroll.", vi: "Mình tên là Cinnamoroll.", accept: ["ich heiße cinnamoroll", "ich heisse cinnamoroll", "ich heise cinnamoroll", "ich heiße", "ich heisse"] }
      ],
      test: [
        {
          type: "meaning",
          question: "Hallo nghĩa là gì?",
          options: ["Xin chào!", "Tạm biệt!", "Cảm ơn!", "Chúc ngủ ngon!"],
          answer: 0
        },
        {
          type: "meaning",
          question: "Guten Morgen nghĩa là gì?",
          options: ["Chào buổi tối!", "Chào buổi sáng!", "Tạm biệt!", "Cảm ơn!"],
          answer: 1
        },
        {
          type: "pick-de",
          question: "Muốn nói «Cảm ơn!» thì nói thế nào?",
          options: ["Bitte!", "Danke!", "Hallo!", "Nein!"],
          answer: 1
        },
        {
          type: "meaning",
          question: "Tschüss nghĩa là gì?",
          options: ["Xin chào!", "Tạm biệt (thân mật)!", "Chúc ngủ ngon!", "Có!"],
          answer: 1
        },
        {
          type: "pick-de",
          question: "Muốn hỏi «Bạn tên gì?» (thân mật):",
          options: ["Wie heißt du?", "Guten Tag!", "Ich heiße …", "Auf Wiedersehen!"],
          answer: 0
        },
        {
          type: "meaning",
          question: "Gute Nacht nghĩa là gì?",
          options: ["Chào buổi sáng!", "Chúc ngủ ngon!", "Không có gì!", "Xin chào!"],
          answer: 1
        },
        {
          type: "pick-de",
          question: "«Không có gì!» / «Làm ơn!» là:",
          options: ["Danke!", "Ja!", "Bitte!", "Hallo!"],
          answer: 2
        },
        {
          type: "meaning",
          question: "Ich heiße … nghĩa là gì?",
          options: ["Bạn tên gì?", "Mình tên là …", "Tạm biệt!", "Chào ban ngày!"],
          answer: 1
        }
      ]
    },
    {
      id: 2,
      title: "Meine Familie",
      topic: "Gia đình & hỏi thăm",
      intro: "Cùng Cinnamoroll kể về gia đình và hỏi «Bạn khỏe không?» nhé!",
      unlocked: false,
      vocab: [
        {
          de: "die Familie",
          vi: "gia đình",
          hint: "Nói về người thân của mình",
          emoji: "👨‍👩‍👧‍👦",
          speak: "die Familie"
        },
        {
          de: "die Mutter / die Mama",
          vi: "mẹ / mẹ (thân mật)",
          hint: "Mama = cách gọi thân mật",
          emoji: "👩",
          speak: "die Mutter"
        },
        {
          de: "der Vater / der Papa",
          vi: "bố / bố (thân mật)",
          hint: "Papa = cách gọi thân mật",
          emoji: "👨",
          speak: "der Vater"
        },
        {
          de: "der Bruder",
          vi: "anh / em trai",
          hint: "Nam giới trong anh chị em",
          emoji: "👦",
          speak: "der Bruder"
        },
        {
          de: "die Schwester",
          vi: "chị / em gái",
          hint: "Nữ giới trong anh chị em",
          emoji: "👧",
          speak: "die Schwester"
        },
        {
          de: "die Oma / die Großmutter",
          vi: "bà",
          hint: "Oma = cách gọi thân mật",
          emoji: "👵",
          speak: "die Oma"
        },
        {
          de: "der Opa / der Großvater",
          vi: "ông",
          hint: "Opa = cách gọi thân mật",
          emoji: "👴",
          speak: "der Opa"
        },
        {
          de: "ich",
          vi: "tôi / mình",
          hint: "Đại từ ngôi thứ nhất",
          emoji: "😊",
          speak: "ich"
        },
        {
          de: "du",
          vi: "bạn (thân mật)",
          hint: "Dùng với bạn bè, người thân",
          emoji: "🤝",
          speak: "du"
        },
        {
          de: "Das ist …",
          vi: "Đây là …",
          hint: "Giới thiệu người: Das ist meine Mama.",
          emoji: "👉",
          speak: "Das ist"
        },
        {
          de: "meine / mein",
          vi: "… của tôi",
          hint: "meine Mama · mein Papa · mein Bruder",
          emoji: "💙",
          speak: "meine"
        },
        {
          de: "Wie geht’s?",
          vi: "Bạn khỏe không?",
          hint: "Hỏi thăm thân mật (Wie geht es?)",
          emoji: "💬",
          speak: "Wie geht's"
        },
        {
          de: "Gut, danke!",
          vi: "Khỏe, cảm ơn!",
          hint: "Trả lời khi được hỏi thăm",
          emoji: "😄",
          speak: "Gut, danke"
        },
        {
          de: "Und dir?",
          vi: "Còn bạn thì sao?",
          hint: "Hỏi lại người kia",
          emoji: "🔄",
          speak: "Und dir"
        },
        {
          de: "Sehr gut!",
          vi: "Rất khỏe!",
          hint: "Trả lời vui vẻ hơn «Gut»",
          emoji: "🌟",
          speak: "Sehr gut"
        },
        {
          de: "Wer ist das?",
          vi: "Đó là ai?",
          hint: "Hỏi về một người",
          emoji: "❓",
          speak: "Wer ist das"
        }
      ],
      practice: [
        {
          de: "die Mutter",
          vi: "mẹ",
          accept: ["die mutter", "mutter", "mama", "die mama"]
        },
        {
          de: "der Vater",
          vi: "bố",
          accept: ["der vater", "vater", "papa", "der papa"]
        },
        {
          de: "der Bruder",
          vi: "anh/em trai",
          accept: ["der bruder", "bruder"]
        },
        {
          de: "die Schwester",
          vi: "chị/em gái",
          accept: ["die schwester", "schwester"]
        },
        {
          de: "die Oma",
          vi: "bà",
          accept: ["die oma", "oma", "grossmutter", "großmutter", "die grossmutter"]
        },
        {
          de: "der Opa",
          vi: "ông",
          accept: ["der opa", "opa", "grossvater", "großvater", "der grossvater"]
        },
        {
          de: "Wie geht’s?",
          vi: "Bạn khỏe không?",
          accept: [
            "wie gehts",
            "wie geht's",
            "wie geht es",
            "wie geht es dir",
            "wie gehts dir"
          ]
        },
        {
          de: "Gut, danke!",
          vi: "Khỏe, cảm ơn!",
          accept: ["gut danke", "gut danke schön", "mir geht es gut", "gut"]
        },
        {
          de: "Und dir?",
          vi: "Còn bạn thì sao?",
          accept: ["und dir", "und dir so", "und ihnen"]
        },
        {
          de: "Das ist meine Familie.",
          vi: "Đây là gia đình mình.",
          accept: [
            "das ist meine familie",
            "das ist meine family",
            "das ist familie"
          ]
        },
        {
          de: "Das ist meine Mama.",
          vi: "Đây là mẹ mình.",
          accept: [
            "das ist meine mama",
            "das ist meine mutter",
            "das ist mama"
          ]
        },
        {
          de: "Das ist mein Papa.",
          vi: "Đây là bố mình.",
          accept: [
            "das ist mein papa",
            "das ist mein vater",
            "das ist papa"
          ]
        }
      ],
      test: [
        {
          type: "meaning",
          question: "die Mutter nghĩa là gì?",
          options: ["bố", "mẹ", "ông", "anh trai"],
          answer: 1
        },
        {
          type: "meaning",
          question: "der Bruder nghĩa là gì?",
          options: ["chị/em gái", "bà", "anh/em trai", "bố"],
          answer: 2
        },
        {
          type: "pick-de",
          question: "«bà» tiếng Đức là:",
          options: ["der Opa", "die Oma", "die Schwester", "der Vater"],
          answer: 1
        },
        {
          type: "meaning",
          question: "Wie geht’s? nghĩa là gì?",
          options: [
            "Bạn tên gì?",
            "Bạn khỏe không?",
            "Tạm biệt!",
            "Đây là ai?"
          ],
          answer: 1
        },
        {
          type: "pick-de",
          question: "Muốn nói «Khỏe, cảm ơn!»:",
          options: ["Und dir?", "Wer ist das?", "Gut, danke!", "Sehr schlecht!"],
          answer: 2
        },
        {
          type: "meaning",
          question: "Das ist meine Schwester. nghĩa là?",
          options: [
            "Đây là anh trai mình.",
            "Đây là chị/em gái mình.",
            "Đây là ông mình.",
            "Đây là bố mình."
          ],
          answer: 1
        },
        {
          type: "order",
          question: "Sắp xếp thành câu: «Đây là mẹ mình.»",
          words: ["meine", "Das", "Mama.", "ist"],
          answer: ["Das", "ist", "meine", "Mama."]
        },
        {
          type: "order",
          question: "Sắp xếp: hỏi «Bạn khỏe không?»",
          words: ["geht’s?", "Wie"],
          answer: ["Wie", "geht’s?"]
        },
        {
          type: "order",
          question: "Sắp xếp: «Đây là gia đình mình.»",
          words: ["ist", "Familie.", "Das", "meine"],
          answer: ["Das", "ist", "meine", "Familie."]
        },
        {
          type: "pick-de",
          question: "«Còn bạn thì sao?» là:",
          options: ["Und dir?", "Gut, danke!", "Wer ist das?", "Meine Mama"],
          answer: 0
        }
      ]
    },
    {
      id: 3,
      title: "Einkaufen",
      topic: "Mua sắm & đồ ăn",
      intro: "Cùng Cinnamoroll đi siêu thị mua đồ ngon nhé!",
      unlocked: false,
      vocab: [
        {
          de: "das Brot",
          vi: "bánh mì",
          hint: "Món ăn sáng phổ biến ở Đức",
          emoji: "🍞",
          speak: "das Brot"
        },
        {
          de: "die Milch",
          vi: "sữa",
          hint: "Thức uống màu trắng",
          emoji: "🥛",
          speak: "die Milch"
        },
        {
          de: "das Wasser",
          vi: "nước",
          hint: "Uống khi khát",
          emoji: "💧",
          speak: "das Wasser"
        },
        {
          de: "der Apfel",
          vi: "quả táo",
          hint: "Trái cây màu đỏ/xanh",
          emoji: "🍎",
          speak: "der Apfel"
        },
        {
          de: "die Banane",
          vi: "quả chuối",
          hint: "Trái cây màu vàng",
          emoji: "🍌",
          speak: "die Banane"
        },
        {
          de: "der Käse",
          vi: "phô mai / cheese",
          hint: "Thường ăn với bánh mì",
          emoji: "🧀",
          speak: "der Käse"
        },
        {
          de: "die Wurst",
          vi: "xúc xích",
          hint: "Món mặn phổ biến",
          emoji: "🌭",
          speak: "die Wurst"
        },
        {
          de: "der Saft",
          vi: "nước ép / nước trái cây",
          hint: "Ví dụ: Apfelsaft",
          emoji: "🧃",
          speak: "der Saft"
        },
        {
          de: "das Ei",
          vi: "trứng",
          hint: "Số nhiều: die Eier",
          emoji: "🥚",
          speak: "das Ei"
        },
        {
          de: "die Butter",
          vi: "bơ",
          hint: "Phết lên bánh mì",
          emoji: "🧈",
          speak: "die Butter"
        },
        {
          de: "Ich möchte …",
          vi: "Mình muốn …",
          hint: "Câu lịch sự khi mua đồ",
          emoji: "🛒",
          speak: "Ich möchte"
        },
        {
          de: "Bitte!",
          vi: "Làm ơn! / Đây ạ!",
          hint: "Dùng khi nhờ hoặc đưa đồ",
          emoji: "🙏",
          speak: "Bitte"
        },
        {
          de: "Danke!",
          vi: "Cảm ơn!",
          hint: "Nói sau khi nhận đồ",
          emoji: "💖",
          speak: "Danke"
        },
        {
          de: "Was kostet das?",
          vi: "Cái này giá bao nhiêu?",
          hint: "Hỏi giá khi mua sắm",
          emoji: "💶",
          speak: "Was kostet das"
        },
        {
          de: "Das macht … Euro.",
          vi: "Tổng là … euro.",
          hint: "Người bán nói tổng tiền",
          emoji: "🧾",
          speak: "Das macht Euro"
        },
        {
          de: "Haben Sie …?",
          vi: "Bạn có … không? (lịch sự)",
          hint: "Hỏi xem shop còn hàng không",
          emoji: "❓",
          speak: "Haben Sie"
        }
      ],
      practice: [
        {
          de: "das Brot",
          vi: "bánh mì",
          accept: ["das brot", "brot"]
        },
        {
          de: "die Milch",
          vi: "sữa",
          accept: ["die milch", "milch"]
        },
        {
          de: "das Wasser",
          vi: "nước",
          accept: ["das wasser", "wasser"]
        },
        {
          de: "der Apfel",
          vi: "quả táo",
          accept: ["der apfel", "apfel"]
        },
        {
          de: "die Banane",
          vi: "quả chuối",
          accept: ["die banane", "banane"]
        },
        {
          de: "der Käse",
          vi: "phô mai",
          accept: ["der kase", "der käse", "kase", "käse", "kaese"]
        },
        {
          de: "die Wurst",
          vi: "xúc xích",
          accept: ["die wurst", "wurst"]
        },
        {
          de: "Ich möchte Brot, bitte.",
          vi: "Mình muốn bánh mì, làm ơn.",
          accept: [
            "ich mochte brot bitte",
            "ich möchte brot bitte",
            "ich moechte brot bitte",
            "ich möchte brot",
            "ich mochte brot"
          ]
        },
        {
          de: "Ich möchte Milch, bitte.",
          vi: "Mình muốn sữa, làm ơn.",
          accept: [
            "ich mochte milch bitte",
            "ich möchte milch bitte",
            "ich moechte milch bitte",
            "ich möchte milch",
            "ich mochte milch"
          ]
        },
        {
          de: "Was kostet das?",
          vi: "Cái này giá bao nhiêu?",
          accept: ["was kostet das", "was kostet das bitte"]
        },
        {
          de: "Danke!",
          vi: "Cảm ơn!",
          accept: ["danke", "danke schön", "danke schon"]
        },
        {
          de: "Bitte!",
          vi: "Không có gì! / Làm ơn!",
          accept: ["bitte", "bitte schön", "bitte schon"]
        },
        {
          de: "Ich möchte einen Apfel.",
          vi: "Mình muốn một quả táo.",
          accept: [
            "ich mochte einen apfel",
            "ich möchte einen apfel",
            "ich moechte einen apfel",
            "ich möchte apfel",
            "ich mochte apfel"
          ]
        }
      ],
      test: [
        {
          type: "meaning",
          question: "das Brot nghĩa là gì?",
          options: ["sữa", "bánh mì", "nước", "phô mai"],
          answer: 1
        },
        {
          type: "pick-food",
          question: "Bé muốn mua «sữa». Chọn từ đúng:",
          options: ["das Wasser", "die Milch", "der Apfel", "die Wurst"],
          answer: 1
        },
        {
          type: "meaning",
          question: "der Käse nghĩa là gì?",
          options: ["xúc xích", "phô mai", "chuối", "trứng"],
          answer: 1
        },
        {
          type: "pick-de",
          question: "Muốn nói «Mình muốn …»:",
          options: ["Was kostet das?", "Ich möchte …", "Das macht …", "Danke!"],
          answer: 1
        },
        {
          type: "pick-food",
          question: "Chọn món là «quả táo»:",
          options: ["die Banane", "das Brot", "der Apfel", "die Butter"],
          answer: 2
        },
        {
          type: "meaning",
          question: "Was kostet das? nghĩa là gì?",
          options: [
            "Cảm ơn!",
            "Cái này giá bao nhiêu?",
            "Mình muốn …",
            "Không có gì!"
          ],
          answer: 1
        },
        {
          type: "fill",
          question: "Điền từ còn thiếu: Ich _______ Brot, bitte.",
          options: ["möchte", "kostet", "Familie", "heiße"],
          answer: 0,
          blankHint: "Ich ___ Brot, bitte."
        },
        {
          type: "fill",
          question: "Điền từ: Was _______ das?",
          options: ["möchte", "kostet", "geht’s", "heißt"],
          answer: 1,
          blankHint: "Was ___ das?"
        },
        {
          type: "order",
          question: "Sắp xếp: «Mình muốn sữa, làm ơn.»",
          words: ["bitte.", "möchte", "Ich", "Milch,"],
          answer: ["Ich", "möchte", "Milch,", "bitte."]
        },
        {
          type: "pick-food",
          question: "Cinnamoroll khát nước. Chọn đồ uống:",
          options: ["die Wurst", "der Käse", "das Wasser", "das Brot"],
          answer: 2
        }
      ]
    },
    {
      id: 4,
      title: "Meine Wohnung",
      topic: "Nhà cửa & nội thất",
      intro: "Cùng Cinnamoroll khám phá ngôi nhà xinh xắn nhé!",
      unlocked: false,
      vocab: [
        {
          de: "die Wohnung",
          vi: "căn hộ / nhà",
          hint: "Nơi mình sống",
          emoji: "🏠",
          speak: "die Wohnung"
        },
        {
          de: "das Zimmer",
          vi: "phòng",
          hint: "Một căn phòng trong nhà",
          emoji: "🚪",
          speak: "das Zimmer"
        },
        {
          de: "die Küche",
          vi: "nhà bếp",
          hint: "Nơi nấu ăn",
          emoji: "🍳",
          speak: "die Küche"
        },
        {
          de: "das Bad / das Badezimmer",
          vi: "phòng tắm",
          hint: "Nơi tắm rửa",
          emoji: "🛁",
          speak: "das Bad"
        },
        {
          de: "das Wohnzimmer",
          vi: "phòng khách",
          hint: "Phòng ngồi chơi, xem TV",
          emoji: "🛋️",
          speak: "das Wohnzimmer"
        },
        {
          de: "das Schlafzimmer",
          vi: "phòng ngủ",
          hint: "Nơi ngủ nghỉ",
          emoji: "🛏️",
          speak: "das Schlafzimmer"
        },
        {
          de: "der Tisch",
          vi: "cái bàn",
          hint: "Đồ nội thất để để đồ / ăn",
          emoji: "🪵",
          speak: "der Tisch"
        },
        {
          de: "der Stuhl",
          vi: "cái ghế",
          hint: "Đồ để ngồi",
          emoji: "🪑",
          speak: "der Stuhl"
        },
        {
          de: "das Bett",
          vi: "cái giường",
          hint: "Ở trong phòng ngủ",
          emoji: "🛌",
          speak: "das Bett"
        },
        {
          de: "der Schrank",
          vi: "cái tủ",
          hint: "Để quần áo hoặc đồ đạc",
          emoji: "🗄️",
          speak: "der Schrank"
        },
        {
          de: "das Fenster",
          vi: "cửa sổ",
          hint: "Nhìn ra ngoài",
          emoji: "🪟",
          speak: "das Fenster"
        },
        {
          de: "die Tür",
          vi: "cánh cửa",
          hint: "Ra vào phòng",
          emoji: "🚪",
          speak: "die Tür"
        },
        {
          de: "groß",
          vi: "to / lớn",
          hint: "Tính từ miêu tả kích thước",
          emoji: "📏",
          speak: "groß"
        },
        {
          de: "klein",
          vi: "nhỏ / bé",
          hint: "Đối lập với groß",
          emoji: "🔎",
          speak: "klein"
        },
        {
          de: "neu / alt",
          vi: "mới / cũ",
          hint: "Miêu tả tuổi của đồ vật",
          emoji: "✨",
          speak: "neu"
        },
        {
          de: "schön / gemütlich",
          vi: "đẹp / ấm cúng",
          hint: "Miêu tả cảm giác về nhà",
          emoji: "💖",
          speak: "schön"
        },
        {
          de: "Hier ist …",
          vi: "Đây là …",
          hint: "Chỉ một chỗ trong nhà",
          emoji: "👉",
          speak: "Hier ist"
        },
        {
          de: "Das Zimmer ist groß.",
          vi: "Phòng này thì to.",
          hint: "Mẫu câu: danh từ + ist + tính từ",
          emoji: "🏡",
          speak: "Das Zimmer ist groß"
        }
      ],
      practice: [
        {
          de: "die Küche",
          vi: "nhà bếp",
          accept: ["die kuche", "die küche", "kuche", "küche", "kueche"]
        },
        {
          de: "das Bad",
          vi: "phòng tắm",
          accept: ["das bad", "bad", "das badezimmer", "badezimmer"]
        },
        {
          de: "das Wohnzimmer",
          vi: "phòng khách",
          accept: ["das wohnzimmer", "wohnzimmer"]
        },
        {
          de: "das Schlafzimmer",
          vi: "phòng ngủ",
          accept: ["das schlafzimmer", "schlafzimmer"]
        },
        {
          de: "der Tisch",
          vi: "cái bàn",
          accept: ["der tisch", "tisch"]
        },
        {
          de: "der Stuhl",
          vi: "cái ghế",
          accept: ["der stuhl", "stuhl"]
        },
        {
          de: "das Bett",
          vi: "cái giường",
          accept: ["das bett", "bett"]
        },
        {
          de: "der Schrank",
          vi: "cái tủ",
          accept: ["der schrank", "schrank"]
        },
        {
          de: "groß",
          vi: "to / lớn",
          accept: ["groß", "gross", "gros"]
        },
        {
          de: "klein",
          vi: "nhỏ",
          accept: ["klein"]
        },
        {
          de: "Hier ist die Küche.",
          vi: "Đây là nhà bếp.",
          accept: [
            "hier ist die kuche",
            "hier ist die küche",
            "hier ist die kueche",
            "hier ist kuche",
            "hier ist küche"
          ]
        },
        {
          de: "Das Wohnzimmer ist schön.",
          vi: "Phòng khách thì đẹp.",
          accept: [
            "das wohnzimmer ist schon",
            "das wohnzimmer ist schön",
            "das wohnzimmer ist schoen",
            "wohnzimmer ist schön",
            "wohnzimmer ist schon"
          ]
        },
        {
          de: "Das Schlafzimmer ist gemütlich.",
          vi: "Phòng ngủ thì ấm cúng.",
          accept: [
            "das schlafzimmer ist gemutlich",
            "das schlafzimmer ist gemütlich",
            "das schlafzimmer ist gemuetlich",
            "schlafzimmer ist gemutlich",
            "schlafzimmer ist gemütlich"
          ]
        },
        {
          de: "Das Bett ist groß.",
          vi: "Giường thì to.",
          accept: [
            "das bett ist groß",
            "das bett ist gross",
            "bett ist groß",
            "bett ist gross"
          ]
        }
      ],
      test: [
        {
          type: "meaning",
          question: "die Küche nghĩa là gì?",
          options: ["phòng ngủ", "nhà bếp", "phòng tắm", "cái bàn"],
          answer: 1
        },
        {
          type: "match-room",
          question: "Ghép đúng: phòng nào có «das Bett»?",
          promptEmoji: "🛏️",
          options: [
            "das Wohnzimmer",
            "das Schlafzimmer",
            "die Küche",
            "das Bad"
          ],
          answer: 1
        },
        {
          type: "match-room",
          question: "Ghép đúng: «der Herd / nấu ăn» thuộc phòng nào?",
          promptEmoji: "🍳",
          options: [
            "das Bad",
            "die Küche",
            "das Schlafzimmer",
            "das Wohnzimmer"
          ],
          answer: 1
        },
        {
          type: "pick-de",
          question: "«cái ghế» tiếng Đức là:",
          options: ["der Tisch", "der Stuhl", "das Bett", "der Schrank"],
          answer: 1
        },
        {
          type: "meaning",
          question: "klein nghĩa là gì?",
          options: ["to / lớn", "nhỏ / bé", "mới", "đẹp"],
          answer: 1
        },
        {
          type: "match-room",
          question: "Ghép đúng: «das Sofa» thường ở phòng nào?",
          promptEmoji: "🛋️",
          options: [
            "das Wohnzimmer",
            "das Bad",
            "die Küche",
            "das Schlafzimmer"
          ],
          answer: 0
        },
        {
          type: "fill",
          question: "Điền tính từ: Das Zimmer ist _______. (to)",
          options: ["klein", "groß", "alt", "Bitte"],
          answer: 1,
          blankHint: "Das Zimmer ist ___."
        },
        {
          type: "pick-de",
          question: "«ấm cúng» là tính từ nào?",
          options: ["neu", "alt", "gemütlich", "Wasser"],
          answer: 2
        },
        {
          type: "order",
          question: "Sắp xếp: «Đây là phòng khách.»",
          words: ["Wohnzimmer.", "ist", "Hier", "das"],
          answer: ["Hier", "ist", "das", "Wohnzimmer."]
        },
        {
          type: "meaning",
          question: "Das Bad nghĩa là gì?",
          options: ["phòng khách", "phòng tắm", "cái tủ", "cửa sổ"],
          answer: 1
        }
      ]
    },
    {
      id: 5,
      title: "Mein Tag",
      topic: "Ngày của mình & thói quen",
      intro: "Cùng Cinnamoroll kể một ngày của bé nhé!",
      unlocked: false,
      vocab: [
        {
          de: "der Tag",
          vi: "ngày / một ngày",
          hint: "Ví dụ: Mein Tag = ngày của mình",
          emoji: "📅",
          speak: "der Tag"
        },
        {
          de: "der Morgen",
          vi: "buổi sáng",
          hint: "Phần đầu ngày",
          emoji: "🌅",
          speak: "der Morgen"
        },
        {
          de: "der Mittag",
          vi: "buổi trưa",
          hint: "Giữa ngày, lúc ăn trưa",
          emoji: "🕛",
          speak: "der Mittag"
        },
        {
          de: "der Nachmittag",
          vi: "buổi chiều",
          hint: "Sau bữa trưa đến chiều tối",
          emoji: "🌤️",
          speak: "der Nachmittag"
        },
        {
          de: "der Abend",
          vi: "buổi tối",
          hint: "Trước khi đi ngủ",
          emoji: "🌆",
          speak: "der Abend"
        },
        {
          de: "die Nacht",
          vi: "ban đêm",
          hint: "Lúc ngủ",
          emoji: "🌙",
          speak: "die Nacht"
        },
        {
          de: "aufstehen",
          vi: "thức dậy / đứng dậy",
          hint: "Rời giường vào buổi sáng",
          emoji: "⏰",
          speak: "aufstehen"
        },
        {
          de: "frühstücken",
          vi: "ăn sáng",
          hint: "Bữa ăn đầu ngày",
          emoji: "🥐",
          speak: "frühstücken"
        },
        {
          de: "zur Schule gehen",
          vi: "đi học / đến trường",
          hint: "Hành động buổi sáng của học sinh",
          emoji: "🏫",
          speak: "zur Schule gehen"
        },
        {
          de: "lernen",
          vi: "học",
          hint: "Học bài ở lớp hoặc ở nhà",
          emoji: "📚",
          speak: "lernen"
        },
        {
          de: "spielen",
          vi: "chơi",
          hint: "Chơi với bạn hoặc đồ chơi",
          emoji: "🎮",
          speak: "spielen"
        },
        {
          de: "zu Mittag essen",
          vi: "ăn trưa",
          hint: "Bữa ăn giữa ngày",
          emoji: "🍽️",
          speak: "zu Mittag essen"
        },
        {
          de: "Hausaufgaben machen",
          vi: "làm bài tập về nhà",
          hint: "Bài tập sau giờ học",
          emoji: "✏️",
          speak: "Hausaufgaben machen"
        },
        {
          de: "fernsehen",
          vi: "xem TV",
          hint: "Xem ti vi",
          emoji: "📺",
          speak: "fernsehen"
        },
        {
          de: "schlafen gehen",
          vi: "đi ngủ",
          hint: "Kết thúc ngày",
          emoji: "😴",
          speak: "schlafen gehen"
        },
        {
          de: "Was machst du?",
          vi: "Bạn đang làm gì? / Bạn làm gì?",
          hint: "Hỏi về hoạt động",
          emoji: "❓",
          speak: "Was machst du"
        },
        {
          de: "Ich stehe um sieben Uhr auf.",
          vi: "Mình thức dậy lúc 7 giờ.",
          hint: "Mẫu: Ich + động từ + um … Uhr",
          emoji: "🕖",
          speak: "Ich stehe um sieben Uhr auf"
        },
        {
          de: "Zuerst … Dann …",
          vi: "Trước tiên … Rồi …",
          hint: "Nối các bước trong ngày",
          emoji: "1️⃣",
          speak: "Zuerst dann"
        }
      ],
      practice: [
        {
          de: "der Morgen",
          vi: "buổi sáng",
          accept: ["der morgen", "morgen"]
        },
        {
          de: "der Abend",
          vi: "buổi tối",
          accept: ["der abend", "abend"]
        },
        {
          de: "aufstehen",
          vi: "thức dậy",
          accept: ["aufstehen", "auf stehen"]
        },
        {
          de: "frühstücken",
          vi: "ăn sáng",
          accept: [
            "frühstücken",
            "fruhstücken",
            "fruehstuecken",
            "fruhstuecken"
          ]
        },
        {
          de: "lernen",
          vi: "học",
          accept: ["lernen"]
        },
        {
          de: "spielen",
          vi: "chơi",
          accept: ["spielen"]
        },
        {
          de: "fernsehen",
          vi: "xem TV",
          accept: ["fernsehen", "fern sehen"]
        },
        {
          de: "Was machst du?",
          vi: "Bạn đang làm gì?",
          accept: [
            "was machst du",
            "was machst du?",
            "was machst du denn"
          ]
        },
        {
          de: "Ich stehe auf.",
          vi: "Mình thức dậy.",
          accept: ["ich stehe auf", "ich stehe auf."]
        },
        {
          de: "Ich frühstücke.",
          vi: "Mình ăn sáng.",
          accept: [
            "ich frühstücke",
            "ich fruhstücke",
            "ich fruehstuecke",
            "ich fruhstuecke",
            "ich frühstücke."
          ]
        },
        {
          de: "Ich gehe zur Schule.",
          vi: "Mình đi học.",
          accept: [
            "ich gehe zur schule",
            "ich gehe zur schule.",
            "ich gehe in die schule"
          ]
        },
        {
          de: "Ich lerne.",
          vi: "Mình học.",
          accept: ["ich lerne", "ich lerne."]
        },
        {
          de: "Ich mache Hausaufgaben.",
          vi: "Mình làm bài tập.",
          accept: [
            "ich mache hausaufgaben",
            "ich mache hausaufgaben.",
            "ich mache die hausaufgaben"
          ]
        },
        {
          de: "Ich gehe schlafen.",
          vi: "Mình đi ngủ.",
          accept: ["ich gehe schlafen", "ich gehe schlafen."]
        }
      ],
      test: [
        {
          type: "meaning",
          question: "der Morgen nghĩa là gì?",
          options: ["buổi tối", "buổi sáng", "ban đêm", "buổi trưa"],
          answer: 1
        },
        {
          type: "pick-time",
          question: "Cinnamoroll vừa thức dậy. Đây là lúc nào trong ngày?",
          promptEmoji: "⏰",
          options: ["der Abend", "der Morgen", "die Nacht", "der Nachmittag"],
          answer: 1
        },
        {
          type: "pick-de",
          question: "«ăn sáng» tiếng Đức là:",
          options: ["spielen", "frühstücken", "fernsehen", "lernen"],
          answer: 1
        },
        {
          type: "meaning",
          question: "Was machst du? nghĩa là gì?",
          options: [
            "Bạn tên gì?",
            "Bạn đang làm gì?",
            "Bạn khỏe không?",
            "Chúc ngủ ngon!"
          ],
          answer: 1
        },
        {
          type: "pick-time",
          question: "Bé xem TV trước khi ngủ. Thường là lúc nào?",
          promptEmoji: "📺",
          options: ["der Morgen", "der Abend", "der Mittag", "aufstehen"],
          answer: 1
        },
        {
          type: "fill",
          question: "Điền động từ: Ich _______ auf. (thức dậy)",
          options: ["spiele", "stehe", "lerne", "gehe"],
          answer: 1,
          blankHint: "Ich ___ auf."
        },
        {
          type: "pick-de",
          question: "«làm bài tập về nhà» là:",
          options: [
            "zur Schule gehen",
            "Hausaufgaben machen",
            "zu Mittag essen",
            "schlafen gehen"
          ],
          answer: 1
        },
        {
          type: "fill",
          question: "Điền: Ich _______ zur Schule. (đi)",
          options: ["stehe", "gehe", "mache", "lerne"],
          answer: 1,
          blankHint: "Ich ___ zur Schule."
        },
        {
          type: "order",
          question: "Sắp xếp: «Mình thức dậy.»",
          words: ["auf.", "stehe", "Ich"],
          answer: ["Ich", "stehe", "auf."]
        },
        {
          type: "meaning",
          question: "schlafen gehen nghĩa là gì?",
          options: ["đi học", "ăn trưa", "đi ngủ", "chơi"],
          answer: 2
        }
      ]
    },
    {
      id: 6,
      title: "Freizeit",
      topic: "Sở thích & thời tiết",
      intro: "Cùng Cinnamoroll nói về sở thích và thời tiết nhé!",
      unlocked: false,
      vocab: [
        {
          de: "die Freizeit",
          vi: "thời gian rảnh",
          hint: "Lúc không học / không làm việc",
          emoji: "🎈",
          speak: "die Freizeit"
        },
        {
          de: "der Sport",
          vi: "thể thao",
          hint: "Chạy, bơi, đá bóng…",
          emoji: "🏅",
          speak: "der Sport"
        },
        {
          de: "die Musik",
          vi: "âm nhạc",
          hint: "Nghe nhạc hoặc chơi nhạc",
          emoji: "🎵",
          speak: "die Musik"
        },
        {
          de: "lesen",
          vi: "đọc sách",
          hint: "Đọc truyện / sách",
          emoji: "📖",
          speak: "lesen"
        },
        {
          de: "schwimmen",
          vi: "bơi",
          hint: "Hoạt động dưới nước",
          emoji: "🏊",
          speak: "schwimmen"
        },
        {
          de: "Fußball spielen",
          vi: "đá bóng",
          hint: "Môn thể thao phổ biến",
          emoji: "⚽",
          speak: "Fußball spielen"
        },
        {
          de: "tanzen",
          vi: "nhảy múa",
          hint: "Nhảy theo nhạc",
          emoji: "💃",
          speak: "tanzen"
        },
        {
          de: "malen",
          vi: "vẽ",
          hint: "Vẽ tranh, tô màu",
          emoji: "🎨",
          speak: "malen"
        },
        {
          de: "singen",
          vi: "hát",
          hint: "Hát bài hát",
          emoji: "🎤",
          speak: "singen"
        },
        {
          de: "wandern",
          vi: "đi bộ đường dài / leo núi nhẹ",
          hint: "Đi dạo ngoài trời, leo đồi",
          emoji: "🥾",
          speak: "wandern"
        },
        {
          de: "die Sonne",
          vi: "mặt trời",
          hint: "Trời nắng",
          emoji: "☀️",
          speak: "die Sonne"
        },
        {
          de: "der Regen",
          vi: "mưa",
          hint: "Trời mưa",
          emoji: "🌧️",
          speak: "der Regen"
        },
        {
          de: "der Wind",
          vi: "gió",
          hint: "Có gió thổi",
          emoji: "💨",
          speak: "der Wind"
        },
        {
          de: "der Schnee",
          vi: "tuyết",
          hint: "Trời có tuyết",
          emoji: "❄️",
          speak: "der Schnee"
        },
        {
          de: "warm / kalt",
          vi: "ấm / lạnh",
          hint: "Nói về nhiệt độ",
          emoji: "🌡️",
          speak: "warm"
        },
        {
          de: "schönes Wetter",
          vi: "thời tiết đẹp",
          hint: "Trời đẹp, dễ chịu",
          emoji: "🌈",
          speak: "schönes Wetter"
        },
        {
          de: "schlechtes Wetter",
          vi: "thời tiết xấu",
          hint: "Trời xấu, không đẹp",
          emoji: "☔",
          speak: "schlechtes Wetter"
        },
        {
          de: "Wie ist das Wetter?",
          vi: "Thời tiết thế nào?",
          hint: "Câu hỏi về thời tiết",
          emoji: "❓",
          speak: "Wie ist das Wetter"
        },
        {
          de: "Ich mag …",
          vi: "Mình thích …",
          hint: "Nói sở thích",
          emoji: "💖",
          speak: "Ich mag"
        },
        {
          de: "Ich spiele gern …",
          vi: "Mình thích chơi …",
          hint: "gern = thích / hay làm",
          emoji: "😊",
          speak: "Ich spiele gern"
        },
        {
          de: "In meiner Freizeit …",
          vi: "Trong thời gian rảnh …",
          hint: "Mở đầu kể sở thích",
          emoji: "✨",
          speak: "In meiner Freizeit"
        },
        {
          de: "Was machst du in deiner Freizeit?",
          vi: "Bạn làm gì lúc rảnh?",
          hint: "Hỏi sở thích của bạn",
          emoji: "🗣️",
          speak: "Was machst du in deiner Freizeit"
        }
      ],
      practice: [
        {
          de: "der Sport",
          vi: "thể thao",
          accept: ["der sport", "sport"]
        },
        {
          de: "die Musik",
          vi: "âm nhạc",
          accept: ["die musik", "musik"]
        },
        {
          de: "lesen",
          vi: "đọc sách",
          accept: ["lesen"]
        },
        {
          de: "schwimmen",
          vi: "bơi",
          accept: ["schwimmen"]
        },
        {
          de: "Fußball spielen",
          vi: "đá bóng",
          accept: [
            "fußball spielen",
            "fussball spielen",
            "fussballspielen",
            "fußballspielen",
            "fussball",
            "fußball"
          ]
        },
        {
          de: "tanzen",
          vi: "nhảy múa",
          accept: ["tanzen"]
        },
        {
          de: "malen",
          vi: "vẽ",
          accept: ["malen"]
        },
        {
          de: "singen",
          vi: "hát",
          accept: ["singen"]
        },
        {
          de: "wandern",
          vi: "đi bộ đường dài",
          accept: ["wandern"]
        },
        {
          de: "die Sonne",
          vi: "mặt trời",
          accept: ["die sonne", "sonne"]
        },
        {
          de: "der Regen",
          vi: "mưa",
          accept: ["der regen", "regen"]
        },
        {
          de: "Wie ist das Wetter?",
          vi: "Thời tiết thế nào?",
          accept: [
            "wie ist das wetter",
            "wie ist das wetter?",
            "wie ist wetter"
          ]
        },
        {
          de: "Es ist schönes Wetter.",
          vi: "Thời tiết đẹp.",
          accept: [
            "es ist schönes wetter",
            "es ist schones wetter",
            "es ist schoenes wetter",
            "schönes wetter",
            "schones wetter",
            "es ist schön"
          ]
        },
        {
          de: "Es ist schlechtes Wetter.",
          vi: "Thời tiết xấu.",
          accept: [
            "es ist schlechtes wetter",
            "schlechtes wetter",
            "es ist schlecht"
          ]
        },
        {
          de: "Ich mag Musik.",
          vi: "Mình thích nhạc.",
          accept: ["ich mag musik", "ich mag die musik", "ich mag musik."]
        },
        {
          de: "Ich spiele gern Fußball.",
          vi: "Mình thích đá bóng.",
          accept: [
            "ich spiele gern fußball",
            "ich spiele gern fussball",
            "ich spiele gerne fußball",
            "ich spiele gerne fussball",
            "ich spiele fußball",
            "ich spiele fussball"
          ]
        },
        {
          de: "In meiner Freizeit lese ich.",
          vi: "Lúc rảnh mình đọc sách.",
          accept: [
            "in meiner freizeit lese ich",
            "in meiner freizeit lese ich.",
            "in meiner freizeit lese ich gerne",
            "in meiner freizeit lese ich gern"
          ]
        },
        {
          de: "Ich schwimme gern.",
          vi: "Mình thích bơi.",
          accept: [
            "ich schwimme gern",
            "ich schwimme gerne",
            "ich schwimme gern.",
            "ich schwimme"
          ]
        },
        {
          de: "Ich wandere gern.",
          vi: "Mình thích đi bộ đường dài.",
          accept: [
            "ich wandere gern",
            "ich wandere gerne",
            "ich wandere gern.",
            "ich wandere"
          ]
        }
      ],
      test: [
        {
          type: "meaning",
          question: "die Freizeit nghĩa là gì?",
          options: ["thời tiết", "thời gian rảnh", "âm nhạc", "thể thao"],
          answer: 1
        },
        {
          type: "pick-hobby",
          question: "Cinnamoroll muốn đá bóng. Chọn sở thích đúng:",
          promptEmoji: "⚽",
          options: ["lesen", "Fußball spielen", "der Regen", "kalt"],
          answer: 1
        },
        {
          type: "pick-weather",
          question: "Trời có mặt trời. Chọn từ đúng:",
          promptEmoji: "☀️",
          options: ["der Regen", "die Sonne", "der Schnee", "tanzen"],
          answer: 1
        },
        {
          type: "pick-de",
          question: "Muốn nói «Mình thích …»:",
          options: ["Ich mag …", "Wie ist das Wetter?", "der Wind", "kalt"],
          answer: 0
        },
        {
          type: "meaning",
          question: "schwimmen nghĩa là gì?",
          options: ["hát", "vẽ", "bơi", "đọc sách"],
          answer: 2
        },
        {
          type: "pick-hobby",
          question: "Bé thích vẽ tranh. Chọn từ:",
          promptEmoji: "🎨",
          options: ["malen", "singen", "der Sport", "warm"],
          answer: 0
        },
        {
          type: "pick-weather",
          question: "Trời mưa. Chọn từ đúng:",
          promptEmoji: "🌧️",
          options: ["die Sonne", "der Regen", "lesen", "tanzen"],
          answer: 1
        },
        {
          type: "fill",
          question: "Điền: Ich _______ gern Fußball. (chơi)",
          options: ["mag", "spiele", "ist", "lese"],
          answer: 1,
          blankHint: "Ich ___ gern Fußball."
        },
        {
          type: "order",
          question: "Sắp xếp: «Mình thích nhạc.»",
          words: ["Musik.", "mag", "Ich"],
          answer: ["Ich", "mag", "Musik."]
        },
        {
          type: "meaning",
          question: "Wie ist das Wetter? nghĩa là gì?",
          options: [
            "Bạn làm gì lúc rảnh?",
            "Thời tiết thế nào?",
            "Mình thích …",
            "Thời gian rảnh"
          ],
          answer: 1
        },
        {
          type: "pick-hobby",
          question: "Cinnamoroll đi bộ ngoài trời. Chọn sở thích:",
          promptEmoji: "🥾",
          options: ["wandern", "singen", "der Schnee", "kalt"],
          answer: 0
        },
        {
          type: "pick-weather",
          question: "Trời xấu. Chọn cụm đúng:",
          promptEmoji: "☔",
          options: [
            "schönes Wetter",
            "schlechtes Wetter",
            "Fußball spielen",
            "malen"
          ],
          answer: 1
        }
      ]
    },
    {
      id: 7,
      title: "Lernen – ein Leben lang",
      topic: "Khả năng, mong muốn & quá khứ đơn giản",
      intro: "Cùng Cinnamoroll nói «mình có thể…», «mình muốn…» và «mình đã học…» nhé!",
      unlocked: false,
      vocab: [
        {
          de: "lernen",
          vi: "học",
          hint: "Học suốt đời: ein Leben lang",
          emoji: "📚",
          speak: "lernen"
        },
        {
          de: "können",
          vi: "có thể / biết làm",
          hint: "Nói về khả năng: Ich kann …",
          emoji: "💪",
          speak: "können"
        },
        {
          de: "wollen",
          vi: "muốn",
          hint: "Nói về mong muốn: Ich will …",
          emoji: "⭐",
          speak: "wollen"
        },
        {
          de: "verstehen",
          vi: "hiểu",
          hint: "Hiểu bài / hiểu câu",
          emoji: "💡",
          speak: "verstehen"
        },
        {
          de: "sprechen",
          vi: "nói",
          hint: "Nói một ngôn ngữ",
          emoji: "🗣️",
          speak: "sprechen"
        },
        {
          de: "schreiben",
          vi: "viết",
          hint: "Viết chữ / viết bài",
          emoji: "✍️",
          speak: "schreiben"
        },
        {
          de: "lesen",
          vi: "đọc",
          hint: "Đọc sách hoặc bài",
          emoji: "📖",
          speak: "lesen"
        },
        {
          de: "üben",
          vi: "luyện tập",
          hint: "Luyện lại cho giỏi hơn",
          emoji: "🔁",
          speak: "üben"
        },
        {
          de: "die Sprache",
          vi: "ngôn ngữ",
          hint: "Ví dụ: Deutsch, Englisch",
          emoji: "🌍",
          speak: "die Sprache"
        },
        {
          de: "das Buch",
          vi: "quyển sách",
          hint: "Dùng để học và đọc",
          emoji: "📕",
          speak: "das Buch"
        },
        {
          de: "die Schule",
          vi: "trường học",
          hint: "Nơi bé đi học",
          emoji: "🏫",
          speak: "die Schule"
        },
        {
          de: "die Hausaufgabe",
          vi: "bài tập về nhà",
          hint: "Bài làm sau giờ học",
          emoji: "📝",
          speak: "die Hausaufgabe"
        },
        {
          de: "Was kannst du?",
          vi: "Bạn có thể làm gì?",
          hint: "Hỏi về khả năng",
          emoji: "❓",
          speak: "Was kannst du"
        },
        {
          de: "Was willst du?",
          vi: "Bạn muốn gì?",
          hint: "Hỏi về mong muốn",
          emoji: "❔",
          speak: "Was willst du"
        },
        {
          de: "Ich kann …",
          vi: "Mình có thể …",
          hint: "können → ich kann",
          emoji: "✨",
          speak: "Ich kann"
        },
        {
          de: "Ich will …",
          vi: "Mình muốn …",
          hint: "wollen → ich will",
          emoji: "🎯",
          speak: "Ich will"
        },
        {
          de: "Ich habe … gelernt.",
          vi: "Mình đã học …",
          hint: "Perfekt: haben + Partizip (gelernt)",
          emoji: "🎓",
          speak: "Ich habe gelernt"
        },
        {
          de: "Ich habe … gemacht.",
          vi: "Mình đã làm …",
          hint: "Perfekt với gemacht",
          emoji: "✅",
          speak: "Ich habe gemacht"
        },
        {
          de: "Ich habe … geübt.",
          vi: "Mình đã luyện …",
          hint: "Perfekt với geübt",
          emoji: "💪",
          speak: "Ich habe geübt"
        },
        {
          de: "ein Leben lang",
          vi: "suốt đời / cả đời",
          hint: "Lernen – ein Leben lang",
          emoji: "🌈",
          speak: "ein Leben lang"
        }
      ],
      practice: [
        {
          de: "können",
          vi: "có thể",
          accept: ["können", "konnen", "koennen"]
        },
        {
          de: "wollen",
          vi: "muốn",
          accept: ["wollen"]
        },
        {
          de: "verstehen",
          vi: "hiểu",
          accept: ["verstehen"]
        },
        {
          de: "sprechen",
          vi: "nói",
          accept: ["sprechen"]
        },
        {
          de: "schreiben",
          vi: "viết",
          accept: ["schreiben"]
        },
        {
          de: "üben",
          vi: "luyện tập",
          accept: ["üben", "uben", "ueben"]
        },
        {
          de: "Was kannst du?",
          vi: "Bạn có thể làm gì?",
          accept: [
            "was kannst du",
            "was kannst du?",
            "was kannst du denn"
          ]
        },
        {
          de: "Was willst du?",
          vi: "Bạn muốn gì?",
          accept: ["was willst du", "was willst du?", "was willst du denn"]
        },
        {
          de: "Ich kann Deutsch sprechen.",
          vi: "Mình có thể nói tiếng Đức.",
          accept: [
            "ich kann deutsch sprechen",
            "ich kann deutsch sprechen.",
            "ich kann deutsch",
            "ich kann sprechen"
          ]
        },
        {
          de: "Ich kann lesen.",
          vi: "Mình có thể đọc.",
          accept: ["ich kann lesen", "ich kann lesen."]
        },
        {
          de: "Ich will lernen.",
          vi: "Mình muốn học.",
          accept: ["ich will lernen", "ich will lernen.", "ich will"]
        },
        {
          de: "Ich will Deutsch lernen.",
          vi: "Mình muốn học tiếng Đức.",
          accept: [
            "ich will deutsch lernen",
            "ich will deutsch lernen.",
            "ich will deutsch"
          ]
        },
        {
          de: "Ich habe gelernt.",
          vi: "Mình đã học.",
          accept: ["ich habe gelernt", "ich habe gelernt.", "ich habe gelern"]
        },
        {
          de: "Ich habe Deutsch gelernt.",
          vi: "Mình đã học tiếng Đức.",
          accept: [
            "ich habe deutsch gelernt",
            "ich habe deutsch gelernt.",
            "ich habe gelernt"
          ]
        },
        {
          de: "Ich habe Hausaufgaben gemacht.",
          vi: "Mình đã làm bài tập.",
          accept: [
            "ich habe hausaufgaben gemacht",
            "ich habe hausaufgaben gemacht.",
            "ich habe die hausaufgaben gemacht",
            "ich habe gemacht"
          ]
        },
        {
          de: "Ich habe geübt.",
          vi: "Mình đã luyện tập.",
          accept: [
            "ich habe geübt",
            "ich habe geubt",
            "ich habe geuebt",
            "ich habe geübt."
          ]
        },
        {
          de: "Ich kann gut schreiben.",
          vi: "Mình có thể viết giỏi.",
          accept: [
            "ich kann gut schreiben",
            "ich kann gut schreiben.",
            "ich kann schreiben"
          ]
        }
      ],
      test: [
        {
          type: "meaning",
          question: "können nghĩa là gì?",
          options: ["muốn", "có thể / biết làm", "đã học", "viết"],
          answer: 1
        },
        {
          type: "pick-modal",
          question: "Muốn nói «Mình có thể …» chọn đúng:",
          promptEmoji: "💪",
          options: ["Ich will …", "Ich kann …", "Ich habe …", "Ich mag …"],
          answer: 1
        },
        {
          type: "meaning",
          question: "wollen nghĩa là gì?",
          options: ["có thể", "muốn", "hiểu", "đọc"],
          answer: 1
        },
        {
          type: "pick-modal",
          question: "Muốn nói «Mình muốn …» chọn đúng:",
          promptEmoji: "⭐",
          options: ["Ich kann …", "Ich will …", "Ich habe gelernt.", "üben"],
          answer: 1
        },
        {
          type: "pick-perfect",
          question: "«Mình đã học …» là dạng Perfekt nào?",
          promptEmoji: "🎓",
          options: [
            "Ich kann lernen.",
            "Ich will lernen.",
            "Ich habe … gelernt.",
            "Ich lerne …"
          ],
          answer: 2
        },
        {
          type: "fill",
          question: "Điền: Ich _______ Deutsch sprechen. (có thể)",
          options: ["will", "kann", "habe", "mag"],
          answer: 1,
          blankHint: "Ich ___ Deutsch sprechen."
        },
        {
          type: "fill",
          question: "Điền: Ich _______ lernen. (muốn)",
          options: ["kann", "will", "habe", "bin"],
          answer: 1,
          blankHint: "Ich ___ lernen."
        },
        {
          type: "pick-de",
          question: "«Mình đã làm bài tập.» chọn câu đúng:",
          options: [
            "Ich will Hausaufgaben.",
            "Ich habe Hausaufgaben gemacht.",
            "Ich kann Hausaufgaben.",
            "Ich mag Hausaufgaben."
          ],
          answer: 1
        },
        {
          type: "order",
          question: "Sắp xếp: «Mình có thể đọc.»",
          words: ["lesen.", "kann", "Ich"],
          answer: ["Ich", "kann", "lesen."]
        },
        {
          type: "order",
          question: "Sắp xếp: «Mình đã học.»",
          words: ["gelernt.", "habe", "Ich"],
          answer: ["Ich", "habe", "gelernt."]
        },
        {
          type: "meaning",
          question: "Was kannst du? nghĩa là gì?",
          options: [
            "Bạn muốn gì?",
            "Bạn có thể làm gì?",
            "Bạn tên gì?",
            "Bạn khỏe không?"
          ],
          answer: 1
        },
        {
          type: "pick-perfect",
          question: "Partizip của «machen» trong Perfekt là:",
          promptEmoji: "✅",
          options: ["macht", "gemacht", "machen", "gemacht haben"],
          answer: 1
        }
      ]
    }
  ]
};
