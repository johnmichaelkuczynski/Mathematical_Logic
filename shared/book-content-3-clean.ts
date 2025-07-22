import { BookContent } from './book-content';

export const bookContent: BookContent = {
  title: "Mathematical Logic - Book 3",
  subtitle: "Advanced Logical Systems", 
  author: "Zhi Systems",
  sections: [
    {
      id: "modal-logic",
      title: "Modal Logic",
      content: `Modal Logic

Introduction

Modal logic extends classical propositional and predicate logic with operators that express modality - concepts like necessity, possibility, knowledge, belief, time, and obligation. The two fundamental modal operators are:

□ (box): "necessarily" or "it is necessary that"
◇ (diamond): "possibly" or "it is possible that"

Basic Concepts

The Notion of Possible Worlds

A possible world represents a complete way things could be. While our actual world is one such possibility, we can imagine countless other ways the world could have been different.

Accessibility Relations

Not all possible worlds are "accessible" from one another. The accessibility relation R between worlds determines which worlds can "see" each other.

Formal Definition

A Kripke frame is a pair ⟨W,R⟩ where:
- W is a non-empty set of possible worlds
- R is a binary relation on W (the accessibility relation)

Applications in Practice

Modal logic has applications in:
- Computer science (program verification)
- Philosophy (metaphysics, epistemology)
- Linguistics (natural language semantics)
- Artificial intelligence (knowledge representation)`
    },
    {
      id: "temporal-logic", 
      title: "Temporal Logic",
      content: `Temporal Logic

Temporal logic extends modal logic to reason about time and the temporal ordering of events. It provides formal tools for analyzing sequences of states, parallel processes, and temporal relationships.

Linear Time Operators

- G (Globally/Always): Gp means p is true at all future times
- F (Future/Eventually): Fp means p is true at some future time
- X (Next): Xp means p is true at the next time point
- U (Until): pUq means p holds continuously until q becomes true

Branching Time Operators

- A (All paths): Ap means p holds on all possible future paths
- E (Exists path): Ep means p holds on at least one future path

Model Checking

Model checking is an automated verification technique for finite-state systems. It systematically explores all possible states to verify whether a system satisfies a given specification.

Temporal Applications

Temporal logic applications include:
- Hardware verification
- Software verification
- Protocol verification
- Real-time systems analysis`
    },
    {
      id: "higher-order-logic",
      title: "Higher-Order Logic", 
      content: `Higher-Order Logic

Higher-order logic extends first-order logic by allowing quantification over predicates, functions, and sets, not just individuals.

Second-Order Logic

Second-order logic allows quantification over sets and relations. For example:
∀X(∀x(x ∈ X → P(x)) → Q(X))

This expresses that for any set X, if all elements of X satisfy property P, then X satisfies property Q.

Expressive Power

Higher-order logic is more expressive than first-order logic. It can:
- Define mathematical induction
- Characterize finite structures
- Express completeness properties

Completeness and Decidability

Unlike first-order logic, second-order logic is:
- Incomplete (no complete proof system exists)
- Undecidable (no algorithm determines validity)

Type Theory

Type theory provides a foundation for higher-order logic by organizing entities into hierarchical types.

Higher-Order Applications

Applications include:
- Mathematics foundations
- Computer science type systems
- Formal verification
- Programming language semantics`
    },
    {
      id: "non-classical-logic",
      title: "Non-Classical Logic", 
      content: `Non-Classical Logic

Non-classical logics deviate from classical logic by rejecting one or more of its fundamental principles.

Many-Valued Logics

Many-valued logics extend classical logic by allowing truth values beyond just True and False. Examples include:
- Three-valued logic (True, False, Unknown)
- Fuzzy logic (continuous values between 0 and 1)
- Probabilistic logic

Intuitionistic Logic

Intuitionistic logic rejects the law of excluded middle and double negation elimination, requiring constructive proofs of existence.

Key differences from classical logic:
- ¬¬A does not imply A
- A ∨ ¬A is not a tautology
- Proof of ∃x P(x) requires constructing a witness

Relevance Logic

Relevance logic requires that premises be relevant to conclusions. It rejects paradoxes of material implication like:
- A → (B → A)
- (A → B) ∨ (B → A)

Paraconsistent Logic

Paraconsistent logic allows contradictions without everything becoming true (explosion). It's useful for:
- Inconsistent databases
- Belief revision
- Reasoning with conflicting information

Quantum Logic

Quantum logic models the logical structure of quantum mechanics, where propositions don't follow classical Boolean algebra due to quantum superposition and entanglement.`
    },
    {
      id: "proof-theory",
      title: "Advanced Proof Theory",
      content: `Advanced Proof Theory

Proof theory studies formal proofs as mathematical objects, analyzing their structure, complexity, and computational content.

Sequent Calculus

Sequent calculus presents logical rules in terms of sequents: Γ ⊢ Δ, meaning "from assumptions Γ, conclude one of Δ."

Advantages:
- Symmetric treatment of all logical operators
- Clear cut-elimination procedure
- Direct connection to computation

Natural Deduction

Natural deduction systems use inference rules that closely mirror mathematical reasoning patterns.

Key features:
- Introduction and elimination rules for each connective
- Assumption discharge mechanisms
- Close correspondence to λ-calculus

Ordinal Analysis

Ordinal analysis measures the proof-theoretic strength of formal systems using ordinal numbers.

Applications:
- Comparing mathematical theories
- Understanding computational complexity
- Characterizing provable functions

Linear Logic

Linear logic treats logical formulas as resources that can be consumed exactly once.

Key innovations:
- Multiplicative vs. additive connectives
- Exponential modalities (! and ?)
- Resource-conscious reasoning

Reverse Mathematics

Reverse mathematics studies which axioms are necessary to prove specific theorems, identifying natural equivalences between theorems and set existence principles.`
    },
    {
      id: "computational-logic",
      title: "Computational Logic",
      content: `Computational Logic

Computational logic bridges logic and computer science, applying logical methods to computational problems.

Automated Theorem Proving

Automated theorem proving develops algorithms to mechanically prove mathematical theorems.

Approaches include:
- Resolution method
- Tableau methods
- Natural deduction automation
- Inductive theorem proving

Logic Programming

Logic programming uses logical inference as a computational mechanism. Prolog is the most famous example.

Key concepts:
- Horn clauses
- SLD resolution
- Backtracking search
- Constraint satisfaction

Model Checking

Model checking verifies that finite-state systems satisfy temporal logic specifications.

Process:
1. Model the system as a state transition graph
2. Express properties in temporal logic
3. Systematically explore all states
4. Report violations with counterexamples

SAT Solving

Boolean satisfiability (SAT) solvers determine whether logical formulas are satisfiable.

Applications:
- Hardware verification
- Software verification
- Planning problems
- Cryptanalysis

Description Logic

Description logics are decidable fragments of first-order logic designed for knowledge representation.

Features:
- Concept and role hierarchies
- Automated classification
- Query answering
- Ontology reasoning

Interactive Theorem Provers

Interactive theorem provers combine human insight with mechanical verification.

Examples:
- Coq (based on type theory)
- Isabelle/HOL (higher-order logic)
- Lean (modern dependent types)
- Agda (dependently typed functional programming)`
    }
  ]
};