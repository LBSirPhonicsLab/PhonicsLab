/* =====================================================================
   Universal Template Registry — Single Source of Truth
   Add any new format here and Download + Validate + Upload works automatically!
   ===================================================================== */

export const UNIVERSAL_TEMPLATES = [
  {
    id: "diet_registration",
    icon: "📋",
    title: "DIET Lecturer Registration (75 Districts)",
    desc: "आधिकारिक प्रवक्ता पंजीकरण डेटा फ़ॉर्मेट",
    targetCollection: "dataset_diet_registrations",
    columns: ["name", "mobile", "email", "district", "designation", "ehrms"],
    sample: {
      name: "Dr. Rajesh Verma",
      mobile: "9415012345",
      email: "rajesh@example.com",
      district: "Lucknow",
      designation: "Lecturer",
      ehrms: "UP12345"
    }
  },
  {
    id: "pretest_questions",
    icon: "📝",
    title: "Pre-Test / Post-Test Question Bank",
    desc: "25 प्रश्नों का बहुविकल्पीय प्रश्न-पत्र फ़ॉर्मेट",
    targetCollection: "dataset_assessment_questions",
    columns: ["qno", "question", "optionA", "optionB", "optionC", "optionD", "answer"],
    sample: {
      qno: "1",
      question: "How many sounds are in English IPA?",
      optionA: "26",
      optionB: "44",
      optionC: "36",
      optionD: "52",
      answer: "B"
    }
  },
  {
    id: "reading_lessons",
    icon: "📖",
    title: "Reading Corner Lessons",
    desc: "कहानियाँ, उच्चारण शब्द व अभ्यास पाठ फ़ॉर्मेट",
    targetCollection: "dataset_reading_lessons",
    columns: ["level", "title", "content", "keywords"],
    sample: {
      level: "Beginner",
      title: "The Clever Sparrow",
      content: "A little sparrow lived near a green mango tree...",
      keywords: "sparrow, mango, clever"
    }
  },
  {
    id: "udgam_teachers",
    icon: "🚀",
    title: "UDGAM Teacher Directory",
    desc: "जनपद-वार शिक्षक कोड व नवाचार सूची फ़ॉर्मेट",
    targetCollection: "dataset_udgam_teachers",
    columns: ["teacherCode", "name", "district", "block", "school", "status"],
    sample: {
      teacherCode: "UDTEC1001",
      name: "Sunita Sharma",
      district: "Prayagraj",
      block: "Karchhana",
      school: "PS Sample",
      status: "Active"
    }
  },
  {
    id: "biodiversity_items",
    icon: "🌿",
    title: "Biodiversity Training Items",
    desc: "जैव-विविधता अध्याय, स्थान व श्रेणी फ़ॉर्मेट",
    targetCollection: "dataset_biodiversity_items",
    columns: ["chapter", "title", "category", "location", "notes"],
    sample: {
      chapter: "17",
      title: "Dudhwa National Park",
      category: "National Park",
      location: "Lakhimpur Kheri, UP",
      notes: "Swamp deer & tiger reserve"
    }
  }
];
