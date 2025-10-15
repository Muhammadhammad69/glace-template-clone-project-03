"use client";

import { Menu, X } from "lucide-react";
import type { Variants } from "motion/react";
import { stagger } from "motion/react";
import * as motion from "motion/react-client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function Variants() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { height } = useDimensions(containerRef);

  return (
    <div>
      <div>
        <motion.nav
          initial={false}
          animate={isOpen ? "open" : "closed"}
          custom={height}
          ref={containerRef}
          style={nav}
        >
          <motion.div variants={sidebarVariants} />
          <Navigation />
          <MenuToggle isOpen={isOpen} toggle={() => setIsOpen(!isOpen)} />
        </motion.nav>
      </div>
    </div>
  );
}

const menuItemsLists = [
  {
    id: 1,
    label: "Home",
    href: "/",
  },
  {
    id: 2,
    label: "About",
    href: "/about",
  },
  {
    id: 3,
    label: "Flavour",
    href: "/flavour",
  },
  {
    id: 5,
    label: "Press",
    href: "/blogs"
  },
  {
    id: 6,
    label: "Contact",
    href: "/contact",
  }
]

const listVariants: Variants = {
  open: {
    backgroundColor: "var(--color-light-blue)",
    transition: { duration: 0.3 },
  },
  closed: {
    backgroundColor: "transparent",
    transition: { duration: 0.3 },
  },
};

const navVariants = {
  open: {
    transition: { delayChildren: stagger(0.07, { startDelay: 0.2 }) },
  },
  closed: {
    transition: { delayChildren: stagger(0.05, { from: "last" }) },
  },
};

const Navigation = () => (
  <motion.ul style={list} variants={{ ...navVariants, ...listVariants }}>
    {menuItemsLists.map((item, i) => (
      <MenuItem label={item.label} href={item.href} key={i} />
    ))}
  </motion.ul>
);

const itemVariants = {
  open: {
    y: 0,
    opacity: 1,
    transition: {
      y: { stiffness: 1000, velocity: -100 },
    },
  },
  closed: {
    y: 50,
    opacity: 0,
    transition: {
      y: { stiffness: 1000 },
    },
  },
};



const MenuItem = ({ label, href }: { label: string, href:string }) => {
  // const border = `2px solid ${colors[i]}`;
  return (
    <motion.li
      style={listItem}
      variants={itemVariants}
      whileHover={{ scale: 1.1, color: "white", rotate: -5, }}
      whileTap={{ scale: 0.95, rotate: -5, color: "var(--color-pink-color)" }}
    >
      <Link href={href}>{label}</Link>
    </motion.li>
  );
};

const sidebarVariants: Variants = {
  open: (height = 1000) => ({
    clipPath: `circle(${height * 2 + 200}px at 40px 40px)`,
    transition: {
      type: "spring",
      stiffness: 20,
      restDelta: 2,
    },
  }),
  closed: {
    clipPath: "circle(30px at 40px 40px)",
    transition: {
      delay: 0.2,
      type: "spring",
      stiffness: 400,
      damping: 40,
    },
  },
};

// interface PathProps {
//   d?: string;
//   variants: Variants;
//   transition?: { duration: number };
// }

// const Path = (props: PathProps) => (
//   <motion.path
//     fill="transparent"
//     strokeWidth="3"
//     stroke="hsl(0, 0%, 18%)"
//     strokeLinecap="round"
//     {...props}
//   />
// );

const MenuToggle = ({
  toggle,
  isOpen,
}: {
  toggle: () => void;
  isOpen: boolean;
}) => (
  <motion.button
    style={toggleContainer}
    onClick={toggle}
    whileTap={{ scale: 0.9 }}
    className="flex items-center justify-center"
  >
    <motion.div
      key={isOpen ? "close" : "menu"}
      initial={{ opacity: 0, rotate: -45 }}
      animate={{ opacity: 1, rotate: 0 }}
      exit={{ opacity: 0, rotate: 45 }}
      transition={{ duration: 0.2 }}
    >
      {isOpen ? (
        <>
          <X size={28} strokeWidth={2.5} color="#222" className="hidden xs:block" />
          <X size={24} strokeWidth={2.5} color="#222" className="block xs:hidden"/>
        </>
      ) : (
        <>
          <Menu size={28} strokeWidth={2.5} color="#222" className="hidden xs:block" />
          <Menu size={24} strokeWidth={2.5} color="#222" className="block xs:hidden"/>
        </>
      )}
    </motion.div>
  </motion.button>
);

/**
 * ==============   Styles   ================
 */

// const container: React.CSSProperties = {
//   position: "relative",
//   display: "flex",
//   justifyContent: "flex-start",
//   alignItems: "stretch",
//   flex: 1,
//   width: 500,
//   maxWidth: "100%",
//   height: 400,
//   backgroundColor: "var(--accent)",
//   borderRadius: 20,
//   overflow: "hidden",
// };

const nav: React.CSSProperties = {};

// const background: React.CSSProperties = {
//   backgroundColor: "#f5f5f5",
//   position: "absolute",
//   top: 0,
//   left: 0,
//   bottom: 0,
//   width: 300,
// };

const toggleContainer: React.CSSProperties = {
  outline: "none",
  border: "none",
  WebkitUserSelect: "none",
  MozUserSelect: "none",
  cursor: "pointer",
  // position: "absolute",
  // top: 18,
  // left: 15,
  // width: 50,
  // height: 50,
  // borderRadius: "50%",
  background: "transparent",
};

const list: React.CSSProperties = {
  listStyle: "none",
  padding: 25,
  margin: 0,
  position: "absolute",
  top: 80,
  left: 0,
  backgroundColor: "var(--color-light-blue)",
  width: "100%",
  borderRadius: "25px",
};

const listItem: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-start",
  padding: 0,
  margin: 0,
  listStyle: "none",
  marginBottom: 20,
  cursor: "pointer",
  fontSize: "18px",
  color: "var(--color-dark-blue)",
  fontWeight: "bold",
  fontFamily: "var(--font-oswald-sans)",
};

// const iconPlaceholder: React.CSSProperties = {
//   width: 40,
//   height: 40,
//   borderRadius: "50%",
//   flex: "40px 0",
//   marginRight: 20,
// };

// const textPlaceholder: React.CSSProperties = {
//   borderRadius: 5,
//   width: 200,
//   height: 20,
//   flex: 1,
// };

/**
 * ==============   Utils   ================
 */

// Naive implementation - in reality would want to attach
// a window or resize listener. Also use state/layoutEffect instead of ref/effect
// if this is important to know on initial client render.
// It would be safer to  return null for unmeasured states.
const useDimensions = (ref: React.RefObject<HTMLDivElement | null>) => {
  const dimensions = useRef({ width: 0, height: 0 });

  useEffect(() => {
    if (ref.current) {
      dimensions.current.width = ref.current.offsetWidth;
      dimensions.current.height = ref.current.offsetHeight;
    }
  }, [ref]);

  return dimensions.current;
};
