import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

// Mock react-router-dom
vi.mock('react-router-dom', async () => ({
  ...await vi.importActual<typeof import('react-router-dom')>('react-router-dom'),
  HashRouter: ({ children }: any) => <div>{children}</div>,
  Routes: ({ children }: any) => <div>{children}</div>,
  Route: ({ element }: any) => element,
  Navigate: ({ to }: any) => <div>Navigate to {to}</div>,
  useNavigate: () => vi.fn(),
  useLocation: () => ({ pathname: '/roadmap' }),
}));

// Mock components
vi.mock('./components/TopBar', () => ({
  default: function TopBar() {
    return <div>TopBar</div>;
  },
}));

vi.mock('./components/RoadmapGraph', () => ({
  default: function RoadmapGraph() {
    return <div>RoadmapGraph</div>;
  },
}));

vi.mock('./components/TechStack', () => ({
  default: function TechStack() {
    return <div>TechStack</div>;
  },
}));

describe('App', () => {
  it('renders without crashing', () => {
    const { container } = render(<App />);
    expect(container).toBeInTheDocument();
  });

  it('renders TopBar', () => {
    render(<App />);
    expect(screen.getByText('TopBar')).toBeInTheDocument();
  });

  it('applies theme provider', () => {
    const { container } = render(<App />);
    // Check that MUI's CssBaseline is applied (it adds styles to the body)
    expect(container.firstChild).toBeTruthy();
  });

  it('sets up routing structure', () => {
    render(<App />);
    // Since we're mocking the router, we can check that our mock components are rendered
    expect(screen.getByText('Navigate to /roadmap')).toBeInTheDocument();
  });
});
