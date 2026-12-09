export type Answer = {
  answer: string;
  additionInfo?: string;
  inputField?: string;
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
  }
]