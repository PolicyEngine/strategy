import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';

const mockRoot = { render: vi.fn(), unmount: vi.fn() };

// Mock App component
vi.mock('./App', () => ({
  default: function MockApp() {
    return <div>App</div>;
  },
}));

// Mock reportWebVitals
vi.mock('./reportWebVitals', () => ({ default: vi.fn() }));

// Mock console methods
const originalError = console.error;
const originalWarn = console.warn;

describe('index', () => {
  let rootElement: HTMLDivElement;

  beforeEach(() => {
    vi.resetModules();
    vi.spyOn(ReactDOM, 'createRoot').mockReturnValue(mockRoot);

    // Create a root element
    rootElement = document.createElement('div');
    rootElement.id = 'root';
    document.body.appendChild(rootElement);

    // Suppress console errors/warnings during tests
    console.error = vi.fn();
    console.warn = vi.fn();
  });

  afterEach(() => {
    // Clean up
    document.body.removeChild(rootElement);
    vi.restoreAllMocks();
    vi.clearAllMocks();
    
    // Restore console methods
    console.error = originalError;
    console.warn = originalWarn;
  });

  it('should render the app without crashing', async () => {
    // Import index.tsx (this will execute the code)
    await import('./index');

    // Check that createRoot was called with the root element
    expect(ReactDOM.createRoot).toHaveBeenCalledWith(rootElement);

    // Check that render was called
    expect(mockRoot.render).toHaveBeenCalled();
  });

  it('should render App in StrictMode', async () => {
    await import('./index');

    const renderCall = mockRoot.render.mock.calls[0][0];
    
    // Check that StrictMode wraps the App
    expect(renderCall.type).toBe(React.StrictMode);
    expect(renderCall.props.children.type.name).toBe('MockApp');
  });

  it('should call reportWebVitals', async () => {
    await import('./index');

    expect(reportWebVitals).toHaveBeenCalled();
  });

  it('should find the root element by id', async () => {
    // Remove the root element temporarily
    document.body.removeChild(rootElement);
    
    // Should throw an error or handle missing root gracefully
    vi.restoreAllMocks();
    await expect(import('./index')).rejects.toThrow();
    
    // Add it back for cleanup
    document.body.appendChild(rootElement);
  });
});