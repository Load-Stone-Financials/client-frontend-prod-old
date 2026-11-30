/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */

import { type FC } from "react";
import { Link } from "react-router-dom";

type Props = {
  type?: any;
  classes: string;
  url?: string;
  onClick?: () => void;
  route?: string;
  title?: string;
  icon?: string;
  disabled?: boolean;
  style?: any;
  loading?: boolean;
  content: string;
};

const Button: FC<Props> = (props) => {
  const {
    classes,
    onClick,
    loading,
    content,
    disabled,
    icon,
    title,
    url,
    route,
    type,
    style,
    ...otherProps
  } = props;

  function createRippleEffect(event: React.MouseEvent) {
    const button = event.currentTarget;
    const ripple = document.createElement("span");
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.classList.add("ripple");

    button.appendChild(ripple);
    setTimeout(() => {
      ripple.remove();
    }, 600);
  }

  if (onClick) {
    return (
      <button
        type={type || "button"}
         className={'btn' + (classes ? ' ' + classes : '')}
        onClick={(e) => {
          createRippleEffect(e);
          onClick();
        }}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        title={title}
        style={style}
        {...otherProps}
      >
        {loading ? (
          <>
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-solid border-current border-t-transparent" aria-hidden="true"></span>
            <span className="sr-only">Loading</span>
          </>
        ) : (
          <>
            {icon && <i className={`icon-${icon}`} aria-hidden="true"></i>}
            {content}
          </>
        )}
      </button>
    );
  }

  // Navigation: render a real link styled as a button, so it is announced as
  // a link, works with middle-click, and actually navigates.
  const to = route ?? url;
  if (to && !disabled && !loading) {
    return (
      <Link
        to={to}
        className={'btn' + (classes ? ' ' + classes : '')}
        title={title}
        style={style}
      >
        {icon && <i className={`icon-${icon}`} aria-hidden="true"></i>}
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type || "button"}
      className={'btn' + (classes ? ' ' + classes : '')}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      title={title}
      style={style}
      {...otherProps}
    >
      {loading ? (
        <>
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-solid border-current border-t-transparent" aria-hidden="true"></span>
          <span className="sr-only">Loading</span>
        </>
      ) : (
        <>
          {icon && <i className={`icon-${icon}`} aria-hidden="true"></i>}
          {content}
        </>
      )}
    </button>
  );
};

export default Button;
