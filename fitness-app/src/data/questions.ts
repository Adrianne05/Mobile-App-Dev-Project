export type Answer = {
  answer: string;
  additionalInfo?: string;
  inputField?: boolean;
}

export type Question = {
  id: number;
  key: string;
  question: string;
  options: Answer[];
  multiSelect?: boolean;
  skippable?:boolean;
}

export const questionList: Question[] = [
  {
    id: 1,
    key:"goal",
    question: "What are you hoping to accomplish with your fitness journey?",
    multiSelect: true,
    options: [
      {
        answer:"Lose Weight",
      }, {
        answer: "Build Muscle",
      }, {
        answer: "Improve Endurance",
      }, {
        answer: "Get more active",
      }, {
        answer: "Unsure",
      }
    ],
  }, 
  {
    id: 2,
    key: "experience",
    question: "How do you currently feel about your capabilities?",
    options: [
      {
        answer:"Experienced",
      }, {
        answer: "Some Experience",
      }, {
        answer: "No Experience",
      }, {
        answer: "Other: ",
        inputField: true,
      }
    ]
  },
  {
    id: 3,
    key: "weight",
    skippable: true,
    question: "How much do you weigh?",
    options: [
      {
        answer: "Current weight in kg:",
        inputField: true,
      }
    ]
  },
  {
    id: 4,
    key: "weekly_goal",
    question: "How often do you plan to workout?",
    options: [
      {
        answer:"Once a week",
      }, {
        answer: "Twice a week",
      }, {
        answer: "Three times a week",
      }, {
        answer: "More than three times a week",
      }, {
        answer: "Unsure",
      }
    ]
  }, 
  {
    id: 5,
    key: "available_equipment",
    question: "What type of equipment do you have access to?",
    multiSelect: true,
    options: [
      {
        answer: "Gym Equipment",
        additionalInfo: "Equipment you’d find regularly at a gym: Weights, Racks, Benches, Cable Machines, Bars, Treadmills, Bikes, etc.",
      },
      {
        answer: "Home / Bodyweight",
      },
      {
        answer: "Please List: ",
        inputField: true,
      }
    ]
  },
  {
    id: 6,
    key: "diet_limits",
    question: "Do you have any dietary restrictions?",
    options: [
      {
        answer: "Please List: ",
        additionalInfo: "Currently Unavailable",
        inputField: true,
      }, 
      {
        answer: "None",
      }
    ]
  }, 
  {
    id: 7,
    key: "notif",
    question: "Enable Push Notifications?",
    options: [
      {
        answer: "Allow Notifications",
        additionalInfo: "Currently Unavailable"
      },
      {
        answer: "Not Now",
      }
    ]
  }, 
  {
    id: 8, 
    key: "early_reminder",
    skippable: true,
    question: "How early should we remind you before a workout?",
    options: [
      {
        answer: "At workout time"
      },
      {
        answer: "15 minutes before"
      },
      {
        answer: "30 minutes before"
      },
      {
        answer: "1 hour before"
      }
    ]
  }
]