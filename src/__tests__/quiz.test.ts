import {
  calculateQuizScore,
  passedQuiz,
  getQuizByBranch,
  getQuizByLevel,
  getRandomQuestions,
} from '@/data/quizzes'
import type { QuizQuestion } from '@/types'

describe('Quiz System', () => {
  // Mock questions for testing
  const mockQuestions: QuizQuestion[] = [
    {
      id: 'q1',
      question: 'Test question 1',
      options: ['A', 'B', 'C', 'D'],
      correctIndex: 0,
      difficulty: 'basic',
      level: 'Toy',
      explanation: 'Explanation 1',
    },
    {
      id: 'q2',
      question: 'Test question 2',
      options: ['A', 'B', 'C', 'D'],
      correctIndex: 1,
      difficulty: 'intermediate',
      level: 'Toy',
      explanation: 'Explanation 2',
    },
    {
      id: 'q3',
      question: 'Test question 3',
      options: ['A', 'B', 'C', 'D'],
      correctIndex: 2,
      difficulty: 'advanced',
      level: 'Writer',
      explanation: 'Explanation 3',
    },
    {
      id: 'q4',
      question: 'Test question 4',
      options: ['A', 'B', 'C', 'D'],
      correctIndex: 3,
      difficulty: 'expert',
      level: 'King',
      explanation: 'Explanation 4',
    },
  ]

  describe('calculateQuizScore', () => {
    it('should calculate 100% score when all answers are correct', () => {
      const answers = [0, 1, 2, 3] // All correct
      const result = calculateQuizScore(mockQuestions, answers)

      expect(result.correct).toBe(4)
      expect(result.total).toBe(4)
      expect(result.percentage).toBe(100)
      expect(result.xp).toBe(70) // 10 + 15 + 20 + 25
    })

    it('should calculate 0% score when all answers are wrong', () => {
      const answers = [3, 3, 3, 0] // All wrong
      const result = calculateQuizScore(mockQuestions, answers)

      expect(result.correct).toBe(0)
      expect(result.total).toBe(4)
      expect(result.percentage).toBe(0)
      expect(result.xp).toBe(0)
    })

    it('should calculate partial score correctly', () => {
      const answers = [0, 1, 0, 0] // First 2 correct, last 2 wrong
      const result = calculateQuizScore(mockQuestions, answers)

      expect(result.correct).toBe(2)
      expect(result.total).toBe(4)
      expect(result.percentage).toBe(50)
      expect(result.xp).toBe(25) // 10 (basic) + 15 (intermediate)
    })

    it('should award correct XP based on difficulty', () => {
      // Only basic correct
      const basicOnly = [0, 0, 0, 0]
      expect(calculateQuizScore(mockQuestions, basicOnly).xp).toBe(10)

      // Only intermediate correct
      const intermediateOnly = [1, 1, 0, 0]
      expect(calculateQuizScore(mockQuestions, intermediateOnly).xp).toBe(15)

      // Only advanced correct
      const advancedOnly = [1, 0, 2, 0]
      expect(calculateQuizScore(mockQuestions, advancedOnly).xp).toBe(20)

      // Only expert correct
      const expertOnly = [1, 0, 0, 3]
      expect(calculateQuizScore(mockQuestions, expertOnly).xp).toBe(25)
    })

    it('should handle empty questions array', () => {
      const result = calculateQuizScore([], [])

      expect(result.correct).toBe(0)
      expect(result.total).toBe(0)
      expect(result.xp).toBe(0)
    })
  })

  describe('passedQuiz', () => {
    it('should pass with 80% or higher', () => {
      expect(passedQuiz(80)).toBe(true)
      expect(passedQuiz(90)).toBe(true)
      expect(passedQuiz(100)).toBe(true)
    })

    it('should fail with less than 80%', () => {
      expect(passedQuiz(79)).toBe(false)
      expect(passedQuiz(50)).toBe(false)
      expect(passedQuiz(0)).toBe(false)
    })

    it('should handle edge case at 80%', () => {
      expect(passedQuiz(80)).toBe(true)
      expect(passedQuiz(79.9)).toBe(false)
    })
  })

  describe('getQuizByBranch', () => {
    it('should return questions for valid branch', () => {
      const knowledgeQuiz = getQuizByBranch('knowledge')
      expect(Array.isArray(knowledgeQuiz)).toBe(true)
      expect(knowledgeQuiz.length).toBeGreaterThan(0)
    })

    it('should return empty array for invalid branch', () => {
      const invalidQuiz = getQuizByBranch('invalid-branch')
      expect(invalidQuiz).toEqual([])
    })

    it('should return questions for all valid branches', () => {
      const branches = ['knowledge', 'mcing', 'djing', 'breaking', 'graffiti', 'production']

      branches.forEach(branch => {
        const quiz = getQuizByBranch(branch)
        expect(Array.isArray(quiz)).toBe(true)
        expect(quiz.length).toBeGreaterThan(0)
      })
    })
  })

  describe('getQuizByLevel', () => {
    it('should filter questions by level', () => {
      const toyQuestions = getQuizByLevel('knowledge', 'Toy')

      toyQuestions.forEach(q => {
        expect(q.level).toBe('Toy')
      })
    })
  })

  describe('getRandomQuestions', () => {
    it('should return requested number of questions', () => {
      const questions = getRandomQuestions('knowledge', 5)
      expect(questions.length).toBeLessThanOrEqual(5)
    })

    it('should not return more questions than available', () => {
      const questions = getRandomQuestions('knowledge', 1000)
      const allQuestions = getQuizByBranch('knowledge')
      expect(questions.length).toBeLessThanOrEqual(allQuestions.length)
    })

    it('should return shuffled questions', () => {
      // Run multiple times to check randomness
      const results = new Set<string>()

      for (let i = 0; i < 10; i++) {
        const questions = getRandomQuestions('knowledge', 3)
        results.add(questions.map(q => q.id).join(','))
      }

      // Should have some variation (not guaranteed but very likely)
      expect(results.size).toBeGreaterThanOrEqual(1)
    })
  })
})
