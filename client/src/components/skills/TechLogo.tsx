import {
  BarChart3,
  Binary,
  BrainCircuit,
  Code2,
  Cpu,
  GitBranch,
  LayoutTemplate,
  Radar,
  ScanEye,
  Sparkles,
  Wand2,
} from 'lucide-react';

export function TechLogo({ name }: { name: string }) {
  switch (name) {
    case 'React':
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="#38BDF8" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#38BDF8" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#38BDF8" />
          <path
            fill="#181818"
            d="M11.6 12.2H9.3v6.6H7.7v-6.6H5.4v-1.3h6.2v1.3zm5.1 6.7c-1.2 0-2.1-.5-2.5-1.1l1-.8c.4.4.9.7 1.5.7.7 0 1.1-.3 1.1-.8 0-.4-.3-.6-1-.9l-.5-.2c-1.1-.4-1.8-1-1.8-2.1 0-1.1.9-1.9 2.2-1.9 1 0 1.7.3 2.1 1l-1 .7c-.3-.4-.6-.5-1.1-.5-.5 0-.8.3-.8.6 0 .4.3.6.9.9l.5.2c1.3.5 2 1 2 2.2 0 1.2-1 2-2.6 2z"
          />
        </svg>
      );
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#FACC15" />
          <path
            fill="#181818"
            d="M10.8 16.9c0 1.3-.8 2-2.1 2-.9 0-1.5-.4-1.9-1l1.1-.7c.2.4.4.6.8.6.4 0 .7-.2.7-.9v-4.6h1.4v4.6zm3.8 2c-1.3 0-2.1-.6-2.5-1.4l1.1-.6c.3.5.7.8 1.4.8.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1-1.8-2.2 0-1.1.8-1.9 2.1-1.9.9 0 1.6.3 2 1.1l-1.1.7c-.2-.4-.5-.6-.9-.6-.4 0-.7.3-.7.6 0 .4.3.6 1 .9l.4.2c1.2.5 2 1.1 2 2.3 0 1.3-1 2-2.5 2z"
          />
        </svg>
      );
    case 'Vite':
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path fill="#38BDF8" d="M21 4.5L12.5 20a.6.6 0 0 1-1 0L3 4.5c-.3-.5.1-1.1.7-1l8.3 1.5 8.3-1.5c.6-.1 1 .5.7 1z" />
          <path fill="#FACC15" d="M15.8 3.2L9.8 4.4l-.6 6.4 2.4-.6-.7 3.7 2.2.7-.5 3.6 5.2-8.7-2.6.6.6-6.9z" />
        </svg>
      );
    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            fill="#38BDF8"
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.47 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.47 12 7 12z"
          />
        </svg>
      );
    case 'Framer Motion':
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path fill="#B8F2E6" d="M4 3h16v6h-8L4 3zm0 6h8l8 6H4V9zm0 6h8v6l-8-6z" />
        </svg>
      );
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            fill="#38BDF8"
            d="M11.9 2C6.8 2 7.1 4.2 7.1 4.2v2.3h4.9v.7H5.2S2 6.8 2 11.9c0 5.1 2.8 4.9 2.8 4.9h1.7v-2.4s-.1-2.8 2.8-2.8h4.8s2.7.1 2.7-2.6V4.6S17.2 2 11.9 2zm-2.7 1.5a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z"
          />
          <path
            fill="#B8F2E6"
            d="M12.1 22c5.1 0 4.8-2.2 4.8-2.2v-2.3H12v-.7h6.8S22 17.2 22 12.1c0-5.1-2.8-4.9-2.8-4.9h-1.7v2.4s.1 2.8-2.8 2.8H9.9s-2.7-.1-2.7 2.6v4.4S6.8 22 12.1 22zm2.7-1.5a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"
          />
        </svg>
      );
    case 'OpenCV':
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" strokeWidth="2.4" aria-hidden="true">
          <circle cx="12" cy="6.5" r="3.2" stroke="#FB7185" />
          <circle cx="7" cy="16" r="3.2" stroke="#A7F3D0" />
          <circle cx="17" cy="16" r="3.2" stroke="#38BDF8" />
        </svg>
      );
    case 'Git':
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="#F97316" strokeWidth="1.9" aria-hidden="true">
          <circle cx="7" cy="6" r="2.2" />
          <circle cx="7" cy="18" r="2.2" />
          <circle cx="17" cy="10" r="2.2" />
          <path d="M7 8.2v7.6M9 7l6.2 2.2" />
        </svg>
      );
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 fill-[#F1F5F9]" aria-hidden="true">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      );
    case 'VS Code':
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            fill="#38BDF8"
            d="M17.5 2.5L9.1 10.2 4.6 6.8 3 7.8v8.4l1.6 1 4.5-3.4 8.4 7.7L21 20V4l-3.5-1.5zm0 4.7v9.6L12.1 12l5.4-4.8z"
          />
        </svg>
      );
    case 'Google Stitch':
      return <Wand2 className="h-3.5 w-3.5 shrink-0 text-[#B8F2E6]" aria-hidden="true" />;
    case 'Computer Vision':
      return <ScanEye className="h-3.5 w-3.5 shrink-0 text-[#B8F2E6]" aria-hidden="true" />;
    case 'Data Analysis':
      return <BarChart3 className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" aria-hidden="true" />;
    case 'Recharts':
      return <BarChart3 className="h-3.5 w-3.5 shrink-0 text-[#A7F3D0]" aria-hidden="true" />;
    case 'Lucide React':
      return <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#B8F2E6]" aria-hidden="true" />;
    case 'Responsive Design':
      return <LayoutTemplate className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" aria-hidden="true" />;
    case 'DSA':
      return <Binary className="h-3.5 w-3.5 shrink-0 text-[#B8F2E6]" aria-hidden="true" />;
    case 'Operating Systems':
      return <Cpu className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" aria-hidden="true" />;
    case 'AI Search Algorithms':
      return <BrainCircuit className="h-3.5 w-3.5 shrink-0 text-[#A7F3D0]" aria-hidden="true" />;
    case 'YOLOv8':
      return <Radar className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" aria-hidden="true" />;
    case 'Git Bash':
      return <GitBranch className="h-3.5 w-3.5 shrink-0 text-[#B8F2E6]" aria-hidden="true" />;
    default:
      return <Code2 className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" aria-hidden="true" />;
  }
}
