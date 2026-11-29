// Medium logo mark (three ellipses), drawn as outlines to match the lucide icons in the footer.
const MediumIcon = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
    {...props}
  >
    <ellipse cx="7" cy="12" rx="5.5" ry="5.5" />
    <ellipse cx="16.5" cy="12" rx="2.5" ry="5.2" />
    <line x1="21.5" y1="7.5" x2="21.5" y2="16.5" strokeLinecap="round" />
  </svg>
);

export default MediumIcon;
