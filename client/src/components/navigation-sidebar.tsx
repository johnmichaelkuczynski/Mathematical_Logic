import { ScrollArea } from "@/components/ui/scroll-area";
import { allBooks } from "@shared/all-books";

interface NavigationSidebarProps {
  bookIndex?: number;
}

// Create a comprehensive table of contents based on book index
const createTableOfContents = (bookIndex: number = 0) => {
  if (bookIndex === 1) {
    // Book 2: Formal Languages and Computation - Complete navigation
    return [
      { id: "course-1-formal-language-theory", title: "Course 1: Formal Language Theory", level: 0 },
      { id: "lecture-1-regular-languages", title: "Lecture 1: Regular Languages", level: 1 },
      { id: "homework-regular-languages", title: "Homework 1: Regular Languages", level: 2 },
      { id: "answer-key-regular-languages", title: "Answer Key: Regular Languages", level: 2 },
      { id: "lecture-2-context-free", title: "Lecture 2: Context-free Languages", level: 1 },
      { id: "homework-context-free", title: "Homework 2: Context-free Languages", level: 2 },
      { id: "answer-key-context-free", title: "Answer Key: Context-free Languages", level: 2 },
      { id: "lecture-3-context-sensitive", title: "Lecture 3: Context-sensitive Languages", level: 1 },
      { id: "homework-context-sensitive", title: "Homework 3: Context-sensitive Languages", level: 2 },
      { id: "answer-key-context-sensitive", title: "Answer Key: Context-sensitive Languages", level: 2 },
      { id: "lecture-4-recursively-enumerable", title: "Lecture 4: Recursively Enumerable Languages", level: 1 },
      { id: "homework-recursively-enumerable", title: "Homework 4: Recursively Enumerable Languages", level: 2 },
      { id: "answer-key-recursively-enumerable", title: "Answer Key: Recursively Enumerable Languages", level: 2 },
      { id: "lecture-5-chomsky-hierarchy", title: "Lecture 5: The Chomsky Hierarchy", level: 1 },
      { id: "homework-chomsky-hierarchy", title: "Homework 5: The Chomsky Hierarchy", level: 2 },
      { id: "answer-key-chomsky-hierarchy", title: "Answer Key: Chomsky Hierarchy", level: 2 },
      
      { id: "course-2-automata-theory", title: "Course 2: Automata Theory", level: 0 },
      { id: "lecture-1-finite-automata", title: "Lecture 1: Finite Automata", level: 1 },
      { id: "homework-finite-automata", title: "Homework 1: Finite Automata", level: 2 },
      { id: "answer-key-finite-automata", title: "Answer Key: Finite Automata", level: 2 },
      { id: "lecture-2-pushdown-automata", title: "Lecture 2: Pushdown Automata", level: 1 },
      { id: "homework-pushdown-automata", title: "Homework 2: Pushdown Automata", level: 2 },
      { id: "answer-key-pushdown-automata", title: "Answer Key: Pushdown Automata", level: 2 },
      { id: "lecture-3-turing-machines", title: "Lecture 3: Turing Machines", level: 1 },
      { id: "homework-turing-machines", title: "Homework 3: Turing Machines", level: 2 },
      { id: "answer-key-turing-machines", title: "Answer Key: Turing Machines", level: 2 },
      
      { id: "course-3-lambda-calculus", title: "Course 3: The Lambda Calculus", level: 0 },
      { id: "lecture-1-untyped-lambda", title: "Lecture 1: Untyped Lambda Calculus", level: 1 },
      { id: "homework-untyped-lambda", title: "Homework 1: Untyped Lambda Calculus", level: 2 },
      { id: "answer-key-untyped-lambda", title: "Answer Key: Untyped Lambda Calculus", level: 2 },
      { id: "lecture-2-typed-lambda", title: "Lecture 2: Typed Lambda Calculus", level: 1 },
      { id: "homework-typed-lambda", title: "Homework 2: Typed Lambda Calculus", level: 2 },
      { id: "answer-key-typed-lambda", title: "Answer Key: Typed Lambda Calculus", level: 2 },
      { id: "lecture-3-church-rosser", title: "Lecture 3: Church-Rosser Theorem", level: 1 },
      { id: "homework-church-rosser", title: "Homework 3: Church-Rosser Theorem", level: 2 },
      { id: "answer-key-church-rosser", title: "Answer Key: Church-Rosser Theorem", level: 2 },
      { id: "lecture-4-computation-relationship", title: "Lecture 4: Relationship to Computation", level: 1 },
      { id: "homework-lambda-computation", title: "Homework 4: Lambda Calculus and Computation", level: 2 },
      { id: "answer-key-lambda-computation", title: "Answer Key: Lambda Calculus and Computation", level: 2 }
    ];
  }

  if (bookIndex === 2) {
    // Book 3: Advanced Logical Systems - EXACT user-specified navigation only
    return [
      { id: "chapter-1-possible-worlds", title: "Chapter 1: Possible Worlds Semantics", level: 0 },
      { id: "homework-1-modal", title: "Homework Problems", level: 1 },
      { id: "solutions-1-modal", title: "Solutions", level: 1 },
      { id: "chapter-2-modal-systems", title: "--- Chapter 2 ---", level: 0 },
      { id: "different-modal-systems", title: "Different Modal Systems (K, T, S4, S5)", level: 1 },
      { id: "homework-2-modal", title: "Homework Problems", level: 1 },
      { id: "solutions-2-modal", title: "Solutions", level: 1 },
      { id: "chapter-3-temporal", title: "--- Chapter 3 ---", level: 0 },
      { id: "temporal-logic", title: "Temporal Logic", level: 1 },
      { id: "homework-3-temporal", title: "Homework Problems", level: 1 },
      { id: "solutions-3-temporal", title: "Solutions", level: 1 },
      { id: "chapter-4-epistemic", title: "--- Chapter 4 ---", level: 0 },
      { id: "epistemic-logic", title: "Epistemic Logic", level: 1 },
      { id: "homework-4-epistemic", title: "Homework Problems", level: 1 },
      { id: "solutions-4-epistemic", title: "Solutions", level: 1 },
      { id: "part-2-nonclassical", title: "--- Part 2 ---", level: 0 },
      { id: "non-classical-logics", title: "Non-Classical Logics", level: 1 },
      { id: "chapter-5-many-valued", title: "--- Chapter 5 ---", level: 0 },
      { id: "many-valued-logics", title: "Many-Valued Logics", level: 1 },
      { id: "homework-5-many-valued", title: "Homework Problems", level: 1 },
      { id: "solutions-5-many-valued", title: "Solutions", level: 1 },
      { id: "chapter-6-fuzzy", title: "--- Chapter 6 ---", level: 0 },
      { id: "fuzzy-logic", title: "Fuzzy Logic", level: 1 },
      { id: "homework-6-fuzzy", title: "Homework Problems", level: 1 },
      { id: "solutions-6-fuzzy", title: "Solutions", level: 1 },
      { id: "chapter-7-intuitionistic", title: "--- Chapter 7 ---", level: 0 },
      { id: "intuitionistic-logic", title: "Intuitionistic Logic", level: 1 },
      { id: "homework-7-intuitionistic", title: "Homework Problems", level: 1 },
      { id: "solutions-7-intuitionistic", title: "Solutions", level: 1 },
      { id: "chapter-8-linear", title: "--- Chapter 8 ---", level: 0 },
      { id: "linear-logic", title: "Linear Logic", level: 1 },
      { id: "homework-8-linear", title: "Homework Problems", level: 1 },
      { id: "solutions-8-linear", title: "Solutions", level: 1 },
      { id: "chapter-9-relevance", title: "--- Chapter 9 ---", level: 0 },
      { id: "relevance-logic", title: "Relevance Logic", level: 1 },
      { id: "homework-9-relevance", title: "Homework Problems", level: 1 },
      { id: "solutions-9-relevance", title: "Solutions", level: 1 }
    ];
  }

  if (bookIndex === 3) {
    // Book 4: Metalogic - Complete navigation with ALL chapters
    return [
      // Part 1: Model Theory
      { id: "part-1-model-theory", title: "Part 1: Model Theory", level: 0 },
      { id: "chapter-1-structures", title: "Chapter 1: Structures and Interpretations", level: 1 },
      { id: "homework-1-structures", title: "Homework: Structures and Interpretations", level: 2 },
      { id: "solutions-1-structures", title: "Solutions: Chapter 1", level: 2 },
      { id: "chapter-2-elementary", title: "Chapter 2: Elementary Equivalence", level: 1 },
      { id: "homework-2-elementary", title: "Homework: Elementary Equivalence", level: 2 },
      { id: "solutions-2-elementary", title: "Solutions: Chapter 2", level: 2 },
      { id: "chapter-3-lowenheim", title: "Chapter 3: Löwenheim-Skolem Theorems", level: 1 },
      { id: "homework-3-lowenheim", title: "Homework: Löwenheim-Skolem Theorems", level: 2 },
      { id: "solutions-3-lowenheim", title: "Solutions: Chapter 3", level: 2 },
      { id: "chapter-4-completeness", title: "Chapter 4: Completeness and Compactness", level: 1 },
      { id: "homework-4-completeness", title: "Homework: Completeness and Compactness", level: 2 },
      { id: "solutions-4-completeness", title: "Solutions: Chapter 4", level: 2 },
      
      // Part 2: Proof Theory
      { id: "part-2-proof-theory", title: "Part 2: Proof Theory", level: 0 },
      { id: "chapter-5-sequent", title: "Chapter 5: Sequent Calculus", level: 1 },
      { id: "homework-5-sequent", title: "Homework: Sequent Calculus", level: 2 },
      { id: "solutions-5-sequent", title: "Solutions: Chapter 5", level: 2 },
      { id: "chapter-6-cut", title: "Chapter 6: Cut Elimination", level: 1 },
      { id: "homework-6-cut", title: "Homework: Cut Elimination", level: 2 },
      { id: "solutions-6-cut", title: "Solutions: Chapter 6", level: 2 },
      { id: "chapter-7-normalization", title: "Chapter 7: Normalization", level: 1 },
      { id: "homework-7-normalization", title: "Homework: Normalization", level: 2 },
      { id: "solutions-7-normalization", title: "Solutions: Chapter 7", level: 2 },
      { id: "chapter-8-consistency", title: "Chapter 8: Consistency Proofs", level: 1 },
      { id: "homework-8-consistency", title: "Homework: Consistency Proofs", level: 2 },
      { id: "solutions-8-consistency", title: "Solutions: Chapter 8", level: 2 },
      
      // Part 3: Recursion Theory
      { id: "part-3-recursion", title: "Part 3: Recursion Theory", level: 0 },
      { id: "chapter-9-recursive", title: "Chapter 9: Recursive Functions", level: 1 },
      { id: "homework-9-recursive", title: "Homework: Recursive Functions", level: 2 },
      { id: "solutions-9-recursive", title: "Solutions: Chapter 9", level: 2 },
      { id: "chapter-10-turing", title: "Chapter 10: Turing Computability", level: 1 },
      { id: "homework-10-turing", title: "Homework: Turing Computability", level: 2 },
      { id: "solutions-10-turing", title: "Solutions: Chapter 10", level: 2 },
      { id: "chapter-11-undecidability", title: "Chapter 11: Undecidability", level: 1 },
      { id: "homework-11-undecidability", title: "Homework: Undecidability", level: 2 },
      { id: "solutions-11-undecidability", title: "Solutions: Chapter 11", level: 2 },
      { id: "chapter-12-enumerable", title: "Chapter 12: Recursively Enumerable Sets", level: 1 },
      { id: "homework-12-enumerable", title: "Homework: Recursively Enumerable Sets", level: 2 },
      { id: "solutions-12-enumerable", title: "Solutions: Chapter 12", level: 2 },
      
      // Part 4: Gödel's Results
      { id: "part-4-godel", title: "Part 4: Gödel's Results", level: 0 },
      { id: "chapter-13-completeness-theorem", title: "Chapter 13: Completeness Theorem", level: 1 },
      { id: "homework-13-completeness-theorem", title: "Homework: Completeness Theorem", level: 2 },
      { id: "solutions-13-completeness-theorem", title: "Solutions: Chapter 13", level: 2 },
      { id: "chapter-14-first-incompleteness", title: "Chapter 14: First Incompleteness Theorem", level: 1 },
      { id: "homework-14-first-incompleteness", title: "Homework: First Incompleteness Theorem", level: 2 },
      { id: "solutions-14-first-incompleteness", title: "Solutions: Chapter 14", level: 2 },
      { id: "chapter-15-second-incompleteness", title: "Chapter 15: Second Incompleteness Theorem", level: 1 },
      { id: "homework-15-second-incompleteness", title: "Homework: Second Incompleteness Theorem", level: 2 },
      { id: "solutions-15-second-incompleteness", title: "Solutions: Chapter 15", level: 2 },
      { id: "chapter-16-tarski", title: "Chapter 16: Tarski's Undefinability Theorem", level: 1 },
      { id: "homework-16-tarski", title: "Homework: Tarski's Undefinability Theorem", level: 2 },
      { id: "solutions-16-tarski", title: "Solutions: Chapter 16", level: 2 }
    ];
  }
  
  // Book 1: Mathematical Logic (original content)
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

export default function NavigationSidebar({ bookIndex = 0 }: NavigationSidebarProps) {
  const tableOfContents = createTableOfContents(bookIndex);
  const handleNavClick = (id: string) => {
    console.log(`Clicking navigation item: ${id}`);
    
    // First try to find exact ID match
    let element = document.getElementById(id);
    console.log(`Found element by ID: ${!!element}`);
    
    // If not found, try to find the content by searching text
    if (!element) {
      const titleMap: { [key: string]: string } = {
        // Book 2: Formal Languages and Computation
        "course-1-formal-language-theory": "Course 1 Formal Language Theory",
        "lecture-1-regular-languages": "Lecture 1: Regular Languages",
        "homework-regular-languages": "Homework Assignment 1: Regular Languages",
        "answer-key-regular-languages": "Answer Key: Regular Languages Homework",
        "lecture-2-context-free": "Lecture 2: Context-free Languages",
        "homework-context-free": "Homework Assignment 2: Context-free Languages",
        "answer-key-context-free": "Answer Key: Context-free Languages Homework",
        "lecture-3-context-sensitive": "Lecture 3: Context-sensitive Languages",
        "homework-context-sensitive": "Homework Assignment 3: Context-sensitive Languages",
        "answer-key-context-sensitive": "Answer Key: Context-sensitive Languages Homework",
        "lecture-4-recursively-enumerable": "Lecture 4: Recursively Enumerable Languages",
        "homework-recursively-enumerable": "Homework Assignment 4: Recursively Enumerable Languages",
        "answer-key-recursively-enumerable": "Answer Key: Recursively Enumerable Languages Homework",
        "lecture-5-chomsky-hierarchy": "Lecture 5: The Chomsky Hierarchy",
        "homework-chomsky-hierarchy": "Homework Assignment 5: The Chomsky Hierarchy",
        "answer-key-chomsky-hierarchy": "Answer Key: Chomsky Hierarchy Homework",
        "course-2-automata-theory": "Course 2 Automata Theory",
        "lecture-1-finite-automata": "Lecture 1: Finite Automata",
        "homework-finite-automata": "Homework Assignment 1: Finite Automata",
        "answer-key-finite-automata": "Answer Key: Finite Automata Homework",
        "lecture-2-pushdown-automata": "Lecture 2: Pushdown Automata",
        "homework-pushdown-automata": "Homework Assignment 2: Pushdown Automata",
        "answer-key-pushdown-automata": "Answer Key: Pushdown Automata Homework",
        "lecture-3-turing-machines": "Lecture 3: Turing Machines",
        "homework-turing-machines": "Homework Assignment 3: Turing Machines",
        "answer-key-turing-machines": "Answer Key: Turing Machines Homework",
        "course-3-lambda-calculus": "Course 3 The Lambda Calculus",
        "lecture-1-untyped-lambda": "Lecture 1: Untyped Lambda Calculus",
        "homework-untyped-lambda": "Homework Assignment 1: Untyped Lambda Calculus",
        "answer-key-untyped-lambda": "Answer Key: Untyped Lambda Calculus Homework",
        "lecture-2-typed-lambda": "Lecture 2: Typed Lambda Calculus",
        "homework-typed-lambda": "Homework Assignment 2: Typed Lambda Calculus",
        "answer-key-typed-lambda": "Answer Key: Typed Lambda Calculus Homework",
        "lecture-3-church-rosser": "Lecture 3: Church-Rosser Theorem",
        "homework-church-rosser": "Homework Assignment 3: Church-Rosser Theorem",
        "answer-key-church-rosser": "Answer Key: Church-Rosser Theorem Homework",
        "lecture-4-computation-relationship": "Lecture 4: Relationship to Computation",
        "homework-lambda-computation": "Homework Assignment 4: Lambda Calculus and Computation",
        "answer-key-lambda-computation": "Answer Key: Lambda Calculus and Computation Homework",
        
        // Course 1: Propositional Logic - Point to actual content sections
        "propositional-logic": "Course 1 Propositional Logic",
        "truth-tables-validity": "Lecture 1: Introduction to Truth Tables and Validity",
        "homework1-truth-tables": "Homework Assignment 1: Truth Tables and Validity",
        "answer-key-1": "Answer Key: Truth Tables and Validity Homework",
        "natural-deduction": "Lecture 2: Natural Deduction Systems",
        "homework2-natural-deduction": "Homework Assignment 2: Natural Deduction",
        "answer-key-2": "Answer Key: Natural Deduction Homework",
        "resolution-method": "Lecture 3: The Resolution Method",
        "homework3-resolution": "Homework Assignment 3: Resolution Method",
        "answer-key-3": "Answer Key: Resolution Method Homework",
        
        // Course 2: First-order Predicate Logic - Point to actual content sections
        "first-order-logic": "Course 2 First-order Predicate Logic",
        "syntax-semantics": "Lecture 1: Syntax and Semantics of First-Order Logic",
        "homework4-syntax": "Homework Assignment 1: First-Order Logic Syntax and Semantics",
        "answer-key-4": "Answer Key: First-Order Logic Syntax and Semantics",
        "quantifiers-variables": "Lecture 2: Quantifiers and Variables",
        "homework5-quantifiers": "Homework Assignment 2: Quantifiers and Variables",
        "answer-key-5": "Answer Key: Quantifiers and Variables",
        "first-order-theories": "Lecture 3: First-Order Theories",
        "homework6-theories": "Homework Assignment 3: First-Order Theories",
        "answer-key-6": "Answer Key: First-Order Theories",
        
        // Course 3: Set Theory - Point to actual content sections
        "set-theory": "Course 3 Set Theory",
        "naive-set-theory": "Lecture: Introduction to Naive Set Theory",
        "homework7-naive-sets": "Homework Assignment 1: Naive Set Theory",
        "answer-key-7": "Answer Key: Naive Set Theory Homework",
        "natural-numbers": "Lecture: The Nature of Natural Numbers",
        "homework8-natural-numbers": "Homework Assignment: The Nature of Natural Numbers",
        "answer-key-8": "Answer Key: The Nature of Natural Numbers",
        "zero-successor": "Lecture: Defining Zero and the Successor Operation",
        "homework9-zero-successor": "Homework Assignment: Zero and Succession",
        "answer-key-9": "Answer Key: Zero and Succession",
        "set-theoretic-operations": "Lecture: Set-theoretic Reconstructions of Arithmetical Operations",
        "homework10-operations": "Homework Assignment: Set-theoretic Operations",
        "answer-key-10": "Answer Key: Set-theoretic Operations",
        "ordered-pairs": "Lecture: Set-Theoretic Construction of Ordered Pairs",
        "homework11-ordered-pairs": "Homework Assignment: Ordered Pairs",
        "answer-key-11": "Answer Key: Ordered Pairs",
        "mathematical-induction": "Lecture: Mathematical Induction - From Sets to Sequences",
        "homework12-induction": "Homework Assignment: Mathematical Induction",
        "answer-key-12": "Answer Key: Mathematical Induction",
        "transfinite-induction": "Lecture: Transfinite Induction - Beyond the Natural Numbers",
        "homework13-transfinite": "Homework Assignment: Transfinite Induction",
        "answer-key-13": "Answer Key: Transfinite Induction",
        "continuum-hypothesis": "Lecture: The Continuum Hypothesis - Foundations",
        "homework14-continuum": "Homework Assignment: Foundations of the Continuum Hypothesis",
        "answer-key-14": "Answer Key: Foundations of the Continuum Hypothesis",
        "axiom-of-choice": "Lecture: Axiom of Choice and Related Concepts",
        "homework15-choice": "Homework Assignment: Axiom of Choice and Related Concepts",
        "answer-key-15": "Answer Key: Axiom of Choice and Related Concepts",
        
        // Course 4: Proof Techniques - Point to actual content sections
        "proof-techniques": "Course 4: Proof Techniques",
        "direct-proof": "Lecture: Direct Proof - The Foundation of Mathematical Reasoning",
        "homework16-direct": "Homework Assignment: Direct Proof",
        "answer-key-16": "Answer Key: Direct Proof",
        "proof-contradiction": "Lecture: Proof by Contradiction - When Direct Proof Fails",
        "homework17-contradiction": "Homework Assignment: Proof by Contradiction",
        "answer-key-17": "Answer Key: Proof by Contradiction",
        "proof-induction": "Lecture: Proof by Mathematical Induction",
        "homework18-proof-induction": "Homework Assignment: Mathematical Induction",
        "answer-key-18": "Answer Key: Mathematical Induction",
        "structural-induction": "Lecture: Structural Induction - Reasoning About Recursive Structures",
        "answer-key-19": "Answer Key: Structural Induction",

        
        // Book 3: Advanced Logical Systems - EXACT user-specified text patterns only
        "chapter-1-possible-worlds": "Chapter 1: Possible Worlds Semantics",
        "homework-1-modal": "Homework Problems",
        "solutions-1-modal": "Solutions",
        "chapter-2-modal-systems": "--- Chapter 2 ---",
        "different-modal-systems": "Different Modal Systems (K, T, S4, S5)",
        "homework-2-modal": "Homework Problems", 
        "solutions-2-modal": "Solutions",
        "chapter-3-temporal": "--- Chapter 3 ---",
        "temporal-logic": "Temporal Logic",
        "homework-3-temporal": "Homework Problems",
        "solutions-3-temporal": "Solutions",
        "chapter-4-epistemic": "--- Chapter 4 ---",
        "epistemic-logic": "Epistemic Logic",
        "homework-4-epistemic": "Homework Problems",
        "solutions-4-epistemic": "Solutions",
        "part-2-nonclassical": "--- Part 2 ---",
        "non-classical-logics": "Non-Classical Logics",
        "chapter-5-many-valued": "--- Chapter 5 ---",
        "many-valued-logics": "Many-Valued Logics",
        "homework-5-many-valued": "Homework Problems",
        "solutions-5-many-valued": "Solutions",
        "chapter-6-fuzzy": "--- Chapter 6 ---",
        "fuzzy-logic": "Fuzzy Logic",
        "homework-6-fuzzy": "Homework Problems",
        "solutions-6-fuzzy": "Solutions",
        "chapter-7-intuitionistic": "--- Chapter 7 ---",
        "intuitionistic-logic": "Intuitionistic Logic",
        "homework-7-intuitionistic": "Homework Problems",
        "solutions-7-intuitionistic": "Solutions",
        "chapter-8-linear": "--- Chapter 8 ---",
        "linear-logic": "Linear Logic",
        "homework-8-linear": "Homework Problems",
        "solutions-8-linear": "Solutions",
        "chapter-9-relevance": "--- Chapter 9 ---",
        "relevance-logic": "Relevance Logic",
        "homework-9-relevance": "Homework Problems",
        "solutions-9-relevance": "Solutions",
        
        // Book 4: Metalogic - Match ACTUAL content patterns
        "part-1-model-theory": "--- Part 1 ---",
        "chapter-1-structures": "--- Chapter 1 ---",
        "homework-1-structures": "Homework: Structures and Interpretations",
        "solutions-1-structures": "Solutions to",
        "chapter-2-elementary": "--- Chapter 2 ---",
        "homework-2-elementary": "Homework: Elementary Equivalence",
        "solutions-2-elementary": "Solutions to",
        "chapter-3-lowenheim": "--- Chapter 3 ---",
        "homework-3-lowenheim": "Homework: Löwenheim-Skolem Theorems",
        "solutions-3-lowenheim": "Solutions to",
        "chapter-4-completeness": "--- Chapter 4 ---",
        "homework-4-completeness": "Homework: Completeness and Compactness",
        "solutions-4-completeness": "Solutions to",
        "part-2-proof-theory": "--- Part 2 ---",
        "chapter-5-sequent": "--- Chapter 5 ---",
        "homework-5-sequent": "Homework: Sequent Calculus",
        "solutions-5-sequent": "Solutions to",
        "chapter-6-cut": "--- Chapter 6 ---",
        "homework-6-cut": "Homework: Cut Elimination",
        "solutions-6-cut": "Solutions to",
        "chapter-7-normalization": "--- Chapter 7 ---",
        "homework-7-normalization": "Homework: Normalization",
        "solutions-7-normalization": "Solutions to",
        "chapter-8-consistency": "--- Chapter 8 ---",
        "homework-8-consistency": "Homework: Consistency Proofs",
        "solutions-8-consistency": "Solutions to",
        "part-3-recursion": "--- Part 3 ---",
        "chapter-9-recursive": "--- Chapter 9 ---",
        "homework-9-recursive": "Homework: Recursive Functions",
        "solutions-9-recursive": "Solutions to",
        "chapter-10-turing": "--- Chapter 10 ---",
        "homework-10-turing": "Homework: Turing Computability",
        "solutions-10-turing": "Solutions to",
        "chapter-11-undecidability": "--- Chapter 11 ---",
        "homework-11-undecidability": "Homework: Undecidability", 
        "solutions-11-undecidability": "Solutions to",
        "chapter-12-enumerable": "--- Chapter 12 ---",
        "homework-12-enumerable": "Homework: Recursively Enumerable Sets",
        "solutions-12-enumerable": "Solutions to",
        "part-4-godel": "--- Part 4 ---",
        "chapter-13-completeness-theorem": "--- Chapter 13 ---",
        "homework-13-completeness-theorem": "Homework: Completeness Theorem",
        "solutions-13-completeness-theorem": "Solutions to",
        "chapter-14-first-incompleteness": "--- Chapter 14 ---",
        "homework-14-first-incompleteness": "Homework: First Incompleteness Theorem",
        "solutions-14-first-incompleteness": "Solutions to",
        "chapter-15-second-incompleteness": "--- Chapter 15 ---",
        "homework-15-second-incompleteness": "Homework: Second Incompleteness Theorem",
        "solutions-15-second-incompleteness": "Solutions to",
        "chapter-16-tarski": "--- Chapter 16 ---",
        "homework-16-tarski": "Homework: Tarski's Undefinability Theorem",
        "solutions-16-tarski": "Solutions to"
      };
      
      const searchText = titleMap[id];
      console.log(`Searching for text: ${searchText}`);
      
      if (searchText) {
        // Find all elements containing this text in the document content area
        const contentArea = document.querySelector('[data-document-content]');
        if (contentArea) {
          const allElements = contentArea.querySelectorAll('h1, h2, h3, p');
          let foundElements = [];
          
          // Collect all matching elements
          for (let i = 0; i < allElements.length; i++) {
            const el = allElements[i];
            if (el.textContent?.includes(searchText)) {
              foundElements.push(el);
            }
          }
          
          // For Book 4, skip table of contents entries and find actual chapter content
          if (foundElements.length > 0) {
            // For Book 4 navigation, look for the last match which should be the actual content
            let targetElement = foundElements[foundElements.length - 1];
            
            // If searching for chapter content (contains ":"), look for matches that come after significant content
            if (searchText.includes(":") && foundElements.length > 1) {
              // Find the match that's furthest down in the document (actual chapter content)
              for (let i = foundElements.length - 1; i >= 0; i--) {
                const el = foundElements[i] as HTMLElement;
                const elementPosition = el.getBoundingClientRect().top + window.scrollY;
                // Use the element that's positioned lower in the document
                if (elementPosition > 1000) { // Skip elements near the top (table of contents area)
                  targetElement = el;
                  break;
                }
              }
            }
            
            element = targetElement as HTMLElement;
            console.log(`Found element by text search (using last/furthest match): ${element.tagName}`);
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
