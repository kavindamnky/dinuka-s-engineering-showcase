import React, { createContext, useContext, useState, useEffect } from "react";

interface ScrollContextType {
  activeSection: string;
  setActiveSection: (section: string) => void;
  isScrolling: boolean;
}

const ScrollContext = createContext<ScrollContextType | undefined>(undefined);

const SECTIONS = ["top", "projects", "experience", "about", "skills", "education", "contact"];

export const ScrollProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeSection, setActiveSection] = useState("top");
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const handleScrollStart = () => {
      setIsScrolling(true);
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsScrolling(false);
      }, 200);
    };

    window.addEventListener("scroll", handleScrollStart, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScrollStart);
      clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -40% 0px",
        threshold: 0.1,
      },
    );

    SECTIONS.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <ScrollContext.Provider value={{ activeSection, setActiveSection, isScrolling }}>
      {children}
    </ScrollContext.Provider>
  );
};

export const useScrollSection = () => {
  const context = useContext(ScrollContext);
  if (!context) {
    throw new Error("useScrollSection must be used within a ScrollProvider");
  }
  return context;
};
