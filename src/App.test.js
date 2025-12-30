import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';
import axios from 'axios';

// Mock axios
jest.mock('axios');

describe('Quiz App', () => {
  beforeEach(() => {
    // Reset all mocks before each test
    jest.clearAllMocks();
  });

  test('renders app title', () => {
    render(<App />);
    const titleElement = screen.getByText(/Quiz Master/i);
    expect(titleElement).toBeInTheDocument();
  });

  test('shows configuration screen on initial load', () => {
    render(<App />);
    
    // Check for configuration elements
    expect(screen.getByText(/Configure Your Quiz/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Category:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Difficulty:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Number of Questions:/i)).toBeInTheDocument();
    expect(screen.getByText(/Start Quiz/i)).toBeInTheDocument();
  });

  test('changes difficulty when select is changed', () => {
    render(<App />);
    
    const difficultySelect = screen.getByLabelText(/Difficulty:/i);
    fireEvent.change(difficultySelect, { target: { value: 'hard' } });
    
    expect(difficultySelect.value).toBe('hard');
  });

  test('changes category when select is changed', () => {
    render(<App />);
    
    const categorySelect = screen.getByLabelText(/Category:/i);
    fireEvent.change(categorySelect, { target: { value: '18' } });
    
    expect(categorySelect.value).toBe('18');
  });

  test('changes number of questions when select is changed', () => {
    render(<App />);
    
    const numQuestionsSelect = screen.getByLabelText(/Number of Questions:/i);
    fireEvent.change(numQuestionsSelect, { target: { value: '10' } });
    
    expect(numQuestionsSelect.value).toBe('10');
  });

  test('starts quiz when Start button is clicked', async () => {
    // Mock successful API response
    const mockQuestions = {
      response_code: 0,
      results: [
        {
          category: "General Knowledge",
          type: "multiple",
          difficulty: "easy",
          question: "What is 2+2?",
          correct_answer: "4",
          incorrect_answers: ["22", "2", "0"]
        }
      ]
    };

    axios.get.mockResolvedValue({ data: mockQuestions });

    render(<App />);
    
    // Click start button
    fireEvent.click(screen.getByText(/Start Quiz/i));
    
    // Should show loading initially
    expect(screen.getByText(/Loading questions/i)).toBeInTheDocument();
    
    // Wait for questions to load
    await waitFor(() => {
      expect(screen.getByText(/Question 1 of/i)).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  test('shows error message when API fails', async () => {
    // Mock failed API response
    axios.get.mockRejectedValue(new Error('Network Error'));

    render(<App />);
    
    // Click start button
    fireEvent.click(screen.getByText(/Start Quiz/i));
    
    // Wait for error to appear
    await waitFor(() => {
      expect(screen.getByText(/Error fetching questions/i)).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  test('shows retry button on error', async () => {
    axios.get.mockRejectedValue(new Error('Network Error'));

    render(<App />);
    fireEvent.click(screen.getByText(/Start Quiz/i));
    
    await waitFor(() => {
      expect(screen.getByText(/Retry/i)).toBeInTheDocument();
    });
  });

  test('returns to setup screen after quiz completion', async () => {
    const mockQuestions = {
      response_code: 0,
      results: [
        {
          category: "General Knowledge",
          type: "multiple",
          difficulty: "easy",
          question: "What is 2+2?",
          correct_answer: "4",
          incorrect_answers: ["22", "2", "0"]
        }
      ]
    };

    axios.get.mockResolvedValue({ data: mockQuestions });

    render(<App />);
    
    // Start quiz
    fireEvent.click(screen.getByText(/Start Quiz/i));
    
    // Wait for quiz to load
    await waitFor(() => {
      expect(screen.getByText(/What is 2\+2\?/i)).toBeInTheDocument();
    });
    
    // Answer a question (simulating completion)
    const answerButtons = screen.getAllByRole('button', { name: /4|22|2|0/i });
    fireEvent.click(answerButtons[0]); // Click first answer
    
    // Wait for results screen
    await waitFor(() => {
      expect(screen.getByText(/Quiz Complete!/i)).toBeInTheDocument();
    });
    
    // Click play again
    fireEvent.click(screen.getByText(/Play Again/i));
    
    // Should return to setup screen
    expect(screen.getByText(/Configure Your Quiz/i)).toBeInTheDocument();
  });

  test('displays correct score after answering', async () => {
    const mockQuestions = {
      response_code: 0,
      results: [
        {
          category: "General Knowledge",
          type: "multiple",
          difficulty: "easy",
          question: "What is 2+2?",
          correct_answer: "4",
          incorrect_answers: ["22", "2", "0"]
        },
        {
          category: "General Knowledge",
          type: "multiple",
          difficulty: "easy",
          question: "What is 3+3?",
          correct_answer: "6",
          incorrect_answers: ["33", "3", "0"]
        }
      ]
    };

    axios.get.mockResolvedValue({ data: mockQuestions });

    render(<App />);
    
    // Start quiz with 2 questions
    fireEvent.change(screen.getByLabelText(/Number of Questions:/i), { 
      target: { value: '2' } 
    });
    fireEvent.click(screen.getByText(/Start Quiz/i));
    
    // Wait for first question
    await waitFor(() => {
      expect(screen.getByText(/What is 2\+2\?/i)).toBeInTheDocument();
    });
    
    // Should show score 0 initially
    expect(screen.getByText(/Score: 0/i)).toBeInTheDocument();
  });
});