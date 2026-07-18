import { askAICoach, parseLogActivity, simulateFutureScenario, extractUploadData } from '@/app/actions/gemini'

process.env.GEMINI_API_KEY = 'test-key';

jest.mock('@google/generative-ai', () => {
  return {
    GoogleGenerativeAI: jest.fn().mockImplementation(() => {
      return {
        getGenerativeModel: jest.fn().mockReturnValue({
          startChat: jest.fn().mockReturnValue({
            sendMessage: jest.fn().mockImplementation((msg) => {
              if (msg === 'throw_error') return Promise.reject(new Error('Simulated network error'));
              return Promise.resolve({
                response: { text: () => 'Mocked AI Response' },
              });
            }),
          }),
          generateContent: jest.fn().mockImplementation((promptOrParams) => {
            let mockResponse = '';
            
            if (promptOrParams.prompt && promptOrParams.prompt.includes('extract upload data')) {
              mockResponse = JSON.stringify({
                provider: 'Mock Energy Corp',
                amount: 150.5,
                emissions: 45.2,
                period: 'Jan 2024'
              });
            } else if (promptOrParams.prompt && promptOrParams.prompt.includes('simulate future scenario')) {
              mockResponse = JSON.stringify({
                savings: 120.5,
                trees: 5,
                km: 450,
                kwh: 200
              });
            } else {
              mockResponse = JSON.stringify({
                category: 'Transportation',
                amount: 2.5,
                unit: 'kg CO₂'
              });
            }

            const promptString = typeof promptOrParams === 'string' ? promptOrParams : (promptOrParams.prompt || '');
            
            if (promptString.includes('throw_error') || (promptOrParams[0] && typeof promptOrParams[0] === 'string' && promptOrParams[0].includes('throw_error')) || (promptOrParams[1] && promptOrParams[1].inlineData && promptOrParams[1].inlineData.data === 'throw_error')) {
              return Promise.reject(new Error('Simulated network error'));
            } else if (promptString.includes('json_block_scenario')) {
               mockResponse = '```json\n{"savings": 100, "trees": 2, "km": 50, "kwh": 10}\n```';
            } else if (promptString.includes('markdown_block_scenario')) {
               mockResponse = '```\n{"savings": 100, "trees": 2, "km": 50, "kwh": 10}\n```';
            } else if (promptString.includes('scenario')) {
               mockResponse = JSON.stringify({ savings: 100, trees: 2, km: 50, kwh: 10 });
            } else if (promptString.includes('json_block_upload') || (promptOrParams[1] && promptOrParams[1].inlineData && promptOrParams[1].inlineData.data === 'json_block_upload')) {
               mockResponse = '```json\n{"provider": "Mock", "amount": 10, "emissions": 5, "period": "2023"}\n```';
            } else if (promptString.includes('markdown_block_upload') || (promptOrParams[1] && promptOrParams[1].inlineData && promptOrParams[1].inlineData.data === 'markdown_block_upload')) {
               mockResponse = '```\n{"provider": "Mock", "amount": 10, "emissions": 5, "period": "2023"}\n```';
            } else if (promptString.includes('uploaded document') || (promptOrParams[0] && typeof promptOrParams[0] === 'string' && promptOrParams[0].includes('uploaded document'))) {
               mockResponse = JSON.stringify({ provider: 'Mock', amount: 10, emissions: 5, period: '2023' });
            } else if (promptString.includes('json_block')) {
               mockResponse = '```json\n{"category": "Transportation", "amount": 2.5}\n```';
            } else if (promptString.includes('markdown_block')) {
               mockResponse = '```\n{"category": "Transportation", "amount": 2.5}\n```';
            } else {
               mockResponse = JSON.stringify({ category: 'Transportation', amount: 2.5, unit: 'kg CO₂' });
            }

            return Promise.resolve({
              response: { text: () => mockResponse },
            });
          }),
        }),
      };
    }),
  };
});

describe('Gemini Server Actions Integration', () => {
  it('askAICoach returns conversational response text', async () => {
    const history = [{ role: 'user', content: 'Hello' }];
    const response = await askAICoach(history, 'How can I reduce my carbon footprint?');
    expect(response).toBe('Mocked AI Response');
  });

  it('parseLogActivity extracts structured emission metrics from natural language', async () => {
    const result = await parseLogActivity('I drove 10km');
    expect(result.category).toBe('Transportation');
    expect(result.amount).toBe(2.5);
  });

  it('simulateFutureScenario computes projected savings and equivalence metrics', async () => {
    const result = await simulateFutureScenario('What if I bike to work?');
    expect(result.savings).toBeDefined();
  });

  it('extractUploadData parses billing details and emissions from document payloads', async () => {
    const result = await extractUploadData('Mock document text...', 'text/plain');
    expect(result.provider).toBeDefined();
  });

  describe('Error handling & fallbacks', () => {
    it('askAICoach returns graceful notification on network failure', async () => {
       const res = await askAICoach([], 'throw_error');
       expect(res).toContain("Unable to establish advisory service connection");
    });
    it('parseLogActivity returns default fallback metrics when generation throws', async () => {
       const res = await parseLogActivity('throw_error');
       expect(res.category).toBe("Activity");
    });
    it('simulateFutureScenario propagates formatted error on failure', async () => {
       await expect(simulateFutureScenario('throw_error')).rejects.toThrow("Failed to compute scenario impact metrics");
    });
    it('extractUploadData propagates formatted error when document analysis fails', async () => {
       await expect(extractUploadData('throw_error', 'text/plain')).rejects.toThrow("Failed to extract structured metrics from document");
    });
  });

  describe('Markdown block normalization', () => {
    it('parseLogActivity sanitizes json fenced blocks', async () => {
       const res = await parseLogActivity('json_block');
       expect(res.category).toBe("Transportation");
    });
    it('parseLogActivity sanitizes generic code blocks', async () => {
       const res = await parseLogActivity('markdown_block');
       expect(res.category).toBe("Transportation");
    });
    it('simulateFutureScenario sanitizes json fenced blocks', async () => {
       const res = await simulateFutureScenario('json_block_scenario');
       expect(res.savings).toBe(100);
    });
    it('simulateFutureScenario sanitizes generic code blocks', async () => {
       const res = await simulateFutureScenario('markdown_block_scenario');
       expect(res.savings).toBe(100);
    });
    it('extractUploadData sanitizes json fenced blocks', async () => {
       const res = await extractUploadData('json_block_upload', 'text/plain');
       expect(res.provider).toBe("Mock");
    });
    it('extractUploadData sanitizes generic code blocks', async () => {
       const res = await extractUploadData('markdown_block_upload', 'text/plain');
       expect(res.provider).toBe("Mock");
    });
  });
});



