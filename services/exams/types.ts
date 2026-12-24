export interface ExamDto {
  code: string;
  title: string;
  description?: string;
  instructions?: string;
  duration: number;
  totalQuestions: number;
  passMarkPercentage: number;
  status: ExamStatusEnum;
}

export interface ExamQuestionDto {
  examId: string;
  title: string;
  description?: string;
  diagram?: string;
  options: {
    A: string;
    B: string;
    C?: string;
    D?: string;
    E?: string;
  };
  correctOption: string; // A
}

export interface ExamAnswerDto {
  identity: string; // userId, trackingNo, name, email, tel
  questionId: string;
  selectedOption: string; // B
}

export interface ExamResultDto {
  identity: string; // userId, trackingNo, name, email, tel
  examId: string;
  score: number;
  snapshot: string; // {exam, examQuestions, examAnswers}
}

enum ExamStatusEnum {
  DRAFT = "Draft",
  PUBLISHED = "Published",
}
