// data.js
const data = {
  questions: [
    // Quantitative Aptitude
    { topic: "quant", question: "What is 25% of 200?", options: ["25","50","75","100"], answer: "50" },
    { topic: "quant", question: "What is 15% of 300?", options: ["45","30","50","60"], answer: "45" },
    { topic: "quant", question: "If a book costs 120 and is sold at 150, what is the profit?", options: ["20","25","30","35"], answer: "30" },
    { topic: "quant", question: "Find the square root of 144?", options: ["10","12","14","16"], answer: "12" },
    { topic: "quant", question: "What is 7 × 8?", options: ["54","56","58","60"], answer: "56" },
    { topic: "quant", question: "What is 9 ÷ 3?", options: ["2","3","4","5"], answer: "3" },
    { topic: "quant", question: "Find 20% of 500?", options: ["80","90","100","120"], answer: "100" },
    { topic: "quant", question: "If a pen costs 15 and a notebook costs 35, total price?", options: ["40","45","50","55"], answer: "50" },
    { topic: "quant", question: "What is 8²?", options: ["56","64","72","80"], answer: "64" },
    { topic: "quant", question: "If 5x = 25, x = ?", options: ["3","4","5","6"], answer: "5" },

    // Logical Reasoning
    { topic: "logical", question: "Find next number: 2,4,8,16,?", options: ["20","32","24","18"], answer: "32" },
    { topic: "logical", question: "Find next in series: 1,1,2,3,5,?", options: ["5","7","8","10"], answer: "8" },
    { topic: "logical", question: "If A>B and B>C, then A?C", options: ["<","=","<>",">"], answer: ">" },
    { topic: "logical", question: "Find missing letter: A,C,E,?", options: ["F","G","H","I"], answer: "G" },
    { topic: "logical", question: "Which shape comes next in sequence?", options: ["Square","Circle","Triangle","Rectangle"], answer: "Triangle" },
    { topic: "logical", question: "Complete series: 5,10,20,?", options: ["25","30","40","50"], answer: "40" },
    { topic: "logical", question: "Find odd one out: 2,3,5,9", options: ["2","3","5","9"], answer: "9" },
    { topic: "logical", question: "If Monday is 1, then Sunday = ?", options: ["6","7","0","8"], answer: "7" },
    { topic: "logical", question: "Find missing number: 7,14,28,?", options: ["42","49","56","64"], answer: "56" },
    { topic: "logical", question: "Complete: 3,6,12,?", options: ["15","18","24","30"], answer: "24" }
  ],

  gdTopics: [
    { topic: "Is AI replacing human jobs?" },
    { topic: "Online education vs classroom learning" },
    { topic: "Should social media be regulated?" },
    { topic: "Climate change and youth responsibility" },
    { topic: "Work from home: Productivity or distraction?" },
    { topic: "Is exam marks system effective?" },
    { topic: "Impact of technology on human relationships" },
    { topic: "Benefits of learning foreign languages" },
    { topic: "Should college education be free?" },
    { topic: "Role of leadership in success" }
  ],

  videos: [
    // Communication Skills
    { title: "English Speaking Basics", topic: "communication", link: "https://www.youtube.com/watch?v=Hc6yi_FtoNo" },
    { title: "Daily English Conversations", topic: "communication", link: "https://www.youtube.com/watch?v=gPzgOfn8F4o" },
    { title: "Improve English Fluency", topic: "communication", link: "https://www.youtube.com/watch?v=FDeevchz25Q" },
    { title: "Pronunciation Practice", topic: "communication", link: "https://www.youtube.com/watch?v=8SUiLkl42FQ" },
    { title: "Grammar Essentials", topic: "communication", link: "https://www.youtube.com/watch?v=9h0wYTl2OZ0" },
    { title: "Vocabulary Building", topic: "communication", link: "https://www.youtube.com/watch?v=1qLzTG56Fgo" },
    { title: "Public Speaking Tips", topic: "communication", link: "https://www.youtube.com/watch?v=2pTpXl5aU3Q" },
    { title: "Interview Preparation", topic: "communication", link: "https://www.youtube.com/watch?v=3qK8Zl9x8o0" },
    { title: "Listening Skills", topic: "communication", link: "https://www.youtube.com/watch?v=4yKjL6pJ3m8" },
    { title: "English Practice Videos", topic: "communication", link: "https://www.youtube.com/watch?v=5yVgR7xY2p4" }
  ]
};

module.exports = data;