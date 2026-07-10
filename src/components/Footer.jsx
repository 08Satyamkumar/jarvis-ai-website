
import Section from "./Section";
import { socials } from "../constants";

const Footer = () => {
  return (
    <Section crosses className="!px-0 !py-10">
      <div className="container flex flex-col items-center gap-4">
        <p className="caption text-n-4">
          © {new Date().getFullYear()} JARVIS. All Rights Reserved.
        </p>
        <p className="caption text-n-4">
          Designed by{" "}
          <a
            href="https://vector-ai-solution.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-color-1 hover:underline transition-colors"
          >
            Vector.Ai
          </a>
        </p>
      </div>
    </Section>
  );
};

export default Footer;
