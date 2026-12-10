export type Answer = {
  answer: string;
  additionInfo?: string;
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
    multiSelect: true,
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
        answer: "Additional notes?",
        inputField: true,
      }
    ]
  }
]