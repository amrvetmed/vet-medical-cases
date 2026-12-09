export interface ExamQuestion {
  id: string;
  lesson: string;
  lessonTitleAr: string;
  prompt: string;
  options: string[];
  answerHash: string;
  explanationB64: string;
}
