/*
  The Bootcamp Bookstall: all the content for the site lives in this one file.

  To change a book, edit its entry below and save. No build step is needed.
    title, subtitle, authors, publisher, year, pages, isbn : the facts shown on the book's page
    short : the one or two sentence blurb shown in the grid
    long  : the longer description, one string per paragraph
    links : where to buy. Leave a store out if it does not stock the book.
    preview.googleId : the Google Books ID used for "Look inside"
    excerpt : link to a free sample chapter (PDF)
    publisherUrl : the publisher's own page for the book

  Topics: name is the heading on the page. nav is an optional shorter name for the bar at the top.

  Authors: the "authors" list near the end gives one link for each author's name on a book's page.
    url  : the page the name opens (the author's own site, ministry, church, college or publisher)
    kind : what sort of page it is
    at   : the name of that site, shown when someone hovers over the link
  To remove a link, delete that author's entry. The name then shows as plain text.

  Covers: each book has a large cover in the covers folder and a small one in covers/s,
  both named after the book's id, for example covers/the-cross-of-christ.jpg.
    cover, thumb : the two image files
    coverRatio   : width divided by height
    color, glow  : the spine colour and the light the cover throws, both taken from the cover
  If a cover is missing, the site draws a plain cloth cover with the title instead.

  Links last checked: 3 December 2026. Author links last checked: 4 December 2026.
*/
window.BOOKSTALL = {
  "site": {
    "title": "The Bootcamp Bookstall",
    "course": "GBC Summer Ministry Bootcamp",
    "church": "Grace Bible Church",
    "churchUrl": "https://gracebible.org.au/",
    "programUrl": "https://gracebible.org.au/bootcamp/",
    "linksChecked": "2026-12-03",
    "authorLinksChecked": "2026-12-04"
  },
  "stores": [
    {
      "id": "reformers",
      "name": "Reformers Bookshop",
      "about": "Reformed bookshop in Sydney"
    },
    {
      "id": "koorong",
      "name": "Koorong",
      "about": "Shops across Australia"
    },
    {
      "id": "matthias",
      "name": "Matthias Media",
      "about": "Direct from the publisher"
    },
    {
      "id": "goodbook",
      "name": "The Good Book Company",
      "about": "Direct from the publisher"
    },
    {
      "id": "wandering",
      "name": "The Wandering Bookseller",
      "about": "Australian Christian bookshop, online"
    },
    {
      "id": "amazon",
      "name": "Amazon Australia",
      "about": ""
    }
  ],
  "courseText": {
    "book": "how-to-read-the-bible-for-all-its-worth",
    "readings": [
      {
        "date": "2027-01-05",
        "chapters": "Chapters 1, 3 and 4",
        "about": "Why the Bible needs interpreting, and how to read the Epistles"
      },
      {
        "date": "2027-01-12",
        "chapters": "Chapters 5, 6 and 7",
        "about": "Old Testament narrative, Acts and the Gospels"
      },
      {
        "date": "2027-01-19",
        "chapters": "Chapters 11, 12 and 13",
        "about": "The Psalms, Wisdom and Revelation"
      }
    ]
  },
  "topics": [
    {
      "id": "hermeneutics",
      "name": "Hermeneutics",
      "cloth": "#c5533f",
      "intro": "How to read the Bible carefully and teach it faithfully. The shelf runs from short introductions through to seminary textbooks.",
      "program": [
        {
          "when": "Tue 5 Jan",
          "what": "Reading and Understanding the Old Testament"
        },
        {
          "when": "Tue 12 Jan",
          "what": "Reading and Understanding the New Testament"
        },
        {
          "when": "Thu 7 and 14 Jan",
          "what": "Working on a passage, exposition and workshops"
        }
      ]
    },
    {
      "id": "path-to-ministry",
      "name": "Path to Ministry",
      "cloth": "#3f9c82",
      "intro": "For anyone weighing up pastoral or full-time ministry, and for those already in it.",
      "program": [
        {
          "when": "Thu 21 Jan",
          "what": "Sensing the Call and Responding to the Call"
        }
      ]
    },
    {
      "id": "bible-reading",
      "name": "Bible Reading",
      "cloth": "#dba743",
      "intro": "Simple tools for opening the Bible with one other person.",
      "program": [
        {
          "when": "Thu 7 and 14 Jan",
          "what": "One-to-one Bible Reading workshop with Ben Shannon"
        },
        {
          "when": "Tue 19 Jan",
          "what": "Reading the Bible with a Not-yet-Christian"
        }
      ]
    },
    {
      "id": "leadership",
      "name": "Leadership",
      "cloth": "#5f99c7",
      "intro": "Leading people well and shaping the ministry of a church."
    },
    {
      "id": "relationships",
      "name": "Relationships",
      "cloth": "#c4607f",
      "intro": "Friendship, singleness, dating and marriage."
    },
    {
      "id": "older-people",
      "name": "Older People",
      "cloth": "#8c86d2",
      "intro": "Following Jesus through the later decades of life."
    },
    {
      "id": "systematic-theology",
      "name": "Basic Systematic Theology",
      "nav": "Theology",
      "cloth": "#2fa2b6",
      "intro": "What Christians believe, set out one doctrine at a time."
    },
    {
      "id": "missions",
      "name": "Missions",
      "cloth": "#e2713a",
      "intro": "What the church is sent to do, and how a local church takes part.",
      "program": [
        {
          "when": "Thu 21 Jan",
          "what": "Mission"
        }
      ]
    }
  ],
  "program": [
    {
      "date": "2027-01-05",
      "sessions": [
        "Reading and Understanding the Old Testament",
        "Introduction to Biblical Theology",
        "Reading groups"
      ],
      "topics": [
        "hermeneutics"
      ]
    },
    {
      "date": "2027-01-07",
      "sessions": [
        "Getting Started with an Old Testament Passage by Hand",
        "Exposition of the Old Testament Passage",
        "Workshop rotation"
      ],
      "topics": [
        "hermeneutics",
        "bible-reading"
      ]
    },
    {
      "date": "2027-01-12",
      "sessions": [
        "Reading and Understanding the New Testament",
        "Bible Translations",
        "Bible Tools",
        "Reading groups"
      ],
      "topics": [
        "hermeneutics"
      ]
    },
    {
      "date": "2027-01-14",
      "sessions": [
        "Getting Started with a New Testament Passage in Logos",
        "Exposition of the New Testament Passage",
        "Workshop rotation"
      ],
      "topics": [
        "hermeneutics",
        "bible-reading"
      ]
    },
    {
      "date": "2027-01-19",
      "sessions": [
        "Vision and Mission of the Grace Bible Church Network",
        "Reading the Bible with a Not-yet-Christian",
        "Round table: diet and genres",
        "Reading groups"
      ],
      "topics": [
        "bible-reading",
        "hermeneutics"
      ]
    },
    {
      "date": "2027-01-21",
      "sessions": [
        "Sensing the Call",
        "Responding to the Call",
        "Mission",
        "Q&A panel"
      ],
      "topics": [
        "path-to-ministry",
        "missions"
      ]
    }
  ],
  "books": [
    {
      "id": "how-to-read-the-bible-for-all-its-worth",
      "topic": "course-text",
      "title": "How to Read the Bible for All Its Worth",
      "authors": [
        "Gordon D. Fee",
        "Douglas Stuart"
      ],
      "publisher": "Zondervan",
      "year": 2014,
      "edition": "Fourth edition",
      "firstPublished": 1981,
      "pages": 304,
      "isbn": "9780310517825",
      "spine": "How to Read the Bible for All Its Worth",
      "short": "The set text for the bootcamp. Fee and Stuart take the Bible one kind of writing at a time and show how each should be read.",
      "long": [
        "First published in 1981 and now in its fourth edition, this is the book many Bible colleges hand to first-year students. Its starting point is that the Bible is a library. A psalm is not a letter and a parable is not a law, so each has to be read on its own terms. After opening chapters on why interpretation is needed and how to choose a translation, the authors take the main kinds of writing in turn: Epistles, Old Testament narrative, Acts, the Gospels, parables, the Law, the Prophets, Psalms, Wisdom and Revelation.",
        "Every chapter puts the same two questions to a passage. What did it mean to the people who first heard it? And what does that mean for us now? Fee and Stuart are frank about where readers commonly go wrong, and they work through real examples so you can watch the method being used."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9780310517825-how-to-read-the-bible-for-all-its-worth-fourth-edition-fee-gordon-d",
        "koorong": "https://koorong.com/products/how-to-read-the-bible-for-all-its-worth-4th-edition-397976",
        "wandering": "https://wanderingbookseller.com.au/products/9780310517825-how-to-read-the-bible-for-all-its-worth",
        "amazon": "https://www.amazon.com.au/dp/0310517826"
      },
      "preview": {
        "googleId": "sGBtAgAAQBAJ",
        "embed": true
      },
      "publisherUrl": "https://zondervanacademic.com/products/how-to-read-the-bible-for-all-its-worth-4th",
      "cover": "covers/how-to-read-the-bible-for-all-its-worth.jpg",
      "thumb": "covers/s/how-to-read-the-bible-for-all-its-worth.jpg",
      "coverRatio": 0.6778,
      "color": "#c5c1c6",
      "glow": "#cdb07a"
    },
    {
      "id": "mastered-by-the-word",
      "topic": "hermeneutics",
      "title": "Mastered by the Word",
      "subtitle": "A Step-by-Step Guide to Understanding and Applying the Bible",
      "authors": [
        "Craig Hamilton"
      ],
      "publisher": "Matthias Media",
      "year": 2024,
      "pages": 216,
      "isbn": "9781922980229",
      "short": "A step-by-step method for working out what a Bible passage means, written for Bible study leaders, youth leaders and anyone else who teaches Scripture without having been to college.",
      "long": [
        "Churches expect their preachers to handle the Bible carefully, yet the people leading youth groups, kids’ talks and midweek Bible studies are often left to work it out for themselves. Craig Hamilton wrote this for them. It takes the process usually taught at Bible college, working out what a passage meant before deciding what it means for us, and breaks it into steps anyone can follow.",
        "The steps cover where the passage sits in the Bible’s story, its genre, its key words, any Old Testament quotations, the history behind it and the theology in it. After each one Hamilton shows his own working on a single passage, the account in Mark 5 of Jesus and the demon-possessed man, so by the end you have watched a whole study come together. Hamilton also wrote Wisdom in Leadership, which is on the Leadership shelf."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781922980229-mastered-by-the-word-a-step-by-step-guide-to-understanding-and-applying-the-bible-craig-hamilton",
        "koorong": "https://koorong.com/products/mastered-by-the-word-a-step-by-step-guide-to-understanding-and-applying-the-bible-660963",
        "matthias": "https://matthiasmedia.com.au/products/mastered-by-the-word",
        "wandering": "https://wanderingbookseller.com.au/products/9781922980229-mastered-by-the-word-a-step-by-step-guide-to-understanding-and-applying-the-bible",
        "amazon": "https://www.amazon.com.au/dp/1922980226"
      },
      "excerpt": "https://cdn.shopify.com/s/files/1/2773/2624/files/9781922980229-mastered-by-the-word-a-step-by-step-guide-to-understanding-and-applying-the-bible-craig-hamilton.pdf?v=1721890968",
      "cover": "covers/mastered-by-the-word.jpg",
      "thumb": "covers/s/mastered-by-the-word.jpg",
      "coverRatio": 0.6669,
      "color": "#d5d2ce",
      "glow": "#cdb07a"
    },
    {
      "id": "biblical-theology-in-the-life-of-the-church",
      "topic": "hermeneutics",
      "title": "Biblical Theology in the Life of the Church",
      "subtitle": "A Guide for Ministry",
      "authors": [
        "Michael Lawrence"
      ],
      "publisher": "Crossway",
      "series": "9Marks",
      "year": 2010,
      "pages": 240,
      "isbn": "9781433515088",
      "short": "Shows how the Bible’s one storyline should shape preaching, counselling, mission and the rest of church life. Written by a pastor for people doing ministry.",
      "long": [
        "Biblical theology is the discipline of reading each part of the Bible in light of the whole story, from creation to new creation. Michael Lawrence, a Baptist pastor, argues that it belongs in the toolkit of everyone who does ministry and not only in the seminary classroom. Without it, he says, we tend to lift verses out of the story and make them say whatever we need.",
        "The first section explains the tools: careful exegesis, the Bible’s covenants and turning points, and how doctrine is built from them. The second tells the Bible’s story five times over, following creation, fall, love, sacrifice and promise from Genesis to Revelation. The last section applies all this to sermons, Bible studies, counselling and missions, with worked case studies. It is part of the 9Marks series and sits somewhere between a popular book and a textbook."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781433515088-biblical-theology-in-the-life-of-the-church-a-guide-for-ministry-lawrence-michael",
        "amazon": "https://www.amazon.com.au/dp/1433515083"
      },
      "preview": {
        "googleId": "37x1Oh1b6xEC",
        "embed": true
      },
      "publisherUrl": "https://www.crossway.org/books/biblical-theology-in-the-life-of-the-church-tpb/",
      "cover": "covers/biblical-theology-in-the-life-of-the-church.jpg",
      "thumb": "covers/s/biblical-theology-in-the-life-of-the-church.jpg",
      "coverRatio": 0.6667,
      "color": "#8d4d3a",
      "glow": "#bc674e"
    },
    {
      "id": "40-questions-about-interpreting-the-bible",
      "topic": "hermeneutics",
      "title": "40 Questions About Interpreting the Bible",
      "authors": [
        "Robert L. Plummer"
      ],
      "publisher": "Kregel Academic",
      "series": "40 Questions",
      "year": 2021,
      "edition": "Second edition",
      "firstPublished": 2010,
      "pages": 368,
      "isbn": "9780825446665",
      "short": "Forty common questions about the Bible, each answered in a short chapter. Easy to read straight through or to dip into when a question comes up.",
      "long": [
        "Robert Plummer teaches New Testament at Southern Baptist Theological Seminary, and here he sets out to answer the questions people most often ask about the Bible. What is it? Who decided which books belong in it? Which translation is best? How should I read a proverb, a parable or a prophecy? Each question gets a chapter of a few pages, and each chapter closes with questions for reflection and suggestions for further reading.",
        "The forty questions fall into four groups: the text, canon and translation of the Bible; how to interpret it in general; how to handle its particular kinds of writing; and some issues in recent scholarly debate. Because the chapters stand alone, it works well as a reference to keep within reach. This second edition was revised and updated in 2021."
      ],
      "links": {
        "amazon": "https://www.amazon.com.au/dp/082544666X"
      },
      "preview": {
        "googleId": "eaEH7BdxnAcC",
        "embed": true,
        "note": "The preview shows the first edition."
      },
      "cover": "covers/40-questions-about-interpreting-the-bible.jpg",
      "thumb": "covers/s/40-questions-about-interpreting-the-bible.jpg",
      "coverRatio": 0.6471,
      "color": "#574c2b",
      "glow": "#bca04e"
    },
    {
      "id": "how-to-understand-and-apply-the-new-testament",
      "topic": "hermeneutics",
      "title": "How to Understand and Apply the New Testament",
      "subtitle": "Twelve Steps from Exegesis to Theology",
      "authors": [
        "Andrew David Naselli"
      ],
      "publisher": "P&R Publishing",
      "year": 2017,
      "pages": 432,
      "isbn": "9781629952482",
      "spine": "How to Understand and Apply the New Testament",
      "short": "A twelve-step path from the Greek text to a finished application, by a seminary lecturer who writes clearly. The companion to DeRouchie’s Old Testament volume.",
      "long": [
        "Andrew Naselli lays out the whole process of New Testament interpretation as twelve steps, one chapter each. The early steps deal with the text itself: its genre, the manuscripts behind it, translation, Greek grammar and tracing the flow of an argument. The middle steps look at historical and literary context and at word studies. The last four move outwards to theology, asking how a passage fits the whole Bible, how the church has read it, what doctrine it teaches and how it should be lived.",
        "This is a textbook, and some chapters assume or teach a little Greek. Naselli explains his terms and fills the pages with worked examples, so a keen reader without the language can still follow most of it. Each chapter ends with resources for going further. It was written as a pair with Jason DeRouchie’s book on the Old Testament, also on this shelf."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781629952482-how-to-understand-and-apply-the-new-testament-twelve-steps-from-exegesis-to-theology-naselli-andrew-david",
        "koorong": "https://koorong.com/products/how-to-understand-and-apply-the-new-testament-twelve-steps-from-exegesis-to-theology-475189",
        "amazon": "https://www.amazon.com.au/dp/1629952486"
      },
      "publisherUrl": "https://www.prpbooks.com/book/how-to-understand-and-apply-the-new-testament",
      "cover": "covers/how-to-understand-and-apply-the-new-testament.jpg",
      "thumb": "covers/s/how-to-understand-and-apply-the-new-testament.jpg",
      "coverRatio": 0.7,
      "color": "#a0a0a2",
      "glow": "#cdb07a"
    },
    {
      "id": "christ-from-beginning-to-end",
      "topic": "hermeneutics",
      "title": "Christ from Beginning to End",
      "subtitle": "How the Full Story of Scripture Reveals the Full Glory of Christ",
      "authors": [
        "Trent Hunter",
        "Stephen Wellum"
      ],
      "publisher": "Zondervan",
      "year": 2018,
      "pages": 288,
      "isbn": "9780310536543",
      "short": "Follows the Bible’s story covenant by covenant to show how every part of it leads to Jesus. A readable way into biblical theology.",
      "long": [
        "Plenty of Christians know the Bible’s famous stories without being sure how they join up. Trent Hunter, a pastor, and Stephen Wellum, a theologian, wrote this to show the connections. The opening chapters explain what the Bible is and how to read any passage in three widening circles: its immediate setting, its place in the unfolding story, and its place in the finished canon.",
        "The rest of the book walks through the story in order. It moves from creation and the fall to God’s covenants with Noah, Abraham, Israel and David, on to the prophets’ promise of a new covenant, and then to Christ, the church and the new creation. At each stage the authors stop to show how the passage points forward to Jesus without forcing the link. It is written for ordinary church members and puts into plain language ideas Wellum has argued at length in his academic work."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9780310536543-christ-from-beginning-to-end-how-the-full-story-of-scripture-reveals-the-full-glory-of-christ-hunter-trent-wellum-stephen",
        "amazon": "https://www.amazon.com.au/dp/0310536545"
      },
      "preview": {
        "googleId": "Q4koDwAAQBAJ",
        "embed": true
      },
      "publisherUrl": "https://zondervanacademic.com/products/christ-from-beginning-to-end",
      "cover": "covers/christ-from-beginning-to-end.jpg",
      "thumb": "covers/s/christ-from-beginning-to-end.jpg",
      "coverRatio": 0.6589,
      "color": "#902938",
      "glow": "#c94054"
    },
    {
      "id": "gospel-centred-hermeneutics",
      "topic": "hermeneutics",
      "title": "Gospel-Centred Hermeneutics",
      "subtitle": "Biblical-Theological Foundations and Principles",
      "authors": [
        "Graeme Goldsworthy"
      ],
      "publisher": "Apollos (IVP)",
      "year": 2006,
      "pages": 352,
      "isbn": "9781844741458",
      "short": "An Australian theologian’s case that the gospel is the key to reading all of Scripture. Demanding, and aimed at readers with some theology behind them.",
      "long": [
        "Graeme Goldsworthy taught for many years at Moore College in Sydney and is best known for short books such as Gospel and Kingdom. This is his full-length treatment of how the Bible should be interpreted. His claim is simple to state: the person and work of Christ are the centre of the Bible, so no part of it is rightly understood until it is read in relation to him.",
        "The book has three parts. The first sets out the foundations an evangelical brings to the Bible. The second surveys the ways the gospel has been pushed from the centre of interpretation, from the early church through the Enlightenment to habits found among evangelicals today. The third rebuilds a method with the gospel at its heart, drawing on biblical theology and typology. It is an academic work with philosophy and church history in it, best tackled after one of the introductions on this shelf."
      ],
      "note": "Published in the United States as Gospel-Centered Hermeneutics: Foundations and Principles of Evangelical Biblical Interpretation.",
      "links": {
        "reformers": "https://reformers.com.au/products/9781844741458-gospel-centred-hermeneutics-biblical-theological-foundations-and-principles-goldsworthy-graeme",
        "amazon": "https://www.amazon.com.au/dp/1844741451"
      },
      "preview": {
        "googleId": "224uDwAAQBAJ",
        "embed": true
      },
      "publisherUrl": "https://ivpbooks.com/gospel-centred-hermeneutics-pb",
      "cover": "covers/gospel-centred-hermeneutics.jpg",
      "thumb": "covers/s/gospel-centred-hermeneutics.jpg",
      "coverRatio": 0.6716,
      "color": "#642519",
      "glow": "#c76442"
    },
    {
      "id": "how-to-understand-and-apply-the-old-testament",
      "topic": "hermeneutics",
      "title": "How to Understand and Apply the Old Testament",
      "subtitle": "Twelve Steps from Exegesis to Theology",
      "authors": [
        "Jason S. DeRouchie"
      ],
      "publisher": "P&R Publishing",
      "year": 2017,
      "pages": 640,
      "isbn": "9781629952451",
      "spine": "How to Understand and Apply the Old Testament",
      "short": "Twelve steps for studying an Old Testament passage, from genre and grammar through to application. Long and thorough, with tracks for readers with and without Hebrew.",
      "long": [
        "Jason DeRouchie wants Christians to read the Old Testament as Christian Scripture and to do the hard work of reading it well. His twelve steps are grouped under five questions. What is the makeup of the passage? How is it communicated? Where does it fit? What does it mean? Why does it matter? Along the way he covers genre, structure, translation, grammar, word studies, historical and literary context, and then biblical, systematic and practical theology.",
        "At 640 pages this is the largest book on the hermeneutics shelf, and parts of it work directly with Hebrew. To keep it usable, sections are marked easy, moderate or challenging, so a reader with no Hebrew can stay on the easy track and still learn the method. Worked examples run right through it. It was written as a pair with Andrew Naselli’s New Testament volume."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781629952451-how-to-understand-and-apply-the-old-testament-twelve-steps-from-exegesis-to-theology-derouchie-jason-s",
        "koorong": "https://koorong.com/products/how-to-understand-and-apply-the-old-testament-twelve-steps-from-exegesis-to-theology-475188",
        "amazon": "https://www.amazon.com.au/dp/1629952451"
      },
      "publisherUrl": "https://www.prpbooks.com/book/how-to-understand-and-apply-the-old-testament",
      "cover": "covers/how-to-understand-and-apply-the-old-testament.jpg",
      "thumb": "covers/s/how-to-understand-and-apply-the-old-testament.jpg",
      "coverRatio": 0.7,
      "color": "#c5bbb7",
      "glow": "#cdb07a"
    },
    {
      "id": "grasping-gods-word",
      "topic": "hermeneutics",
      "title": "Grasping God’s Word",
      "subtitle": "A Hands-On Approach to Reading, Interpreting, and Applying the Bible",
      "authors": [
        "J. Scott Duvall",
        "J. Daniel Hays"
      ],
      "publisher": "Zondervan Academic",
      "year": 2020,
      "edition": "Fourth edition",
      "firstPublished": 2001,
      "pages": 592,
      "isbn": "9780310109174",
      "short": "A widely used college textbook that teaches Bible study as a journey from the original audience to today. Practical, with exercises in every chapter.",
      "long": [
        "Scott Duvall and Daniel Hays teach undergraduates, and it shows. They assume no background and start with the basics of careful reading: how to observe what is in a sentence, then a paragraph, then a whole passage. Their central picture is the Interpretive Journey. You begin in the town of the first readers, measure the river of differences between their situation and yours, cross a bridge of principle, check that principle against the rest of the Bible, and arrive at what the text asks of people now.",
        "Later sections cover context, word studies, translations and application, then take each kind of biblical writing in turn, New Testament first and Old Testament after. Every chapter finishes with assignments, which makes the book well suited to a study group or to working through with a friend. It is long, but the writing is easy-going and the examples stick."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9780310109174-grasping-gods-word-fourth-edition-j-scott-duvall-j-daniel-hays",
        "koorong": "https://koorong.com/products/grasping-gods-word-a-hands-on-approach-to-reading-interpreting-and-applying-the-bible-4th-edition-566257",
        "amazon": "https://www.amazon.com.au/dp/0310109175"
      },
      "preview": {
        "googleId": "SrfWDwAAQBAJ",
        "embed": true
      },
      "publisherUrl": "https://zondervanacademic.com/products/grasping-gods-word-1",
      "cover": "covers/grasping-gods-word.jpg",
      "thumb": "covers/s/grasping-gods-word.jpg",
      "coverRatio": 0.7993,
      "color": "#796c52",
      "glow": "#e1c770"
    },
    {
      "id": "reading-the-bible-for-a-change",
      "topic": "hermeneutics",
      "title": "Reading the Bible for a Change",
      "subtitle": "Understanding and Responding to God’s Word",
      "authors": [
        "Ray Lubeck"
      ],
      "publisher": "Wipf and Stock",
      "year": 2023,
      "edition": "Second edition",
      "firstPublished": 2005,
      "pages": 372,
      "isbn": "9781666765540",
      "short": "A classroom-tested guide that pays close attention to the Bible as literature, and keeps pressing the question of what to do with what you read.",
      "long": [
        "Ray Lubeck has taught the Bible to university and seminary students for more than thirty years, and this book is the course he has refined along the way. He cares about two things in equal measure. The first is reading well: taking each passage in its literary form and in the flow of the book it belongs to, and asking the questions that open it up. The second is responding, because in his view Bible reading that leaves the reader unchanged has stopped short.",
        "He works through the mistakes readers commonly make, how a divine author speaks through human ones, and how to tell which truths in a passage carry over to life now. Charts, stories and examples keep it moving. The second edition, published in 2023 under a slightly altered title, was heavily revised after years of classroom use."
      ],
      "links": {
        "amazon": "https://www.amazon.com.au/dp/1666765546"
      },
      "preview": {
        "googleId": "LGhMAwAAQBAJ",
        "embed": true,
        "note": "The preview shows the first edition."
      },
      "publisherUrl": "https://wipfandstock.com/9781666765540/reading-the-bible-for-a-change-second-edition/",
      "cover": "covers/reading-the-bible-for-a-change.jpg",
      "thumb": "covers/s/reading-the-bible-for-a-change.jpg",
      "coverRatio": 0.6256,
      "color": "#5abcb9",
      "glow": "#57bfbc"
    },
    {
      "id": "the-letter-and-spirit-of-biblical-interpretation",
      "topic": "hermeneutics",
      "title": "The Letter and Spirit of Biblical Interpretation",
      "subtitle": "From the Early Church to Modern Practice",
      "authors": [
        "Keith D. Stanglin"
      ],
      "publisher": "Baker Academic",
      "year": 2018,
      "pages": 288,
      "isbn": "9780801049682",
      "spine": "The Letter and Spirit of Biblical Interpretation",
      "short": "A history of how Christians have read the Bible, from the church fathers to the present, with an argument about what modern readers have lost.",
      "long": [
        "Most books on this shelf teach a method. This one tells the story of where our methods came from. Keith Stanglin, a historian of theology, surveys two thousand years of biblical interpretation: the earliest Christian writers, the later church fathers, the medieval schools, the Reformers and the rise of modern historical criticism, with examples of how figures such as Origen, Augustine, Aquinas, Luther and Calvin handled the text.",
        "His argument is that older interpreters held together two things that later drifted apart: the letter, meaning the historical sense of the words, and the spirit, meaning what the text teaches the church about Christ and the Christian life. Modern study has gained much on the first and neglected the second, and Stanglin proposes ways to recover the balance. It is an academic book, though a readable one, and useful background to debates that are still going."
      ],
      "links": {
        "koorong": "https://koorong.com/products/the-letter-and-spirit-of-biblical-interpretation-from-the-early-church-to-modern-practice-501782",
        "amazon": "https://www.amazon.com.au/dp/0801049687"
      },
      "preview": {
        "googleId": "MW9HDwAAQBAJ",
        "embed": true
      },
      "publisherUrl": "https://bakerpublishinggroup.com/products/9780801049682_the-letter-and-spirit-of-biblical-interpretation",
      "cover": "covers/the-letter-and-spirit-of-biblical-interpretation.jpg",
      "thumb": "covers/s/the-letter-and-spirit-of-biblical-interpretation.jpg",
      "coverRatio": 0.6667,
      "color": "#a7452f",
      "glow": "#c95940"
    },
    {
      "id": "exegetical-fallacies",
      "topic": "hermeneutics",
      "title": "Exegetical Fallacies",
      "authors": [
        "D. A. Carson",
        "Andrew David Naselli"
      ],
      "publisher": "Baker Academic",
      "year": 2026,
      "edition": "Third edition",
      "firstPublished": 1984,
      "pages": 208,
      "isbn": "9781540969224",
      "short": "A catalogue of the mistakes people make when they interpret the Bible, with real examples. Short, sharp and humbling.",
      "long": [
        "D. A. Carson first published this in 1984 as a field guide to bad arguments from the Bible, and it has been on reading lists ever since. He sorts the errors into families. Some are mistakes with words, such as deciding what a Greek word means from its roots or reading a later meaning back into it. Some are mistakes with grammar. Others are failures of logic, and others again come from assumptions an interpreter brings without noticing.",
        "The fallacies are illustrated from published sermons, commentaries and scholarly books. The point is to make readers careful, not suspicious of everything they hear. For this third edition, released in 2026, Andrew Naselli joined Carson to expand the book, add fallacies that were not in earlier editions and make it easier for beginners to follow. Some sections refer to Greek, though the logic can be followed without it."
      ],
      "note": "The third edition (2026) was revised and expanded with Andrew David Naselli.",
      "links": {
        "reformers": "https://reformers.com.au/products/9781540969224-exegetical-fallacies-third-edition-d-a-carson-andrew-david-naselli",
        "koorong": "https://koorong.com/products/exegetical-fallacies-3rd-edition-673186",
        "amazon": "https://www.amazon.com.au/dp/1540969223"
      },
      "preview": {
        "googleId": "gc-UEQAAQBAJ",
        "embed": true
      },
      "publisherUrl": "https://bakerpublishinggroup.com/products/9781540969224_exegetical-fallacies",
      "cover": "covers/exegetical-fallacies.jpg",
      "thumb": "covers/s/exegetical-fallacies.jpg",
      "coverRatio": 0.6475,
      "color": "#ebeae6",
      "glow": "#cdb07a"
    },
    {
      "id": "knowing-scripture",
      "topic": "hermeneutics",
      "title": "Knowing Scripture",
      "authors": [
        "R. C. Sproul"
      ],
      "publisher": "IVP",
      "year": 2016,
      "edition": "Expanded edition",
      "firstPublished": 1977,
      "pages": 152,
      "isbn": "9780830844685",
      "short": "Sproul’s short classic on how to study the Bible for yourself. Clear rules, memorable examples and no jargon left unexplained.",
      "long": [
        "R. C. Sproul had a gift for making hard things plain, and this may be the best example of it. He begins with why ordinary Christians should study the Bible at all, and deals with the worry that private reading leads everyone to a private meaning. From there he introduces the basic principles the Reformers insisted on: Scripture interprets Scripture, and each passage should be read in its plain, intended sense according to the kind of writing it is.",
        "The centre of the book is a set of practical rules, each explained in a page or two. Read historical narrative in light of direct teaching. Watch for the difference between a proverb and a law. Pay attention to the exact meaning of words. A chapter on culture asks which commands were tied to their time and which bind us still, and the last chapter recommends tools for study. First published in 1977, it is as good a starting point as it ever was."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9780830844685-knowing-scripture-sproul-r-c",
        "koorong": "https://koorong.com/products/knowing-scripture-expanded-edition-444024",
        "amazon": "https://www.amazon.com.au/dp/0830844686"
      },
      "preview": {
        "googleId": "IF7R7mNSbNsC",
        "embed": true,
        "note": "The preview shows the original 1977 edition."
      },
      "publisherUrl": "https://www.ivpress.com/knowing-scripture",
      "cover": "covers/knowing-scripture.jpg",
      "thumb": "covers/s/knowing-scripture.jpg",
      "coverRatio": 0.6667,
      "color": "#353932",
      "glow": "#cdb07a"
    },
    {
      "id": "read-this-first",
      "topic": "hermeneutics",
      "title": "Read This First",
      "subtitle": "A Simple Guide to Getting the Most from the Bible",
      "authors": [
        "Gary Millar"
      ],
      "publisher": "The Good Book Company",
      "year": 2022,
      "pages": 128,
      "isbn": "9781784986834",
      "short": "A friendly first book on reading the Bible, by Gary Millar of Queensland Theological College here in Brisbane. Ideal for a new Christian or anyone who has never found the habit.",
      "long": [
        "Gary Millar teaches at Queensland Theological College in Brisbane, so this one comes from close to home. He wrote it for people who would like to read the Bible and find it daunting, confusing or, if they are honest, a bit dull. Nothing is assumed. He explains why the Bible is worth the effort and what to expect when you open it.",
        "The chapters then build a handful of simple skills for getting the sense of a passage, seeing how it fits its surroundings and working out what difference it should make. Millar keeps the tone warm and the examples short, and the whole book can be read in a couple of sittings. If the rest of the hermeneutics shelf looks like too much, start here."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781784986834-read-this-first-a-simple-guide-to-getting-the-most-from-the-bible-gary-millar",
        "koorong": "https://koorong.com/products/read-this-first-a-simple-guide-to-getting-the-most-from-the-bible-604563",
        "goodbook": "https://www.thegoodbook.com.au/read-this-first",
        "wandering": "https://wanderingbookseller.com.au/products/9781784986834-read-this-first-a-simple-guide-to-getting-the-most-from-the-bible",
        "amazon": "https://www.amazon.com.au/dp/1784986836"
      },
      "preview": {
        "googleId": "PRFfEAAAQBAJ",
        "embed": true
      },
      "excerpt": "https://cdn.shopify.com/s/files/1/2773/2624/files/9781784986834-read-this-first-a-simple-guide-to-getting-the-most-from-the-bible-gary-millar.pdf?v=1629507344",
      "cover": "covers/read-this-first.jpg",
      "thumb": "covers/s/read-this-first.jpg",
      "coverRatio": 0.6515,
      "color": "#91c36c",
      "glow": "#91c669"
    },
    {
      "id": "preaching-christ-from-the-old-testament",
      "topic": "hermeneutics",
      "title": "Preaching Christ from the Old Testament",
      "subtitle": "A Contemporary Hermeneutical Method",
      "authors": [
        "Sidney Greidanus"
      ],
      "publisher": "Eerdmans",
      "year": 1999,
      "pages": 373,
      "isbn": "9780802844491",
      "spine": "Preaching Christ from the Old Testament",
      "short": "The standard textbook on how to preach Christ from an Old Testament passage without bending the passage. Sets out seven legitimate roads from the text to Jesus.",
      "long": [
        "Preachers who love the Old Testament face a problem. Preach the passage as it stands and the sermon could have been given in a synagogue. Jump straight to Jesus and the passage gets left behind. Sidney Greidanus, who taught preaching at Calvin Theological Seminary, wrote this to chart a way between the two.",
        "He starts with why Christian preaching must be about Christ and why the Old Testament must be preached, then gives two chapters to history, weighing the methods of the church fathers, Luther, Calvin and Spurgeon. The core of the book is his own approach: seven ways a passage can lead to Christ, including promise and fulfilment, typology, and themes that run the length of the Bible. A final section turns the method into ten steps from text to sermon and works through examples. It is a book for preachers and serious Bible teachers."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9780802844491-preaching-christ-from-the-old-testament-greidanus-sidney",
        "koorong": "https://koorong.com/products/preaching-christ-from-the-old-testament-134776",
        "amazon": "https://www.amazon.com.au/dp/0802844499"
      },
      "preview": {
        "googleId": "3Fi4EQAAQBAJ",
        "embed": true
      },
      "publisherUrl": "https://www.eerdmans.com/9780802844491/preaching-christ-from-the-old-testament/",
      "cover": "covers/preaching-christ-from-the-old-testament.jpg",
      "thumb": "covers/s/preaching-christ-from-the-old-testament.jpg",
      "coverRatio": 0.6756,
      "color": "#a4984c",
      "glow": "#2327e7"
    },
    {
      "id": "how-to-read-the-bible-better",
      "topic": "hermeneutics",
      "title": "How to Read the Bible Better",
      "authors": [
        "Richard Chin"
      ],
      "publisher": "Matthias Media",
      "year": 2021,
      "pages": 72,
      "isbn": "9781875245833",
      "short": "Seventy-two pages on reading the Bible well, from Richard Chin of AFES, the Australian university ministry. Small enough to give away and clear enough to use the same day.",
      "long": [
        "Richard Chin has spent years helping university students read the Bible, and he has boiled that experience down to a booklet you can finish over a coffee. It is honest about how people actually feel when they open the Bible, which may be excited, daunted or simply unsure where to begin.",
        "From there it gives a simple set of steps for making sense of a passage, warns about the traps readers most often fall into, and finishes with how to let what you have read change the way you live. It makes no attempt to cover everything. Think of it as the shortest path into the subject, and a good book to buy in bulk for a Bible study group or to pass on to a friend."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781875245833-how-to-read-the-bible-better-richard-chin",
        "koorong": "https://koorong.com/products/how-to-read-the-bible-better-590870",
        "matthias": "https://matthiasmedia.com.au/products/how-to-read-the-bible-better",
        "wandering": "https://wanderingbookseller.com.au/products/9781875245833-how-to-read-the-bible-better",
        "amazon": "https://www.amazon.com.au/dp/1875245839"
      },
      "excerpt": "https://cdn.shopify.com/s/files/1/2773/2624/files/9781875245833-how-to-read-the-bible-better-richard-chin.pdf?v=1625454702",
      "cover": "covers/how-to-read-the-bible-better.jpg",
      "thumb": "covers/s/how-to-read-the-bible-better.jpg",
      "coverRatio": 0.655,
      "color": "#e4deda",
      "glow": "#cdb07a"
    },
    {
      "id": "the-messiah-in-the-old-testament",
      "topic": "hermeneutics",
      "title": "The Messiah in the Old Testament",
      "authors": [
        "Walter C. Kaiser Jr."
      ],
      "publisher": "Zondervan",
      "series": "Studies in Old Testament Biblical Theology",
      "year": 1995,
      "pages": 256,
      "isbn": "9780310200307",
      "short": "Traces the promise of a coming Messiah through the Old Testament in the order it was given, from Genesis to the last of the prophets.",
      "long": [
        "Did the Old Testament writers know they were writing about a Messiah, or did Christians read him back into their words later? Walter Kaiser, a veteran Old Testament scholar, argues firmly for the first. In his view the promise was one unfolding plan that each generation of writers knowingly added to.",
        "He makes the case by going through the key texts in historical order: the first promises in Genesis and the rest of the Pentateuch, the era of Samuel and David, the Psalms, and then the prophets century by century down to Zechariah and Malachi. For each passage he looks at what it meant in its own setting and how it carried the promise forward. It is a study book and rewards having a Bible open beside it, but the writing is clear and the chapters can be taken one at a time."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9780310200307-the-messiah-in-the-old-testament-walter-kaiser",
        "koorong": "https://koorong.com/products/the-messiah-in-the-old-testament-studies-in-old-testament-biblical-theology-series-91017",
        "amazon": "https://www.amazon.com.au/dp/031020030X"
      },
      "preview": {
        "googleId": "Nh05l5tdW5UC",
        "embed": true
      },
      "publisherUrl": "https://zondervanacademic.com/products/the-messiah-in-the-old-testament",
      "cover": "covers/the-messiah-in-the-old-testament.jpg",
      "thumb": "covers/s/the-messiah-in-the-old-testament.jpg",
      "coverRatio": 0.6556,
      "color": "#514645",
      "glow": "#cdb07a"
    },
    {
      "id": "reading-the-gospels-wisely",
      "topic": "hermeneutics",
      "title": "Reading the Gospels Wisely",
      "subtitle": "A Narrative and Theological Introduction",
      "authors": [
        "Jonathan T. Pennington"
      ],
      "publisher": "Baker Academic",
      "year": 2012,
      "pages": 288,
      "isbn": "9780801039379",
      "short": "An introduction to Matthew, Mark, Luke and John as stories meant to be read whole. Explains what a Gospel is and how to read, teach and preach one.",
      "long": [
        "Evangelicals have often been more at home in Paul’s letters than in the Gospels. Jonathan Pennington, who teaches New Testament at Southern Baptist Theological Seminary, thinks that is a loss, and this book is his attempt to put it right. He begins with groundwork: what kind of writing a Gospel is, why the church was given four of them, and how history and theology belong together in them.",
        "The middle of the book teaches a way of reading. Because the Gospels are narratives, Pennington shows how to follow plot, character and setting within a single episode and then how each episode sits within the larger story the evangelist is telling. The final chapters deal with applying and preaching the Gospels and argue that they hold a central place in the whole Bible. It is written for students, so expect footnotes, but the style is lively."
      ],
      "links": {
        "amazon": "https://www.amazon.com.au/dp/0801039371"
      },
      "preview": {
        "googleId": "GirTSf0SDr8C",
        "embed": false
      },
      "publisherUrl": "https://bakerpublishinggroup.com/products/9780801039379_reading-the-gospels-wisely",
      "cover": "covers/reading-the-gospels-wisely.jpg",
      "thumb": "covers/s/reading-the-gospels-wisely.jpg",
      "coverRatio": 0.6667,
      "color": "#902a29",
      "glow": "#c94240"
    },
    {
      "id": "the-path-to-being-a-pastor",
      "topic": "path-to-ministry",
      "title": "The Path to Being a Pastor",
      "subtitle": "A Guide for the Aspiring",
      "authors": [
        "Bobby Jamieson"
      ],
      "publisher": "Crossway",
      "series": "9Marks",
      "year": 2021,
      "pages": 192,
      "isbn": "9781433576652",
      "short": "Practical advice for men who hope to become pastors, built on one change of wording: say “I aspire” in place of “I am called”.",
      "long": [
        "Bobby Jamieson noticed that young men heading for ministry tend to say they are called to be pastors. He suggests they say they aspire to be pastors, the word Paul uses in 1 Timothy 3. The difference matters. A call sounds settled and beyond question, while an aspiration is something a church can test, encourage and, if need be, redirect.",
        "With that in place, the book becomes a guide to the years between first wanting to be a pastor and being appointed as one. In a run of short chapters Jamieson covers growing in the character the Bible requires of elders, serving in a local church before leading one, learning to teach, study and training, marriage and family life, and what to look for in a first role. He draws on his own road into ministry at a Baptist church in Washington DC. It is written with American churches in view, though most of the advice travels well."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781433576652-path-to-being-a-pastor-the-bobby-jamieson",
        "koorong": "https://koorong.com/products/path-to-being-a-pastor-the-a-guide-for-the-aspiring-9marks-series-590789",
        "amazon": "https://www.amazon.com.au/dp/1433576651"
      },
      "preview": {
        "googleId": "0jE0EAAAQBAJ",
        "embed": true
      },
      "excerpt": "https://cdn.shopify.com/s/files/1/2773/2624/files/9781433576652-path-to-being-a-pastor-the-bobby-jamieson.pdf?v=1650281391",
      "publisherUrl": "https://www.crossway.org/books/the-path-to-being-a-pastor-tpb/",
      "cover": "covers/the-path-to-being-a-pastor.jpg",
      "thumb": "covers/s/the-path-to-being-a-pastor.jpg",
      "coverRatio": 0.6567,
      "color": "#e8e6d9",
      "glow": "#cfc581"
    },
    {
      "id": "do-you-feel-called-by-god",
      "topic": "path-to-ministry",
      "title": "Do You Feel Called by God?",
      "subtitle": "Rethinking the Call to Ministry",
      "authors": [
        "Michael Bennett"
      ],
      "publisher": "Matthias Media",
      "year": 2012,
      "pages": 145,
      "isbn": "9781921896989",
      "short": "An Australian minister argues that the Bible does not require a felt, inner call before entering ministry. Short, funny and freeing.",
      "long": [
        "When Michael Bennett was first heading towards ordained ministry, the question he dreaded was whether he felt called. He did not, at least not in the way people seemed to mean. Years later, having gone back through everything the Bible says about calling, he concluded that the expectation of a special inner call to ministry owes more to tradition than to Scripture.",
        "The book tells that story and lays out the evidence. Bennett shows that in the New Testament God’s call is overwhelmingly his call to belong to Christ and to live a holy life, a call that comes to every believer. Decisions about ministry are made on other grounds: desire, character, ability and the judgement of the church. He writes with humour and a good deal of autobiography, and the argument will help anyone weighing up ministry who has been waiting for a feeling that has not arrived."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781921896989-do-you-feel-called-by-god-rethinking-the-call-to-ministry-michael-bennett",
        "koorong": "https://koorong.com/products/do-you-feel-called-by-god-371745",
        "matthias": "https://matthiasmedia.com.au/products/do-you-feel-called-by-god",
        "wandering": "https://wanderingbookseller.com.au/products/9781921896989-do-you-feel-called-by-god-rethinking-the-call-to-ministry",
        "amazon": "https://www.amazon.com.au/dp/1921896981"
      },
      "cover": "covers/do-you-feel-called-by-god.jpg",
      "thumb": "covers/s/do-you-feel-called-by-god.jpg",
      "coverRatio": 0.6637,
      "color": "#fae319",
      "glow": "#e8d42b"
    },
    {
      "id": "dangerous-calling",
      "topic": "path-to-ministry",
      "title": "Dangerous Calling",
      "subtitle": "Confronting the Unique Challenges of Pastoral Ministry",
      "authors": [
        "Paul David Tripp"
      ],
      "publisher": "Crossway",
      "year": 2025,
      "edition": "Edition with study questions",
      "firstPublished": 2012,
      "pages": 240,
      "isbn": "9781433599224",
      "short": "A frank look at the hidden pressures of pastoral ministry, and at how a pastor’s own life with God can quietly dry up.",
      "long": [
        "Paul Tripp starts with his own story. Early in his ministry he was an angry man at home, and he could not see it until his wife made him look. From there he describes a pattern he has since met in pastors around the world: men who are capable, busy and respected, and whose own walk with God has gone cold.",
        "He puts part of the blame on a pastoral culture that treats ministry as knowledge and skill, and that leaves pastors cut off from the ordinary care of the church. The later chapters take up two particular dangers: losing a sense of awe before God, and coming to believe you have arrived. Tripp is writing to pastors, but elders and church members will learn from it what their leaders need from them. This edition adds study questions."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781433599224-dangerous-calling-confronting-the-unique-challenges-of-pastoral-ministry-with-study-questions-paul-david-tripp",
        "koorong": "https://koorong.com/products/dangerous-calling-confronting-the-unique-challenges-of-pastoral-ministry-with-study-questions-664264",
        "amazon": "https://www.amazon.com.au/dp/1433599228"
      },
      "preview": {
        "googleId": "1xJnEQAAQBAJ",
        "embed": true
      },
      "publisherUrl": "https://www.crossway.org/books/dangerous-calling-tpb-2/",
      "cover": "covers/dangerous-calling.jpg",
      "thumb": "covers/s/dangerous-calling.jpg",
      "coverRatio": 0.6466,
      "color": "#f4e0c7",
      "glow": "#e4af6c"
    },
    {
      "id": "lectures-to-my-students",
      "topic": "path-to-ministry",
      "title": "Lectures to My Students",
      "authors": [
        "C. H. Spurgeon"
      ],
      "publisher": "Banner of Truth",
      "year": 2008,
      "firstPublished": 1875,
      "pages": 911,
      "isbn": "9780851519661",
      "short": "Spurgeon’s Friday afternoon talks to the men training at his college. Wise, practical and far funnier than a Victorian book on preaching has any right to be.",
      "long": [
        "At the end of each week Charles Spurgeon gathered the students of his Pastors’ College in London and talked to them about the work ahead. He kept it informal on purpose, since they had already sat through a week of lectures. The talks were printed from 1875 onwards and preachers have been reading them ever since.",
        "The range is wide. Spurgeon covers the minister’s own spiritual life, how to know whether you should be in ministry, private prayer, choosing a text and building a sermon. He also gets down to the voice, posture and gesture, how to hold a congregation’s attention and how to speak without notes. One lecture, on the minister’s fainting fits, deals frankly with the depression he knew himself. This Banner of Truth hardback gathers the complete lectures in one volume of more than 900 pages. Nobody reads it straight through. Take a lecture at a time."
      ],
      "note": "Several publishers keep these lectures in print. The links go to the complete Banner of Truth hardback.",
      "links": {
        "reformers": "https://reformers.com.au/products/9780851519661-lectures-to-my-students-spurgeon-c-h",
        "koorong": "https://koorong.com/products/lectures-to-my-students-274492",
        "amazon": "https://www.amazon.com.au/dp/0851519660"
      },
      "preview": {
        "googleId": "dcn2p6UZ12kC",
        "embed": true,
        "note": "The preview shows a different printing of the same lectures."
      },
      "publisherUrl": "https://banneroftruth.org/uk/store/church-ministry/lectures-to-my-students/",
      "cover": "covers/lectures-to-my-students.jpg",
      "thumb": "covers/s/lectures-to-my-students.jpg",
      "coverRatio": 0.6322,
      "color": "#4b3727",
      "glow": "#cda87c"
    },
    {
      "id": "expositional-preaching",
      "topic": "path-to-ministry",
      "title": "Expositional Preaching",
      "subtitle": "How We Speak God’s Word Today",
      "authors": [
        "David Helm"
      ],
      "publisher": "Crossway",
      "series": "9Marks: Building Healthy Churches",
      "year": 2014,
      "pages": 128,
      "isbn": "9781433543135",
      "short": "What expositional preaching is and how to prepare it, in 128 pages. As useful for people who listen to sermons as for those who give them.",
      "long": [
        "David Helm helped found the Charles Simeon Trust, which trains preachers, and this small book packs in what he teaches there. His idea of expositional preaching is plain. The main point and the emphasis of the sermon should be taken from the Bible passage and not brought to it. The preacher’s job is to say what the text says.",
        "He opens with what goes wrong when a preacher starts with the audience and uses the Bible to support a message already decided. Then come three chapters on preparation. Exegesis asks what the passage meant to its first hearers. Theological reflection asks how it connects to the gospel and the rest of Scripture. The last chapter, Today, covers how to bring the message home to the people in front of you. It is part of the 9Marks Building Healthy Churches series, and a church member who reads it will know what to listen for on Sundays."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781433543135-9marks-expositional-preaching-how-we-speak-gods-word-today-helm-david",
        "koorong": "https://koorong.com/products/expositional-preaching-how-we-speak-gods-word-today-9marks-building-healthy-churches-series-402057",
        "wandering": "https://wanderingbookseller.com.au/products/9781433543135-expositional-preaching-how-we-speak-gods-word-today",
        "amazon": "https://www.amazon.com.au/dp/1433543133"
      },
      "preview": {
        "googleId": "uZVDAwAAQBAJ",
        "embed": true
      },
      "excerpt": "https://cdn.shopify.com/s/files/1/2773/2624/files/9781433543135-9marks-expositional-preaching-how-we-speak-gods-word-today-helm-david.pdf?v=1648862359",
      "publisherUrl": "https://www.crossway.org/books/expositional-preaching-case/",
      "cover": "covers/expositional-preaching.jpg",
      "thumb": "covers/s/expositional-preaching.jpg",
      "coverRatio": 0.7067,
      "color": "#fa9d1c",
      "glow": "#e89a2e"
    },
    {
      "id": "the-word-one-to-one-john",
      "topic": "bible-reading",
      "title": "The Word One to One: John, Book 1",
      "subtitle": "A Guided Read Through John’s Gospel, Chapter 1",
      "authors": [
        "William Taylor",
        "Richard Borgonon",
        "Rico Tice"
      ],
      "publisher": "10Publishing",
      "series": "The Word One to One",
      "year": 2021,
      "pages": 64,
      "isbn": "9781913896331",
      "spine": "The Word One to One: John",
      "short": "John chapter 1 laid out for reading with a friend who is not a Christian. The Bible text is on one page and simple notes are on the facing page.",
      "long": [
        "The Word One to One was made for a nervous Christian and a curious friend. You do not need to prepare or to know the answers, because everything is on the page in front of both of you. Each spread has the text of John’s Gospel on the left and short notes on the right, with background, questions and explanations to talk through together.",
        "Book 1 covers John chapter 1 in three sessions, which the series calls episodes, and introduces who Jesus is in John’s own words. The full series takes eleven booklets to go through the whole Gospel. You need two copies, one each. It goes naturally with the bootcamp workshop on one-to-one Bible reading."
      ],
      "note": "Each reading pair needs two copies, one for you and one for your friend.",
      "links": {
        "reformers": "https://reformers.com.au/products/9781913896331-word-one-to-one-book-1-john-chapter-1",
        "koorong": "https://koorong.com/products/a-guided-read-through-johns-gospel-chapter-1-01-in-the-word-one-to-one-series-595666",
        "wandering": "https://wanderingbookseller.com.au/products/9781913896331-word-one-to-one-book-1-john-chapter-1",
        "amazon": "https://www.amazon.com.au/dp/1913896331"
      },
      "excerpt": "https://cdn.shopify.com/s/files/1/2773/2624/files/9781913896331-word-one-to-one-book-1-john-chapter-1.pdf?v=1625115098",
      "publisherUrl": "https://uk.10ofthose.com/product/9781913896331/the-word-one-to-one-john-book-1-paperback",
      "cover": "covers/the-word-one-to-one-john.jpg",
      "thumb": "covers/s/the-word-one-to-one-john.jpg",
      "coverRatio": 0.7043,
      "color": "#13326b",
      "glow": "#2f6bda"
    },
    {
      "id": "the-word-one-to-one-acts",
      "topic": "bible-reading",
      "title": "The Word One to One: Acts, Book 1",
      "subtitle": "Acts Chapters 1 and 2",
      "authors": [
        "The Word One to One"
      ],
      "publisher": "10Publishing",
      "series": "The Word One to One",
      "year": 2024,
      "pages": 84,
      "isbn": "9781915705273",
      "spine": "The Word One to One: Acts",
      "short": "The same side-by-side format as the John series, applied to Acts. Book 1 covers Acts chapters 1 and 2.",
      "long": [
        "After John’s Gospel, the natural question is what happened next. The Word One to One team has produced a second series on Acts, using the layout that made the first so easy to use: Bible text on one page, notes and questions on the facing page, and nothing for either reader to prepare.",
        "Book 1 takes in Acts 1 and 2, from the risen Jesus’s last instructions and his ascension to the coming of the Holy Spirit at Pentecost and Peter’s first sermon. It suits a friend who has finished John and wants to keep going, and it works just as well for two Christians reading together. As with the John booklets, each person needs a copy."
      ],
      "note": "Each reading pair needs two copies, one for you and one for your friend.",
      "links": {
        "reformers": "https://reformers.com.au/products/9781915705273-word-one-to-one-the-acts-book-1",
        "wandering": "https://wanderingbookseller.com.au/products/9781915705273-word-one-to-one-acts-book-1"
      },
      "publisherUrl": "https://uk.10ofthose.com/product/9781915705273/the-word-one-to-one-acts-book-1-paperback",
      "cover": "covers/the-word-one-to-one-acts.jpg",
      "thumb": "covers/s/the-word-one-to-one-acts.jpg",
      "coverRatio": 0.7047,
      "color": "#6297b7",
      "glow": "#5999c0"
    },
    {
      "id": "one-to-one-bible-reading",
      "topic": "bible-reading",
      "title": "One-to-One Bible Reading",
      "subtitle": "A Simple Guide for Every Christian",
      "authors": [
        "David Helm"
      ],
      "publisher": "Matthias Media",
      "edition": "Second edition",
      "firstPublished": 2011,
      "pages": 112,
      "isbn": "9781922980601",
      "short": "A simple how-to for meeting with one other person to read the Bible. Explains why it matters, how to begin and what to do when you sit down together.",
      "long": [
        "The idea could hardly be simpler. Two people meet, open the Bible, read a passage and talk about it. David Helm believes this is one of the most useful things an ordinary Christian can do, with a friend who is exploring the faith, with a new believer, or with someone who has been in church for decades.",
        "The first half of the book answers the practical questions: who to ask, how to ask them, where to meet, how much to prepare and what a typical hour looks like. The second half supplies the tools. Helm sets out two easy frameworks for discussion, the Swedish method and COMA (context, observation, meaning, application), with question sheets for each kind of biblical writing and suggested reading plans. It goes hand in hand with the bootcamp workshop on one-to-one Bible reading."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781922980601-one-to-one-bible-reading-a-simple-guide-for-every-christian-david-helm",
        "koorong": "https://koorong.com/products/one-to-one-bible-reading-2nd-edition-672453",
        "matthias": "https://matthiasmedia.com.au/products/one-to-one-bible-reading",
        "wandering": "https://wanderingbookseller.com.au/products/one-to-one-bible-reading",
        "amazon": "https://www.amazon.com.au/dp/1922980609"
      },
      "excerpt": "https://cdn.shopify.com/s/files/1/2773/2624/files/9781922980601-one-to-one-bible-reading-a-simple-guide-for-every-christian-david-helm.pdf?v=1771410775",
      "cover": "covers/one-to-one-bible-reading.jpg",
      "thumb": "covers/s/one-to-one-bible-reading.jpg",
      "coverRatio": 0.6445,
      "color": "#dbe0d8",
      "glow": "#cdb07a"
    },
    {
      "id": "wisdom-in-leadership",
      "topic": "leadership",
      "title": "Wisdom in Leadership",
      "subtitle": "The How and Why of Leading the People You Serve",
      "authors": [
        "Craig Hamilton"
      ],
      "publisher": "Matthias Media",
      "year": 2015,
      "pages": 498,
      "isbn": "9781922206718",
      "short": "Seventy-eight short chapters on leading people in a church, from building a team to making hard decisions. A book to keep on the desk and dip into.",
      "long": [
        "Craig Hamilton is a Sydney minister who read widely on leadership, tested what he read against the Bible and years of church work, and wrote down what held up. The result is big, close to 500 pages, but it is not meant to be read in one go. Each of its 78 chapters takes a single principle or skill and explains it in a few pages.",
        "The early chapters lay foundations about what Christian leadership is and what it is for. The rest are practical: leading yourself, building and running teams, delegating, communicating, making decisions, managing change and dealing with conflict. Hamilton is candid that none of this makes leadership easy. His aim is to make it a little easier and to spare leaders some avoidable mistakes. It is useful for staff, elders and anyone who leads a ministry team."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781922206718-wisdom-in-leadership-the-how-and-why-of-leading-the-people-you-serve-hamilton-craig",
        "koorong": "https://koorong.com/products/wisdom-in-leadership-the-how-and-why-of-leading-the-people-you-serve-432084",
        "matthias": "https://matthiasmedia.com.au/products/wisdom-in-leadership",
        "wandering": "https://wanderingbookseller.com.au/products/9781922206718-wisdom-in-leadership",
        "amazon": "https://www.amazon.com.au/dp/1922206717"
      },
      "excerpt": "https://cdn.shopify.com/s/files/1/2773/2624/files/9781922206718-wisdom-in-leadership-the-how-and-why-of-leading-the-people-you-serve-hamilton-craig.pdf?v=1648466311",
      "cover": "covers/wisdom-in-leadership.jpg",
      "thumb": "covers/s/wisdom-in-leadership.jpg",
      "coverRatio": 0.6383,
      "color": "#3b1f12",
      "glow": "#be774b"
    },
    {
      "id": "the-trellis-and-the-vine",
      "topic": "leadership",
      "title": "The Trellis and the Vine",
      "subtitle": "The Ministry Mind-Shift That Changes Everything",
      "authors": [
        "Colin Marshall",
        "Tony Payne"
      ],
      "publisher": "Matthias Media",
      "year": 2024,
      "edition": "Third edition",
      "firstPublished": 2009,
      "pages": 228,
      "isbn": "9781875245956",
      "short": "Churches need structures, but structures are not the point. A short, plain argument for putting people ahead of programs.",
      "long": [
        "A vine needs a trellis to grow on. Colin Marshall and Tony Payne use that picture for church life. The vine is the work of making and growing disciples through the Bible and prayer. The trellis is everything that holds it up: rosters, committees, buildings, budgets. Their worry is that trellis work tends to take over, so a church can be busy and well run while very little vine work is going on.",
        "What they ask for is a change of thinking, and they spell it out as a series of shifts. Pastors train others instead of doing all the ministry themselves. Ordinary members learn to speak God’s word to one another. Progress is counted in people who are growing, not in events that are full. The book came out of Sydney in 2009, has been taken up by churches in many countries, and is now in its third edition."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781875245956-trellis-and-the-vine-the-3rd-edition-colin-marshall-tony-payne",
        "koorong": "https://koorong.com/products/the-trellis-and-the-vine-3rd-edition-the-ministry-mind-shift-that-changes-everything-663927",
        "matthias": "https://matthiasmedia.com.au/products/the-trellis-and-the-vine",
        "wandering": "https://wanderingbookseller.com.au/products/9781875245956-the-trellis-and-the-vine",
        "amazon": "https://www.amazon.com.au/dp/1875245952"
      },
      "excerpt": "https://cdn.shopify.com/s/files/1/2773/2624/files/9781875245956-trellis-and-the-vine-the-3rd-edition-colin-marshall-tony-payne.pdf?v=1730421374",
      "cover": "covers/the-trellis-and-the-vine.jpg",
      "thumb": "covers/s/the-trellis-and-the-vine.jpg",
      "coverRatio": 0.6667,
      "color": "#57683e",
      "glow": "#89bf57"
    },
    {
      "id": "water-for-my-camels",
      "topic": "relationships",
      "title": "Water for My Camels",
      "subtitle": "Navigating the Space Between Singleness and Marriage When the Bible Doesn’t Talk About Dating",
      "authors": [
        "Paul Grimmond"
      ],
      "publisher": "Matthias Media",
      "year": 2022,
      "pages": 144,
      "isbn": "9781925424898",
      "short": "The Bible has no chapter on dating. Paul Grimmond works out how its teaching on singleness, marriage and sex should guide Christians through it anyway.",
      "long": [
        "The title comes from Genesis 24, where Abraham’s servant finds a wife for Isaac by praying that the right woman will offer to water his camels. It makes Paul Grimmond’s point for him. The Bible has stories of how people came to marry, but nothing that looks like modern dating, and no instructions for it.",
        "So he starts further back. He lays out what Scripture teaches about singleness, marriage and sex, then looks hard at how our own culture thinks about romance and where that thinking has seeped into the church. Only then does he get practical, with a chapter on who to go out with, when and how, and another answering the questions he is asked most often. Grimmond teaches at Moore College in Sydney. It is a short, sensible Australian book."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781925424898-water-for-my-camels-navigating-the-space-between-singleness-and-marriage-when-the-bible-doesnt-talk-about-dating-paul-grimmond",
        "koorong": "https://koorong.com/products/water-for-my-camels-navigating-the-space-between-singleness-and-marriage-when-the-bible-doesnt-talk-about-dating-627633",
        "matthias": "https://matthiasmedia.com.au/products/water-for-my-camels",
        "wandering": "https://wanderingbookseller.com.au/products/9781925424898-water-for-my-camels",
        "amazon": "https://www.amazon.com.au/dp/1925424898"
      },
      "cover": "covers/water-for-my-camels.jpg",
      "thumb": "covers/s/water-for-my-camels.jpg",
      "coverRatio": 0.6456,
      "color": "#f3eecf",
      "glow": "#dfcf72"
    },
    {
      "id": "get-married-have-babies-join-a-church",
      "topic": "relationships",
      "title": "Get Married, Have Babies, Join a Church",
      "subtitle": "A Pastor’s Conversations with a Generation Navigating Love, Life, and God’s Timing",
      "authors": [
        "Sean DeMars"
      ],
      "publisher": "Independently published",
      "year": 2026,
      "pages": 119,
      "isbn": "9798185296509",
      "spine": "Get Married, Have Babies, Join a Church",
      "short": "A pastor’s challenge to Christians who keep putting off marriage, children and church commitment until life feels secure enough.",
      "long": [
        "Sean DeMars, an American pastor, has noticed that many young Christians treat marriage, children and joining a church as things to get to later, once their qualifications, career, savings and comfort are in order. He thinks that order of priorities comes from the surrounding culture and not from the Bible, and this short book is his argument for turning it around.",
        "He takes the subjects one at a time: why marriage is good, why people delay it and whether they should, whether children are a blessing or a burden, and the fears about money and work that sit behind many of these choices. He treats singleness as a real but uncommon gift, and he closes with why a local church should be at the centre of a Christian’s life. DeMars answers objections and hard cases as he goes. The book was self-published in 2026 and is sold through Amazon."
      ],
      "links": {
        "amazon": "https://www.amazon.com.au/dp/B0HBNZPVMD"
      },
      "cover": "covers/get-married-have-babies-join-a-church.jpg",
      "thumb": "covers/s/get-married-have-babies-join-a-church.jpg",
      "coverRatio": 0.6667,
      "color": "#faf9f5",
      "glow": "#cdb07a"
    },
    {
      "id": "true-friendship",
      "topic": "relationships",
      "title": "True Friendship",
      "subtitle": "Walking Shoulder to Shoulder",
      "authors": [
        "Vaughan Roberts"
      ],
      "publisher": "10Publishing",
      "year": 2013,
      "pages": 96,
      "isbn": "9781909611320",
      "short": "Six short chapters on what real friendship is and how to build it, drawn largely from Proverbs. Can be read in an evening.",
      "long": [
        "We have more ways of keeping in touch than any generation before us, and plenty of people are lonely all the same. Vaughan Roberts, a pastor in Oxford, thinks Christians have neglected friendship and that churches are poorer for it. This little book sets out to recover it.",
        "Each of the six chapters takes one mark of true friendship. It is crucial, close, constant, candid, careful and centred on Christ. Roberts leans on the book of Proverbs for much of his material and is honest about how hard it is to let another person know you well. He ends by pointing to Jesus as the friend who lays down his life, and as the source of the security that makes open friendship possible."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781909611320-true-friendship-walking-shoulder-to-shoulder-roberts-vaughan",
        "koorong": "https://koorong.com/products/true-friendship-walking-shoulder-to-shoulder-394599",
        "wandering": "https://wanderingbookseller.com.au/products/9781909611320-true-friendship",
        "amazon": "https://www.amazon.com.au/dp/1909611328"
      },
      "publisherUrl": "https://uk.10ofthose.com/product/9781909611320/true-friendship-paperback",
      "cover": "covers/true-friendship.jpg",
      "thumb": "covers/s/true-friendship.jpg",
      "coverRatio": 0.6233,
      "color": "#1f3765",
      "glow": "#4470c6"
    },
    {
      "id": "not-yet-married",
      "topic": "relationships",
      "title": "Not Yet Married",
      "subtitle": "The Pursuit of Joy in Singleness and Dating",
      "authors": [
        "Marshall Segal"
      ],
      "publisher": "Crossway",
      "year": 2017,
      "pages": 208,
      "isbn": "9781433555459",
      "short": "For single Christians who hope to marry. The first half is about living well now, and the second is about dating with clarity and purity.",
      "long": [
        "Marshall Segal uses the phrase “not yet married” for people who are single and hope not to stay that way. He was one of them for longer than he expected, and he writes without pretending the waiting is easy. His first concern, though, is that single Christians should not treat these years as a holding pattern.",
        "The first half of the book is about life before marriage and outside it: finding joy in Christ, using the freedom of singleness for mission, and refusing to wait for a spouse before growing up. The second half turns to dating. Segal writes about what to look for in a person, how to keep a relationship clear and pure, why to involve friends and church family, and how to handle a break-up. He works for Desiring God and the tone is earnest and warm."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781433555459-not-yet-married-the-pursuit-of-joy-in-singleness-and-dating-segal-marshall",
        "koorong": "https://koorong.com/products/not-yet-married-the-pursuit-of-joy-in-singleness-and-dating-468992",
        "wandering": "https://wanderingbookseller.com.au/products/not-yet-married-the-pursuit-of-joy-in-singleness-and-dating",
        "amazon": "https://www.amazon.com.au/dp/143355545X"
      },
      "preview": {
        "googleId": "LKMoDwAAQBAJ",
        "embed": true
      },
      "excerpt": "https://cdn.shopify.com/s/files/1/2773/2624/files/9781433555459-not-yet-married-the-pursuit-of-joy-in-singleness-and-dating-segal-marshall.pdf?v=1650263368",
      "publisherUrl": "https://www.crossway.org/books/not-yet-married-tpb/",
      "cover": "covers/not-yet-married.jpg",
      "thumb": "covers/s/not-yet-married.jpg",
      "coverRatio": 0.6567,
      "color": "#eee2bf",
      "glow": "#dbc176"
    },
    {
      "id": "not-old-not-young-not-done",
      "topic": "older-people",
      "title": "Not Old, Not Young, Not Done",
      "subtitle": "Following Jesus in Your 50s and 60s",
      "authors": [
        "Christopher Ash"
      ],
      "publisher": "The Good Book Company",
      "year": 2025,
      "pages": 192,
      "isbn": "9781802543254",
      "short": "For Christians in their fifties and sixties. Christopher Ash looks at what changes in these decades and what following Jesus asks of you through them.",
      "long": [
        "The fifties and sixties bring a set of changes that tend to arrive together. Children leave home. Retirement comes into view or arrives. Parents grow frail and need care, and grandchildren may appear. Christopher Ash calls this stretch the afternoon of life, and he has written a book for those living in it.",
        "He does not offer a retirement plan. He takes the circumstances of these years one at a time and asks what faithfulness looks like in each, drawing on Scripture and on his long experience as a pastor and Bible teacher. The aim is twofold: to help readers serve well now, and to form habits of heart that will carry them into old age. Reflection questions are included and would suit a couple or a few friends reading together. It was published in 2025."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781802543254-not-old-not-young-not-done-following-jesus-in-your-50s-and-60s-christopher-ash",
        "koorong": "https://koorong.com/products/not-old-not-young-not-done-following-jesus-in-your-50s-and-60s-666388",
        "goodbook": "https://www.thegoodbook.com.au/not-old-not-young-not-done",
        "wandering": "https://wanderingbookseller.com.au/products/9781802543254-not-old-not-young-not-done-following-jesus-in-your-50s-and-60s",
        "amazon": "https://www.amazon.com.au/dp/1802543252"
      },
      "preview": {
        "googleId": "sJd1EQAAQBAJ",
        "embed": true
      },
      "cover": "covers/not-old-not-young-not-done.jpg",
      "thumb": "covers/s/not-old-not-young-not-done.jpg",
      "coverRatio": 0.625,
      "color": "#f1e6e0",
      "glow": "#cf9d81"
    },
    {
      "id": "dust-to-dust",
      "topic": "older-people",
      "title": "Dust to Dust",
      "subtitle": "Aging Wisely in an Anti-Aging World",
      "authors": [
        "Jen Wilkin"
      ],
      "publisher": "Crossway",
      "year": 2026,
      "pages": 208,
      "isbn": "9798874908027",
      "short": "Jen Wilkin on growing older in a culture that fears it. She argues that the second half of life mirrors the first and has its own worth.",
      "long": [
        "Everything around us says that ageing is a decline to be fought off for as long as possible. Jen Wilkin thinks that story is false and that it harms the young as much as the old. Her answer is a long look at how the Bible treats the whole span of a life.",
        "Her central idea is that life has a symmetry, like the mirrored structure of some biblical poems. We begin dependent on the care of others and usually end the same way, and abilities gained in the first half are handed back in the second. She follows that pattern through caregiving, the body and what we are able to do, and draws out what it means for honouring the elderly, for family and for how we count our days. Published in 2026, it is as much for readers in their twenties as for those in their seventies."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9798874908027-dust-to-dust-aging-wisely-in-an-anti-aging-world-jen-wilkin",
        "koorong": "https://koorong.com/products/dust-to-dust-aging-wisely-in-an-anti-aging-world-674341",
        "wandering": "https://wanderingbookseller.com.au/products/dust-to-dust",
        "amazon": "https://www.amazon.com.au/dp/B0GL4W27PX"
      },
      "preview": {
        "googleId": "LYXtEQAAQBAJ",
        "embed": true
      },
      "publisherUrl": "https://www.crossway.org/books/dust-to-dust-tpb/",
      "cover": "covers/dust-to-dust.jpg",
      "thumb": "covers/s/dust-to-dust.jpg",
      "coverRatio": 0.7149,
      "color": "#bfa27d",
      "glow": "#caa372"
    },
    {
      "id": "finishing-our-course-with-joy",
      "topic": "older-people",
      "title": "Finishing Our Course with Joy",
      "subtitle": "Guidance from God for Engaging with Our Aging",
      "authors": [
        "J. I. Packer"
      ],
      "publisher": "Crossway",
      "year": 2014,
      "pages": 112,
      "isbn": "9781433541063",
      "short": "Packer wrote this at 87. It is brief, blunt and hopeful about what the last stretch of the Christian life is for.",
      "long": [
        "J. I. Packer was 87 when this was published, so he writes as someone living his subject. His target is the idea that retirement is one long holiday, a time to ease off and please yourself. He thinks Christians have picked up that picture from the culture around them without holding it up against Scripture.",
        "In its place he sets Paul’s image of a runner who lifts the pace as the finish line comes into view. Bodies slow down, and Packer does not pretend otherwise, but he argues that learning, serving and zeal for Christ should carry on for as long as God gives strength. The book runs to four short chapters and can be read in an evening. It also challenges churches that expect little of their older members."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781433541063-finishing-our-course-with-joy-guidance-from-god-for-engaging-with-our-aging-packer-j-i",
        "koorong": "https://koorong.com/products/finishing-our-course-with-joy-388636",
        "amazon": "https://www.amazon.com.au/dp/1433541068"
      },
      "preview": {
        "googleId": "KLuKAgAAQBAJ",
        "embed": true
      },
      "excerpt": "https://cdn.shopify.com/s/files/1/2773/2624/files/9781433541063-finishing-our-course-with-joy-guidance-from-god-for-engaging-with-our-aging-packer-j-i.pdf?v=1650263368",
      "publisherUrl": "https://www.crossway.org/books/finishing-our-course-with-joy-tpb/",
      "cover": "covers/finishing-our-course-with-joy.jpg",
      "thumb": "covers/s/finishing-our-course-with-joy.jpg",
      "coverRatio": 0.6556,
      "color": "#4f453a",
      "glow": "#cdb07a"
    },
    {
      "id": "know-the-truth",
      "topic": "systematic-theology",
      "title": "Know the Truth",
      "subtitle": "A Handbook of Christian Belief",
      "authors": [
        "Bruce Milne"
      ],
      "publisher": "IVP",
      "year": 2014,
      "edition": "Third edition",
      "firstPublished": 1982,
      "pages": 384,
      "isbn": "9781783591039",
      "short": "A one-volume handbook of Christian belief that students have relied on for forty years. Each doctrine is explained, tied to Scripture and applied.",
      "long": [
        "Bruce Milne wrote this handbook to give ordinary Christians a clear account of what the Bible teaches, arranged by subject. It begins with how God has made himself known and the authority of Scripture, then works through the doctrine of God, humanity and sin, the person and work of Christ, the Holy Spirit, the church and the last things.",
        "What sets it apart from larger systematic theologies is how usable it is. Sections are short. Each one lists Bible passages to look up, asks questions for discussion and ends by drawing out what the doctrine means for worship and daily life. Milne, a Baptist pastor and teacher, writes from a Reformed evangelical position and is fair to other views where Christians differ. First published in 1982 and now in its third edition, it is a sound first book of theology."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781783591039-know-the-truth-a-handbook-of-christian-belief-third-edition-milne-bruce",
        "koorong": "https://koorong.com/products/know-the-truth-a-handbook-of-christian-belief-3rd-edition-397134",
        "wandering": "https://wanderingbookseller.com.au/products/9781783591039-know-the-truth-a-handbook-of-christian-belief",
        "amazon": "https://www.amazon.com.au/dp/178359103X"
      },
      "preview": {
        "googleId": "RfOqDQAAQBAJ",
        "embed": true
      },
      "publisherUrl": "https://ivpbooks.com/know-the-truth",
      "cover": "covers/know-the-truth.jpg",
      "thumb": "covers/s/know-the-truth.jpg",
      "coverRatio": 0.6678,
      "color": "#ede1d3",
      "glow": "#dfa671"
    },
    {
      "id": "the-cross-of-christ",
      "topic": "systematic-theology",
      "title": "The Cross of Christ",
      "authors": [
        "John Stott"
      ],
      "publisher": "IVP",
      "year": 2021,
      "edition": "Centenary edition with study guide",
      "firstPublished": 1986,
      "pages": 464,
      "isbn": "9781789742893",
      "short": "Stott’s major work on why Jesus died and what his death achieved. Careful, warm and widely counted a modern classic.",
      "long": [
        "John Stott preached and wrote about the cross for decades, and in 1986 he drew that work together in one volume. Many readers think it his best book. It is thorough without being hard to follow, because Stott writes the way he preached: one point at a time, with the Bible open.",
        "He begins by asking why the cross stands at the centre of the Christian faith and why Christ had to die. The heart of the book is his account of substitution: at the cross God himself, in Christ, took the place of sinners. From there he sets out what the cross achieved, then finishes with what it means to live as people of the cross, in worship, in how we see ourselves, in loving enemies and in suffering. This centenary edition marks one hundred years since Stott’s birth and includes a study guide."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781789742893-cross-of-christ-the-john-stott",
        "koorong": "https://koorong.com/products/cross-of-christ-the-centenary-edition-with-study-guide-582710",
        "wandering": "https://wanderingbookseller.com.au/products/9781789742893-the-cross-of-christ",
        "amazon": "https://www.amazon.com.au/dp/1789742897"
      },
      "preview": {
        "googleId": "2Gj9K4e9RhcC",
        "embed": true,
        "note": "The preview shows the 2006 edition."
      },
      "publisherUrl": "https://ivpbooks.com/the-cross-of-christ",
      "cover": "covers/the-cross-of-christ.jpg",
      "thumb": "covers/s/the-cross-of-christ.jpg",
      "coverRatio": 0.6392,
      "color": "#cdaf58",
      "glow": "#cdaf58"
    },
    {
      "id": "daily-doctrine",
      "topic": "systematic-theology",
      "title": "Daily Doctrine",
      "subtitle": "A One-Year Guide to Systematic Theology",
      "authors": [
        "Kevin DeYoung"
      ],
      "publisher": "Crossway",
      "year": 2024,
      "pages": 432,
      "isbn": "9781433572852",
      "short": "Systematic theology in 260 one-page readings, five a week for a year. Each takes a few minutes and covers a single doctrine.",
      "long": [
        "Kevin DeYoung’s idea was to teach a full course of theology in the time most people give to a daily devotional. The book has 260 short entries, one for each weekday of the year, and each explains one topic in about a page. Read them in order and you move through the traditional outline of systematic theology, from how we know God, through who God is, creation and humanity, the covenants, Christ, salvation and the church, to the last things.",
        "DeYoung is a Presbyterian pastor and seminary lecturer and writes from within the Reformed tradition. He defines his terms, draws on the creeds and older theologians, and is not afraid of technical words, though he always says what they mean. The hardback is sturdy enough for a year of daily use, and the short entries suit reading with a spouse, a friend or a small group."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781433572852-daily-doctrine-a-one-year-guide-to-systematic-theology-kevin-deyoung",
        "koorong": "https://koorong.com/products/daily-doctrine-a-one-year-guide-to-systematic-theology-659579",
        "wandering": "https://wanderingbookseller.com.au/products/9781433572852-daily-doctrine-a-one-year-guide-to-systematic-theology",
        "amazon": "https://www.amazon.com.au/dp/1433572850"
      },
      "preview": {
        "googleId": "Ny35EAAAQBAJ",
        "embed": true
      },
      "publisherUrl": "https://www.crossway.org/books/daily-doctrine-hcj/",
      "cover": "covers/daily-doctrine.jpg",
      "thumb": "covers/s/daily-doctrine.jpg",
      "coverRatio": 0.6667,
      "color": "#183b3d",
      "glow": "#bc9c4e"
    },
    {
      "id": "what-is-the-mission-of-the-church",
      "topic": "missions",
      "title": "What Is the Mission of the Church?",
      "subtitle": "Making Sense of Social Justice, Shalom, and the Great Commission",
      "authors": [
        "Kevin DeYoung",
        "Greg Gilbert"
      ],
      "publisher": "Crossway",
      "year": 2011,
      "pages": 288,
      "isbn": "9781433526909",
      "spine": "What Is the Mission of the Church?",
      "short": "Asks what Jesus actually sent the church to do, and answers that it is to make disciples. A careful contribution to the debate about mission and social action.",
      "long": [
        "The word mission gets attached to almost everything a church does, from evangelism to community gardens. Kevin DeYoung and Greg Gilbert, both pastors, wrote this book to ask what the Bible itself says the church has been sent into the world to do. Their answer is the Great Commission: to make disciples of all nations by proclaiming the gospel and gathering believers into churches where they are taught to obey Christ.",
        "Getting there takes some careful Bible work. They examine the passages most often used in the debate and give chapters to what the gospel is, what the kingdom of God is, and what Scripture means by justice and by shalom. They are clear that Christians should do good, love their neighbours and care about the poor. Their concern is that the church as an institution should not lose its particular task among all the good things its members might do. The tone is patient, and the authors take care to state opposing views fairly."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781433526909-what-is-the-mission-of-the-church-making-sense-of-social-justice-shalom-and-the-great-commission-deyoung-kevin-gilbert-greg",
        "koorong": "https://koorong.com/products/what-is-the-mission-of-the-church-making-the-sense-of-social-justice-shalom-and-the-great-commission-332802",
        "wandering": "https://wanderingbookseller.com.au/products/what-is-the-mission-of-the-church-making-sense-of-social-justice-shalom-and-the-great-commission",
        "amazon": "https://www.amazon.com.au/dp/1433526905"
      },
      "preview": {
        "googleId": "cmw2RTJ3xd8C",
        "embed": true
      },
      "publisherUrl": "https://www.crossway.org/books/what-is-the-mission-of-the-church-tpb/",
      "cover": "covers/what-is-the-mission-of-the-church.jpg",
      "thumb": "covers/s/what-is-the-mission-of-the-church.jpg",
      "coverRatio": 0.6478,
      "color": "#d3c799",
      "glow": "#cfbf81"
    },
    {
      "id": "come-and-see",
      "topic": "missions",
      "title": "Come and See",
      "subtitle": "A History and Theology of Mission",
      "authors": [
        "Glen Scrivener",
        "Justin Schell"
      ],
      "publisher": "Union Publishing",
      "year": 2022,
      "pages": 160,
      "isbn": "9781916899544",
      "short": "A twelve-chapter introduction to mission that starts with who God is. Covers the Bible’s teaching, the history of mission and the work still to be done.",
      "long": [
        "Glen Scrivener and Justin Schell begin a book on mission in an unexpected place, with the doctrine of God. Their argument is that mission flows out of who God is. The Father, Son and Spirit have always shared life and love, and God’s purpose in creating and saving is to bring people into that fellowship. Mission is the church being caught up in what God is already doing.",
        "From that starting point the chapters trace mission through the Bible, from creation and Abraham to the prophets and the New Testament. Two chapters survey the history of mission, including what the Reformation contributed, and the later ones look at the task that remains, the place of proclamation and of mercy ministry, and the worldwide church today. It was written as training material for churches, so the chapters are short and well suited to a group. Scrivener grew up in Australia and now works as an evangelist in England."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781916899544-come-and-see-a-history-and-theology-of-mission-glen-scrivener-justin-schell",
        "koorong": "https://koorong.com/products/come-and-see-a-history-and-theology-of-mission-616181",
        "wandering": "https://wanderingbookseller.com.au/products/9781916899544-come-and-see",
        "amazon": "https://www.amazon.com.au/dp/1916899544"
      },
      "cover": "covers/come-and-see.jpg",
      "thumb": "covers/s/come-and-see.jpg",
      "coverRatio": 0.6375,
      "color": "#e29c54",
      "glow": "#e29c54"
    },
    {
      "id": "missions",
      "topic": "missions",
      "title": "Missions",
      "subtitle": "How the Local Church Goes Global",
      "authors": [
        "Andy Johnson"
      ],
      "publisher": "Crossway",
      "series": "9Marks: Building Healthy Churches",
      "year": 2017,
      "pages": 128,
      "isbn": "9781433555701",
      "short": "How an ordinary local church can send and support missionaries well. Brief, concrete and full of things a missions committee could act on.",
      "long": [
        "Most Christians will never move overseas, but Andy Johnson argues that every local church has a part in taking the gospel to the nations. He oversees missions at a Baptist church in Washington DC, and this book collects what that church has learned about doing it thoughtfully.",
        "He starts with the Bible’s basis for mission and the conviction that the local church, more than the agency or the individual, is at the centre of it. The practical chapters follow. How should a church choose whom to send? What does it mean to support missionaries properly, beyond a line in the budget? How can partnerships with churches overseas be kept healthy? Johnson also has frank advice on short-term trips and on reaching people from other nations who live nearby. It belongs to the 9Marks Building Healthy Churches series and can be read in an afternoon."
      ],
      "links": {
        "reformers": "https://reformers.com.au/products/9781433555701-9marks-missions-how-the-local-church-goes-global-johnson-andy",
        "koorong": "https://koorong.com/products/missions-how-the-local-church-goes-global-9marks-series-486301",
        "wandering": "https://wanderingbookseller.com.au/products/missions-how-the-local-church-goes-global-building-healthy-churches",
        "amazon": "https://www.amazon.com.au/dp/1433555700"
      },
      "preview": {
        "googleId": "eM8wDwAAQBAJ",
        "embed": true
      },
      "excerpt": "https://cdn.shopify.com/s/files/1/2773/2624/files/missions-excerpt.pdf?17652243733213724149",
      "publisherUrl": "https://www.crossway.org/books/missions-case/",
      "cover": "covers/missions.jpg",
      "thumb": "covers/s/missions.jpg",
      "coverRatio": 0.7078,
      "color": "#cfb383",
      "glow": "#cfb381"
    }
  ],
  "authors": {
    "Andrew David Naselli": {
      "url": "https://andynaselli.com/about",
      "kind": "own site",
      "at": "his own website"
    },
    "Andy Johnson": {
      "url": "https://9marks.org/by-author/andy-johnson/",
      "kind": "ministry",
      "at": "9Marks"
    },
    "Bobby Jamieson": {
      "url": "https://www.crossway.org/authors/bobby-jamieson/",
      "kind": "publisher",
      "at": "Crossway"
    },
    "Bruce Milne": {
      "url": "https://ivpbooks.com/blog/tribute-to-bruce-milne.html",
      "kind": "publisher",
      "at": "IVP's tribute to him"
    },
    "C. H. Spurgeon": {
      "url": "https://www.spurgeon.org/",
      "kind": "ministry",
      "at": "The Spurgeon Library"
    },
    "Christopher Ash": {
      "url": "https://www.thegoodbook.com/authors/christopher-ash",
      "kind": "publisher",
      "at": "The Good Book Company"
    },
    "Colin Marshall": {
      "url": "https://www.vinegrowers.com/",
      "kind": "ministry",
      "at": "Vinegrowers"
    },
    "Craig Hamilton": {
      "url": "https://www.revcraighamilton.com/",
      "kind": "own site",
      "at": "his own website"
    },
    "D. A. Carson": {
      "url": "https://www.thegospelcoalition.org/profile/don-carson/",
      "kind": "ministry",
      "at": "The Gospel Coalition"
    },
    "David Helm": {
      "url": "https://simeontrust.org/post-author/david-r-helm/",
      "kind": "ministry",
      "at": "the Charles Simeon Trust"
    },
    "Douglas Stuart": {
      "url": "https://en.wikipedia.org/wiki/Douglas_Stuart_(biblical_scholar)",
      "kind": "wikipedia",
      "at": "Wikipedia"
    },
    "Gary Millar": {
      "url": "https://www.qtc.edu.au/staff/gary-millar/",
      "kind": "college",
      "at": "Queensland Theological College"
    },
    "Glen Scrivener": {
      "url": "https://speaklife.org.uk/",
      "kind": "ministry",
      "at": "Speak Life"
    },
    "Gordon D. Fee": {
      "url": "https://www.regent-college.edu/faculty/in-memoriam-list/fee-gordon/",
      "kind": "college",
      "at": "Regent College"
    },
    "Graeme Goldsworthy": {
      "url": "https://www.thegospelcoalition.org/profile/graeme-goldsworthy/",
      "kind": "ministry",
      "at": "The Gospel Coalition"
    },
    "Greg Gilbert": {
      "url": "https://thirdavenue.org/staff",
      "kind": "church",
      "at": "Third Avenue Baptist Church"
    },
    "J. Daniel Hays": {
      "url": "https://swbts.edu/staff/j-daniel-hays/",
      "kind": "college",
      "at": "Southwestern Baptist Theological Seminary"
    },
    "J. I. Packer": {
      "url": "https://www.regent-college.edu/faculty/in-memoriam-list/packer-ji/",
      "kind": "college",
      "at": "Regent College"
    },
    "J. Scott Duvall": {
      "url": "https://swbts.edu/staff/j-scott-duvall/",
      "kind": "college",
      "at": "Southwestern Baptist Theological Seminary"
    },
    "Jason S. DeRouchie": {
      "url": "https://jasonderouchie.com/about/",
      "kind": "own site",
      "at": "his own website"
    },
    "Jen Wilkin": {
      "url": "https://www.jenwilkin.net/",
      "kind": "own site",
      "at": "her own website"
    },
    "John Stott": {
      "url": "https://johnstott.org/",
      "kind": "ministry",
      "at": "the John Stott website"
    },
    "Jonathan T. Pennington": {
      "url": "https://www.jonathanpennington.com/",
      "kind": "own site",
      "at": "his own website"
    },
    "Justin Schell": {
      "url": "https://lausanne.org/leader/justin-schell",
      "kind": "ministry",
      "at": "the Lausanne Movement"
    },
    "Keith D. Stanglin": {
      "url": "https://www.christian-studies.org/about",
      "kind": "college",
      "at": "the Center for Christian Studies"
    },
    "Kevin DeYoung": {
      "url": "https://clearlyreformed.org/about/",
      "kind": "own site",
      "at": "Clearly Reformed"
    },
    "Marshall Segal": {
      "url": "https://www.desiringgod.org/authors/marshall-segal",
      "kind": "ministry",
      "at": "Desiring God"
    },
    "Michael Lawrence": {
      "url": "https://www.hinsonchurch.org/leadership-1/2018/9/18/michael-lawrence",
      "kind": "church",
      "at": "Hinson Baptist Church"
    },
    "Paul David Tripp": {
      "url": "https://www.paultripp.com/about",
      "kind": "own site",
      "at": "his own website"
    },
    "Paul Grimmond": {
      "url": "https://moore.edu.au/faculty/paul-grimmond/",
      "kind": "college",
      "at": "Moore College"
    },
    "R. C. Sproul": {
      "url": "https://www.ligonier.org/learn/teachers/rc-sproul",
      "kind": "ministry",
      "at": "Ligonier Ministries"
    },
    "Ray Lubeck": {
      "url": "https://wipfandstock.com/collections/author/ray-lubeck",
      "kind": "publisher",
      "at": "Wipf and Stock"
    },
    "Richard Borgonon": {
      "url": "https://www.theword121.com/post/meet-the-team/richard-borgonon",
      "kind": "ministry",
      "at": "The Word One to One"
    },
    "Richard Chin": {
      "url": "https://au.thegospelcoalition.org/profile/richard-chin/",
      "kind": "ministry",
      "at": "The Gospel Coalition Australia"
    },
    "Rico Tice": {
      "url": "https://www.honestevangelism.com/about/",
      "kind": "ministry",
      "at": "Honest Evangelism"
    },
    "Robert L. Plummer": {
      "url": "https://www.sbts.edu/faculty/robert-l-plummer/",
      "kind": "college",
      "at": "The Southern Baptist Theological Seminary"
    },
    "Sean DeMars": {
      "url": "https://www.crossway.org/authors/sean-demars/",
      "kind": "publisher",
      "at": "Crossway"
    },
    "Sidney Greidanus": {
      "url": "https://www.crossway.org/authors/sidney-greidanus/",
      "kind": "publisher",
      "at": "Crossway"
    },
    "Stephen Wellum": {
      "url": "https://www.sbts.edu/faculty/stephen-j-wellum/",
      "kind": "college",
      "at": "The Southern Baptist Theological Seminary"
    },
    "The Word One to One": {
      "url": "https://www.theword121.com/",
      "kind": "ministry",
      "at": "its own website"
    },
    "Tony Payne": {
      "url": "https://www.twoways.news/about",
      "kind": "own site",
      "at": "Two Ways News"
    },
    "Trent Hunter": {
      "url": "https://trenthunter.com/about/",
      "kind": "own site",
      "at": "his own website"
    },
    "Vaughan Roberts": {
      "url": "https://www.thegospelcoalition.org/profile/vaughan-roberts/",
      "kind": "ministry",
      "at": "The Gospel Coalition"
    },
    "Walter C. Kaiser Jr.": {
      "url": "https://en.wikipedia.org/wiki/Walter_Kaiser_Jr.",
      "kind": "wikipedia",
      "at": "Wikipedia"
    },
    "William Taylor": {
      "url": "https://www.st-helens.org.uk/about/meet-our-team/",
      "kind": "church",
      "at": "St Helen's Bishopsgate"
    }
  }
};
