import { SvgIcon, SvgIconProps } from '@mui/material';

const Logo = (props: SvgIconProps) => {
  return (
    <SvgIcon viewBox="0 0 100 100" {...props}>
      {/* Background Circle */}
      <path
        d="M50 0c27.613 0 50 22.386 50 50 0 27.615-22.387 50-50 50-27.614 0-50-22.385-50-50C0 22.386 22.386 0 50 0z"
        fill="#3498DB"
      />

      {/* Trash Body */}
      <path d="M74.736 100L80 50H20l5.263 50z" fill="#EBEDEE" />
      <path d="M50 100V50H20l5.172 50z" fill="#C3C9CD" />

      {/* Lid */}
      <path
        d="M50 44c16.568 0 30 2.687 30 6 0 3.314-13.432 6-30 6-16.568 0-30-2.686-30-6 0-3.313 13.432-6 30-6z"
        fill="#EBEDEE"
      />

      {/* Decorative parts */}
      <path d="M50 56l10.5-11L70 54.5C64.7 55.4 57.7 56 50 56z" fill="#F1C40E" />
      <path
        d="M30.978 54.639L46 39.615 61.895 55.51C57.9 55.8 54 56 50 56c-7.2 0-13.8-.5-19-1.36z"
        fill="#fff"
      />

      {/* Legs */}
      <path d="M28 65a2 2 0 0 1 4 0l1.628 35h-4L28 65z" fill="#95A5A6" />
      <path d="M68 65a2 2 0 0 1 4 0l-1.628 35h-4L68 65z" fill="#BDC3C7" />
      <path d="M46 66a2 2 0 0 1 4 0l-.79 34h-4L46 66z" fill="#BDC3C7" />
      <path d="M39 66a2 2 0 0 1 4 0l.791 34h-4L39 66z" fill="#95A5A6" />
    </SvgIcon>
  );
};

export default Logo;
