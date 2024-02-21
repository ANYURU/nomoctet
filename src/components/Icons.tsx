import { LucideProps } from "lucide-react";

export const Icons = {
  logo: (props: LucideProps) => {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="55"
        height="54"
        viewBox="0 0 55 54"
        fill="none"
      >
        <path d="M4 31L47 12V54" stroke="#FF8A00" strokeWidth="15" />
        <path
          d="M32.9838 33.1532L15.0574 43.6109L26.0946 49.515L32.9838 33.1532Z"
          fill="#FF8A00"
          stroke="#FF8A00"
        />
      </svg>
    );
  },
};
