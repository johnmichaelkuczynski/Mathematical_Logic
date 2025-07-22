import { ScrollArea } from "@/components/ui/scroll-area";
import { bookContent as paperContent } from "@shared/book-content";

// Create a comprehensive table of contents based on the Mathematical Logic content
const createTableOfContents = () => {
  const tableOfContents: Array<{ id: string; title: string; level: number }> = [
    // Course 1: Propositional Logic
    { id: "propositional-logic", title: "Course 1: Propositional Logic", level: 0 },
    { id: "truth-tables-validity", title: "Lecture 1: Introduction to Truth Tables and Validity", level: 1 },
    { id: "homework1-truth-tables", title: "Homework Assignment 1: Truth Tables and Validity", level: 2 },
    { id: "answer-key-1", title: "Answer Key: Truth Tables and Validity Homework", level: 2 },
    { id: "natural-deduction", title: "Lecture 2: Natural Deduction Systems", level: 1 },
    { id: "homework2-natural-deduction", title: "Homework Assignment 2: Natural Deduction", level: 2 },
    { id: "answer-key-2", title: "Answer Key: Natural Deduction Homework", level: 2 },
    { id: "resolution-method", title: "Lecture 3: The Resolution Method", level: 1 },
    { id: "homework3-resolution", title: "Homework Assignment 3: Resolution Method", level: 2 },
    { id: "answer-key-3", title: "Answer Key: Resolution Method Homework", level: 2 },
    
    // Course 2: First-order Predicate Logic
    { id: "first-order-logic", title: "Course 2: First-order Predicate Logic", level: 0 },
    { id: "syntax-semantics", title: "Lecture 1: Syntax and Semantics of First-Order Logic", level: 1 },
    { id: "homework4-syntax", title: "Homework Assignment 1: First-Order Logic Syntax and Semantics", level: 2 },
    { id: "answer-key-4", title: "Answer Key: First-Order Logic Syntax and Semantics", level: 2 },
    { id: "quantifiers-variables", title: "Lecture 2: Quantifiers and Variables", level: 1 },
    { id: "homework5-quantifiers", title: "Homework Assignment 2: Quantifiers and Variables", level: 2 },
    { id: "answer-key-5", title: "Answer Key: Quantifiers and Variables", level: 2 },
    { id: "first-order-theories", title: "Lecture 3: First-Order Theories", level: 1 },
    { id: "homework6-theories", title: "Homework Assignment 3: First-Order Theories", level: 2 },
    { id: "answer-key-6", title: "Answer Key: First-Order Theories", level: 2 },
    
    // Course 3: Set Theory
    { id: "set-theory", title: "Course 3: Set Theory", level: 0 },
    { id: "naive-set-theory", title: "Lecture: Introduction to Naive Set Theory", level: 1 },
    { id: "homework7-naive-sets", title: "Homework Assignment 1: Naive Set Theory", level: 2 },
    { id: "answer-key-7", title: "Answer Key: Naive Set Theory Homework", level: 2 },
    { id: "natural-numbers", title: "Lecture: The Nature of Natural Numbers", level: 1 },
    { id: "homework8-natural-numbers", title: "Homework Assignment: The Nature of Natural Numbers", level: 2 },
    { id: "answer-key-8", title: "Answer Key: The Nature of Natural Numbers", level: 2 },
    { id: "zero-successor", title: "Lecture: Defining Zero and the Successor Operation", level: 1 },
    { id: "homework9-zero-successor", title: "Homework Assignment: Zero and Succession", level: 2 },
    { id: "answer-key-9", title: "Answer Key: Zero and Succession", level: 2 },
    { id: "set-theoretic-operations", title: "Lecture: Set-theoretic Reconstructions of Arithmetical Operations", level: 1 },
    { id: "homework10-operations", title: "Homework Assignment: Set-theoretic Operations", level: 2 },
    { id: "answer-key-10", title: "Answer Key: Set-theoretic Operations", level: 2 },
    { id: "ordered-pairs", title: "Lecture: Set-Theoretic Construction of Ordered Pairs", level: 1 },
    { id: "homework11-ordered-pairs", title: "Homework Assignment: Ordered Pairs", level: 2 },
    { id: "answer-key-11", title: "Answer Key: Ordered Pairs", level: 2 },
    { id: "mathematical-induction", title: "Lecture: Mathematical Induction - From Sets to Sequences", level: 1 },
    { id: "homework12-induction", title: "Homework Assignment: Mathematical Induction", level: 2 },
    { id: "answer-key-12", title: "Answer Key: Mathematical Induction", level: 2 },
    { id: "transfinite-induction", title: "Lecture: Transfinite Induction - Beyond the Natural Numbers", level: 1 },
    { id: "homework13-transfinite", title: "Homework Assignment: Transfinite Induction", level: 2 },
    { id: "answer-key-13", title: "Answer Key: Transfinite Induction", level: 2 },
    { id: "continuum-hypothesis", title: "Lecture: The Continuum Hypothesis - Foundations", level: 1 },
    { id: "homework14-continuum", title: "Homework Assignment: Foundations of the Continuum Hypothesis", level: 2 },
    { id: "answer-key-14", title: "Answer Key: Foundations of the Continuum Hypothesis", level: 2 },
    { id: "axiom-of-choice", title: "Lecture: Axiom of Choice and Related Concepts", level: 1 },
    { id: "homework15-choice", title: "Homework Assignment: Axiom of Choice and Related Concepts", level: 2 },
    { id: "answer-key-15", title: "Answer Key: Axiom of Choice and Related Concepts", level: 2 },
    
    // Course 4: Proof Techniques
    { id: "proof-techniques", title: "Course 4: Proof Techniques", level: 0 },
    { id: "direct-proof", title: "Lecture: Direct Proof - The Foundation of Mathematical Reasoning", level: 1 },
    { id: "homework16-direct", title: "Homework Assignment: Direct Proof", level: 2 },
    { id: "answer-key-16", title: "Answer Key: Direct Proof", level: 2 },
    { id: "proof-contradiction", title: "Lecture: Proof by Contradiction - When Direct Proof Fails", level: 1 },
    { id: "homework17-contradiction", title: "Homework Assignment: Proof by Contradiction", level: 2 },
    { id: "answer-key-17", title: "Answer Key: Proof by Contradiction", level: 2 },
    { id: "proof-induction", title: "Lecture: Proof by Mathematical Induction", level: 1 },
    { id: "homework18-proof-induction", title: "Homework Assignment: Mathematical Induction", level: 2 },
    { id: "answer-key-18", title: "Answer Key: Mathematical Induction", level: 2 },
    { id: "structural-induction", title: "Lecture: Structural Induction - Reasoning About Recursive Structures", level: 1 },
    { id: "answer-key-19", title: "Answer Key: Structural Induction", level: 2 }
  ];
  
  return tableOfContents;
};

const tableOfContents = createTableOfContents();



export default function NavigationSidebar() {
  const handleNavClick = (id: string) => {
    console.log(`Clicking navigation item: ${id}`);
    
    // First try to find exact ID match
    let element = document.getElementById(id);
    console.log(`Found element by ID: ${!!element}`);
    
    // If not found, try to find the content by searching text
    if (!element) {
      const titleMap: { [key: string]: string } = {
        "week1": "Week 1: Basic Concepts, Notation, and Logical Operators",
        "intro-logic": "Introduction to Logic",
        "basic-concepts": "Basic Concepts",
        "logical-symbols": "Basic Logical Symbols",
        "material-strict": "Material vs. Strict Implication",
        "translation-practice": "Translation Practice",
        "practice-exercises": "Practice Exercises",
        "homework1": "Homework 1",
        "homework1-answers": "Homework 1",
        "propositional-calculus": "Propositional Calculus",
        "week2": "Week 2:",
        "constructing-formulas": "well-formed formulas",
        "evaluating-truth": "truth values",
        "valid-inferences": "valid inferences",
        "truth-tables": "Truth Tables",
        "systematic-method": "systematically",
        "truth-table-negation": "Negation",
        "conjunction": "Conjunction",
        "disjunction": "Disjunction",
        "conditional": "Conditional",
        "elementary-proofs": "Elementary Proofs",
        "modus-ponens": "Modus Ponens",
        "modus-tollens": "Modus Tollens",
        "double-negation": "Double Negation",
        "homework2": "Homework 2",
        "homework2-answers": "Homework 2",
        "boolean-algebra": "Boolean Algebra",
        "week3": "Week 3:",
        "intro-boolean": "Introduction to Boolean",
        "basic-operations": "Basic Operations",
        "fundamental-laws": "Fundamental Laws",
        "boolean-functions": "Boolean Functions",
        "boolean-simplification": "Boolean Expressions",
        "logic-gates": "Logic Gates",
        "homework3": "Homework 3",
        "homework3-answers": "Homework 3",
        "midterm": "First Midterm Examination",
        "midterm-answers": "First Midterm",
        "predicate-logic": "Predicate Logic",
        "week4": "Week 4:",
        "predicates-functions": "Predicates and Functions",
        "quantifiers": "Quantifiers",
        "translation-predicate": "Translation into Predicate",
        "homework4": "Homework 4",
        "homework4-answers": "Homework 4",
        "advanced-quantification": "Advanced Quantification",
        "week5": "Week 5:",
        "multiple-quantifiers": "Multiple Quantifiers",
        "uniqueness": "Uniqueness",
        "mathematical-statements": "Mathematical Statements",
        "epsilon-delta": "Epsilon-Delta",
        "homework5": "Homework 5",
        "homework5-answers": "Homework 5",
        "models-proofs": "Models and Proofs",
        "week6": "Week 6:",
        "semantic-concepts": "Semantic Concepts",
        "consistency": "Consistency",
        "homework6": "Homework 6",
        "homework6-answers": "Homework 6",
        "final-exam": "Final Examination",
        "final-answers": "Final Examination",
        "recursivity": "Recursivity"
      };
      
      const searchText = titleMap[id];
      console.log(`Searching for text: ${searchText}`);
      
      if (searchText) {
        // Find all elements containing this text in the document content area
        const contentArea = document.querySelector('[data-document-content]');
        if (contentArea) {
          const allElements = contentArea.querySelectorAll('h1, h2, h3, p');
          for (let i = 0; i < allElements.length; i++) {
            const el = allElements[i];
            if (el.textContent?.includes(searchText)) {
              element = el as HTMLElement;
              console.log(`Found element by text search: ${el.tagName}`);
              break;
            }
          }
        }
      }
    }
    
    if (element) {
      console.log(`Scrolling to element: ${element.tagName}#${element.id || 'no-id'}`);
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      
      // Add a temporary highlight to show the user where they landed
      element.style.backgroundColor = '#fef3c7';
      setTimeout(() => {
        element.style.backgroundColor = '';
      }, 2000);
    } else {
      console.log(`No element found for navigation ID: ${id}`);
    }
  };

  return (
    <aside className="w-48 bg-card shadow-sm border-r border-border sticky top-16 h-[calc(100vh-280px)]">
      <div className="p-3 h-full flex flex-col">
        <h3 className="font-inter font-semibold text-sm text-foreground mb-3 flex-shrink-0">
          Table of Contents
        </h3>
        <ScrollArea className="flex-1 h-full">
          <div className="pr-2">
            <nav className="space-y-1">
              {tableOfContents.map((entry) => (
                <button
                  key={entry.id}
                  onClick={() => handleNavClick(entry.id)}
                  className={`block w-full text-left px-2 py-1.5 text-xs hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-700 dark:hover:text-blue-300 rounded transition-colors font-normal ${
                    entry.level === 0 ? 'text-slate-800 dark:text-slate-200' : 
                    entry.level === 1 ? 'pl-4 text-slate-700 dark:text-slate-300' : 
                    'pl-6 text-slate-700 dark:text-slate-300'
                  }`}
                  title={entry.title}
                >
                  <span className="block text-xs leading-tight whitespace-normal">
                    {entry.title}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </ScrollArea>
      </div>
    </aside>
  );
}
