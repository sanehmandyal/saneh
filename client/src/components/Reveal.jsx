// Lightweight wrapper kept for compatibility across secondary pages without bundling heavy scroll-animation libraries.
export default function Reveal({ children, className = "", as: Tag = "div", delay: _delay, y: _y, ...rest }) {
  return (
    <Tag className={className} {...rest}>
      {children}
    </Tag>
  );
}
