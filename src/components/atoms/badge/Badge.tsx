import { badgeCVA, type BadgeVariants } from './variant';
import clsx from 'clsx';

type BadgeProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  BadgeVariants & {
    children: React.ReactNode;
    className?: string;
  };

const Badge: React.FC<BadgeProps> = ({
  children,
  className,
  variant = 'default', 
  type = 'button',     
  ...props
}) => {
  return (
    <button
      type={type}
      className={clsx(badgeCVA({ variant }), className)}
      {...props}
    >
      {children}
    </button>
  );
};

export default Badge;
