import * as webVitals from 'web-vitals';
import reportWebVitals from './reportWebVitals';

// Mock web-vitals module
vi.mock('web-vitals', () => ({
  getCLS: vi.fn(),
  getFID: vi.fn(),
  getFCP: vi.fn(),
  getLCP: vi.fn(),
  getTTFB: vi.fn(),
}));

describe('reportWebVitals', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should call web vitals functions when onPerfEntry is a function', async () => {
    const mockOnPerfEntry = vi.fn();
    
    reportWebVitals(mockOnPerfEntry);
    await vi.dynamicImportSettled();

    expect(webVitals.getCLS).toHaveBeenCalledWith(mockOnPerfEntry);
    expect(webVitals.getFID).toHaveBeenCalledWith(mockOnPerfEntry);
    expect(webVitals.getFCP).toHaveBeenCalledWith(mockOnPerfEntry);
    expect(webVitals.getLCP).toHaveBeenCalledWith(mockOnPerfEntry);
    expect(webVitals.getTTFB).toHaveBeenCalledWith(mockOnPerfEntry);
  });

  it('should not call web vitals functions when onPerfEntry is not provided', () => {
    reportWebVitals();

    expect(webVitals.getCLS).not.toHaveBeenCalled();
    expect(webVitals.getFID).not.toHaveBeenCalled();
    expect(webVitals.getFCP).not.toHaveBeenCalled();
    expect(webVitals.getLCP).not.toHaveBeenCalled();
    expect(webVitals.getTTFB).not.toHaveBeenCalled();
  });

  it('should not call web vitals functions when onPerfEntry is null', () => {
    reportWebVitals(null as any);

    expect(webVitals.getCLS).not.toHaveBeenCalled();
    expect(webVitals.getFID).not.toHaveBeenCalled();
    expect(webVitals.getFCP).not.toHaveBeenCalled();
    expect(webVitals.getLCP).not.toHaveBeenCalled();
    expect(webVitals.getTTFB).not.toHaveBeenCalled();
  });

  it('should not call web vitals functions when onPerfEntry is not a function', () => {
    reportWebVitals('not a function' as any);

    expect(webVitals.getCLS).not.toHaveBeenCalled();
    expect(webVitals.getFID).not.toHaveBeenCalled();
    expect(webVitals.getFCP).not.toHaveBeenCalled();
    expect(webVitals.getLCP).not.toHaveBeenCalled();
    expect(webVitals.getTTFB).not.toHaveBeenCalled();
  });

  it('should handle empty object as parameter', () => {
    reportWebVitals({} as any);

    expect(webVitals.getCLS).not.toHaveBeenCalled();
    expect(webVitals.getFID).not.toHaveBeenCalled();
    expect(webVitals.getFCP).not.toHaveBeenCalled();
    expect(webVitals.getLCP).not.toHaveBeenCalled();
    expect(webVitals.getTTFB).not.toHaveBeenCalled();
  });

  it('should handle undefined as parameter', () => {
    reportWebVitals(undefined);

    expect(webVitals.getCLS).not.toHaveBeenCalled();
    expect(webVitals.getFID).not.toHaveBeenCalled();
    expect(webVitals.getFCP).not.toHaveBeenCalled();
    expect(webVitals.getLCP).not.toHaveBeenCalled();
    expect(webVitals.getTTFB).not.toHaveBeenCalled();
  });
});