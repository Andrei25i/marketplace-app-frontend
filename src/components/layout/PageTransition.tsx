import { motion } from "motion/react";
import { useMatches } from "react-router-dom";
import type { ReactNode } from "react";
import { fadeInUp } from "@/theme/motion";

type PageTransitionProps = {
  children: ReactNode;
};

const isTransitionGroup = (handle: unknown) =>
  typeof handle === "object" && handle !== null && "transitionGroup" in handle;

const PageTransition = ({ children }: PageTransitionProps) => {
  const matches = useMatches();
  const group = matches.find((match) => isTransitionGroup(match.handle));
  const transitionKey = (group ?? matches.at(-1))?.id;

  return (
    <motion.div
      key={transitionKey}
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
