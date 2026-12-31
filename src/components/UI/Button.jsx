const variants = {
  primary: { backgroundColor: 'var(--accent)', color: 'white' },
  secondary: { backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)' },
};

// Rend un lien quand `href` est fourni, sinon un bouton.
const Button = ({ children, className = '', variant = 'primary', ...props }) => {
  const Tag = props.href ? 'a' : 'button';

  return (
    <Tag
      className={`btn px-6 py-3 rounded-lg font-semibold flex items-center justify-center ${className}`}
      style={variants[variant]}
      {...props}
    >
      {children}
    </Tag>
  );
};

export default Button;
