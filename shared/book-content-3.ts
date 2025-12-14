import { BookContent } from './book-content';

export const bookContent: BookContent = {
  title: "Mathematical Logic - Book 3",
  subtitle: "Advanced Logical Systems", 
  author: "Zhi Systems",
  sections: [
    {
      id: "modal-logic",
      title: "Modal Logic",
      content: `Topics covered:

- Modal Logic

 * Possible worlds semantics

 * Kripke frames and models

 * Normal modal logics (K, T, S4, S5)

 * Accessibility relations

- Temporal Logic

 * Linear temporal logic (LTL)

 * Computation tree logic (CTL)

 * Model checking applications

- Higher-Order Logic

 * Second-order logic

 * Type theory foundations

 * Lambda calculus extensions

- Non-Classical Logic

 * Intuitionistic logic

 * Many-valued logic

 * Paraconsistent logic

- Advanced Proof Theory

 * Natural deduction systems

 * Sequent calculus

 * Cut elimination

- Computational Logic

 * Logic programming

 * Automated theorem proving

 * SAT solvers and SMT

Table of Contents

Course 1 Modal Logic

Lecture 1: Possible Worlds Semantics

Homework Assignment 1: Possible Worlds Semantics

Answer Key: Possible Worlds Semantics Homework

Lecture 2: Kripke Frames and Models

Homework Assignment 2: Kripke Frames and Models

Answer Key: Kripke Frames and Models Homework

Lecture 3: Normal Modal Logics (K, T, S4, S5)

Homework Assignment 3: Normal Modal Logics

Answer Key: Normal Modal Logics Homework

Course 2 Temporal Logic

Lecture 1: Linear Temporal Logic (LTL)

Homework Assignment 1: Linear Temporal Logic

Answer Key: Linear Temporal Logic Homework

Lecture 2: Computation Tree Logic (CTL)

Homework Assignment 2: Computation Tree Logic

Answer Key: Computation Tree Logic Homework

Lecture 3: Model Checking Applications

Homework Assignment 3: Model Checking

Answer Key: Model Checking Homework

Course 3 Higher-Order Logic

Lecture 1: Second-Order Logic

Homework Assignment 1: Second-Order Logic

Answer Key: Second-Order Logic Homework

Lecture 2: Type Theory Foundations

Homework Assignment 2: Type Theory

Answer Key: Type Theory Homework

Lecture 3: Lambda Calculus Extensions

Homework Assignment 3: Lambda Calculus Extensions

Answer Key: Lambda Calculus Extensions Homework

Course 4 Non-Classical Logic

Lecture 1: Intuitionistic Logic

Homework Assignment 1: Intuitionistic Logic

Answer Key: Intuitionistic Logic Homework

Lecture 2: Many-Valued Logic

Homework Assignment 2: Many-Valued Logic

Answer Key: Many-Valued Logic Homework

Lecture 3: Paraconsistent Logic

Homework Assignment 3: Paraconsistent Logic

Answer Key: Paraconsistent Logic Homework

Course 5 Advanced Proof Theory

Lecture 1: Natural Deduction Systems

Homework Assignment 1: Natural Deduction Systems

Answer Key: Natural Deduction Systems Homework

Lecture 2: Sequent Calculus

Homework Assignment 2: Sequent Calculus

Answer Key: Sequent Calculus Homework

Lecture 3: Cut Elimination

Homework Assignment 3: Cut Elimination

Answer Key: Cut Elimination Homework

Course 6 Computational Logic

Lecture 1: Logic Programming

Homework Assignment 1: Logic Programming

Answer Key: Logic Programming Homework

Lecture 2: Automated Theorem Proving

Homework Assignment 2: Automated Theorem Proving

Answer Key: Automated Theorem Proving Homework

Lecture 3: SAT Solvers and SMT

Homework Assignment 3: SAT Solvers and SMT

Answer Key: SAT Solvers and SMT Homework

Chapter 1: Possible Worlds Semantics

 Possible Worlds Semantics

 Introduction

Possible worlds semantics provides a formal framework for understanding and evaluating modal statements - statements about what is necessary, possible, or impossible. Developed primarily through the work of Saul Kripke in the 1950s and 1960s, this approach has become fundamental to our understanding of modal logic and its applications.

 Basic Concepts

 The Notion of Possible Worlds

A possible world represents a complete way things could be. While our actual world is one such possibility, we can imagine countless other ways the world could have been different. For example:

- A world where Hillary Clinton won the 2016 US presidential election

- A world where dinosaurs never went extinct

- A world where the constants of physics are slightly different

Each of these represents a distinct possible world. However, not all imaginable scenarios constitute possible worlds - they must be logically coherent and complete.

 Accessibility Relations

Not all possible worlds are "accessible" from one another. The accessibility relation R between worlds determines which worlds can "see" each other, and this relation can have different properties depending on the modal system being used. If world w₁ is accessible from world w₂, we write R(w₁,w₂).

 Formal Definition

A Kripke frame is a pair ⟨W,R⟩ where:

- W is a non-empty set of possible worlds

- R is a binary relation on W (the accessibility relation)

A Kripke model adds a valuation function V that assigns truth values to atomic propositions at each world:

M = ⟨W,R,V⟩

 Modal Operators

 The Necessity Operator (□)

- □p is true at a world w if and only if p is true at all worlds accessible from w

- Formally: M,w ⊨ □p iff for all w' ∈ W, if R(w,w') then M,w' ⊨ p

 The Possibility Operator (◇)

- ◇p is true at a world w if and only if p is true at some world accessible from w

- Formally: M,w ⊨ ◇p iff there exists w' ∈ W such that R(w,w') and M,w' ⊨ p

 Duality

The necessity and possibility operators are interdefinable:

- □p ≡ ¬◇¬p

- ◇p ≡ ¬□¬p

 Truth in Modal Logic

 Truth at a World

When we say a formula φ is true at a world w in a model M (written M,w ⊨ φ), we mean:

1. For atomic propositions p: M,w ⊨ p iff V(w,p) = true

2. For negation: M,w ⊨ ¬φ iff not M,w ⊨ φ

3. For conjunction: M,w ⊨ (φ ∧ ψ) iff M,w ⊨ φ and M,w ⊨ ψ

4. For necessity: M,w ⊨ □φ iff for all w' such that R(w,w'), M,w' ⊨ φ

5. For possibility: M,w ⊨ ◇φ iff there exists w' such that R(w,w') and M,w' ⊨ φ

 Validity

- A formula is valid in a model M if it is true at every world in M

- A formula is valid in a frame F if it is valid in every model based on F

- A formula is valid if it is valid in every frame

 Applications

 Philosophical Logic

Possible worlds semantics helps analyze:

- Counterfactuals ("If X had happened, Y would have resulted")

- Essential properties vs. accidental properties

- The nature of necessity and possibility

 Computer Science

Applications include:

- Program verification

- Artificial intelligence reasoning

- Distributed systems analysis

 Linguistics

Used to analyze:

- Modal auxiliaries (must, may, should)

- Conditionals and subjunctives

- Tense and aspect

Homework Problems

1. Consider the following Kripke model M with W = {w₁, w₂, w₃}, R = {(w₁,w₂), (w₂,w₃), (w₁,w₃)}, and V(p) = {w₂, w₃}. Determine:

 a) M,w₁ ⊨ ◇p

 b) M,w₁ ⊨ □p

 c) M,w₂ ⊨ □p

 d) M,w₃ ⊨ ◇p

2. Prove that □(p → q) → (□p → □q) is valid in all Kripke frames.

3. For each of the following statements, construct a Kripke model that makes it true at some world:

 a) ◇p ∧ ◇¬p

 b) □◇p → ◇□p

 c) p ∧ ¬□p

4. Show that the following formulas are equivalent:

 a) □p ↔ ¬◇¬p

 b) ◇p ↔ ¬□¬p

5. Consider a model with W = {w₁, w₂}, R = {(w₁,w₂), (w₂,w₁)}, and V(p) = {w₁}. Draw this model and evaluate:

 a) M,w₁ ⊨ p

 b) M,w₁ ⊨ □p

 c) M,w₂ ⊨ ◇p

 d) M,w₂ ⊨ □◇p

Solutions

1. For the Kripke model M:

 a) M,w₁ ⊨ ◇p is true because p is true in w₂ and w₂ is accessible from w₁

 b) M,w₁ ⊨ □p is false because p is not true in all accessible worlds from w₁

 c) M,w₂ ⊨ □p is false because w₃ is accessible from w₂

 d) M,w₃ ⊨ ◇p is true because p is true in w₃ itself

2. Proof that □(p → q) → (□p → □q) is valid:

 Let M be any model and w any world in M.

 Assume M,w ⊨ □(p → q) and M,w ⊨ □p

 Let w' be any world accessible from w

 Then M,w' ⊨ p → q (by first assumption)

 And M,w' ⊨ p (by second assumption)

 Therefore M,w' ⊨ q (by modus ponens)

 Since w' was arbitrary, M,w ⊨ □q

 Thus M,w ⊨ □(p → q) → (□p → □q)

3. Model constructions:

 a) W = {w₁, w₂}, R = {(w₁,w₁), (w₁,w₂)}, V(p) = {w₁}

 b) W = {w₁, w₂}, R = {(w₁,w₂), (w₂,w₁)}, V(p) = {w₁, w₂}

 c) W = {w₁, w₂}, R = {(w₁,w₂)}, V(p) = {w₁}

4. Equivalence proofs:

 a) □p ↔ ¬◇¬p:

 (→) If □p is true at w, then p is true at all accessible worlds

 Therefore ¬p is false at all accessible worlds

 Thus ◇¬p is false at w

 Therefore ¬◇¬p is true at w

 (←) Similar reasoning in reverse

 b) Similar proof structure for ◇p ↔ ¬□¬p

5. For the given model:

 a) M,w₁ ⊨ p is true (directly by valuation)

 b) M,w₁ ⊨ □p is false (since p is false at w₂ which is accessible)

 c) M,w₂ ⊨ ◇p is true (since p is true at w₁ which is accessible)

 d) M,w₂ ⊨ □◇p is true (since ◇p is true at both worlds)



--- Chapter 2 ---

 Different Modal Systems (K, T, S4, S5)

 Introduction

Modal logic systems differ in the properties they attribute to the accessibility relation between possible worlds. Each system corresponds to different philosophical and practical interpretations of necessity and possibility. We'll explore the most important normal modal logics: K, T, S4, and S5, examining their axioms, properties, and applications.

 System K: The Basic Modal Logic

 Properties

- Named after Saul Kripke

- The weakest normal modal logic

- Makes no assumptions about the accessibility relation

- Contains all propositional tautologies and is closed under necessitation

 Axioms

1. All propositional tautologies

2. Distribution Axiom (K): □(p → q) → (□p → □q)

3. Necessitation Rule: If ⊢ p then ⊢ □p

 Semantic Characterization

- Any frame ⟨W,R⟩ validates K

- No special conditions on the accessibility relation R

 System T: The Logic of Truth

 Properties

- Extends K with the assumption that what is necessary is true

- Also known as M or KT

- The accessibility relation is reflexive

 Additional Axiom

- (T): □p → p (whatever is necessary is true)

 Semantic Characterization

- Valid in frames where R is reflexive

- For all w ∈ W, R(w,w)

- Appropriate for analyzing knowledge and truth

 System S4: The Logic of Known Knowledge

 Properties

- Extends T with transitivity

- Captures the idea that if something is necessary, it's necessarily necessary

- The accessibility relation is both reflexive and transitive

 Additional Axiom

- (4): □p → □□p (if something is necessary, it's necessarily necessary)

 Semantic Characterization

- Valid in frames where R is:

 1. Reflexive: ∀w(R(w,w))

 2. Transitive: ∀w₁,w₂,w₃(R(w₁,w₂) ∧ R(w₂,w₃) → R(w₁,w₃))

 System S5: The Logic of Possible Worlds

 Properties

- Extends S4 with symmetry

- The strongest of the common modal systems

- The accessibility relation is an equivalence relation

 Additional Axiom

- (5): ◇p → □◇p (if something is possible, it's necessarily possible)

 Semantic Characterization

- Valid in frames where R is:

 1. Reflexive: ∀w(R(w,w))

 2. Transitive: ∀w₁,w₂,w₃(R(w₁,w₂) ∧ R(w₂,w₃) → R(w₁,w₃))

 3. Symmetric: ∀w₁,w₂(R(w₁,w₂) → R(w₂,w₁))

 Relationships Between Systems

 Hierarchy

K ⊂ T ⊂ S4 ⊂ S5

 Key Differences

- K → T: Adds reflexivity

- T → S4: Adds transitivity

- S4 → S5: Adds symmetry

 Applications

 System K

- Basic modal reasoning

- Foundational for other systems

 System T

- Knowledge representation

- Deontic logic (obligations)

- Truth in mathematics

 System S4

- Epistemic logic

- Computer security

- Intuitionistic logic

 System S5

- Metaphysical necessity

- Mathematical truth

- Logical necessity

Homework Problems

1. For each modal system (K, T, S4, S5), determine which of the following formulas are theorems:

 a) □p → p

 b) □p → □□p

 c) ◇□p → □p

 d) □◇p → ◇□p

2. Construct Kripke models that show:

 a) □p → p is not valid in K

 b) □p → □□p is not valid in T

 c) ◇□p → □p is not valid in S4

3. Prove that the following are equivalent in S5:

 a) □◇□p ↔ ◇p

 b) □◇p ↔ ◇□p

4. For each of the following accessibility relations, determine which modal system's axioms it satisfies:

 a) R = {(w₁,w₁), (w₁,w₂), (w₂,w₂)}

 b) R = {(w₁,w₁), (w₂,w₂), (w₃,w₃)}

 c) R = {(w₁,w₁), (w₁,w₂), (w₂,w₂), (w₂,w₃), (w₃,w₃)}

 d) R = {(w₁,w₁), (w₁,w₂), (w₂,w₁), (w₂,w₂)}

5. Show that in S5:

 a) Any formula containing nested modalities can be reduced to a formula with at most one modal operator

 b) There are exactly 14 non-equivalent modal formulas containing one propositional variable

Solutions

1. Theorems in each system:

 a) □p → p: Valid in T, S4, S5; not in K

 b) □p → □□p: Valid in S4, S5; not in K, T

 c) ◇□p → □p: Valid in S5 only

 d) □◇p → ◇□p: Valid in S5 only

2. Counter-models:

 a) For K: W = {w₁, w₂}, R = {(w₁,w₂)}, V(p) = {w₂}

 Then M,w₁ ⊨ □p but M,w₁ ⊭ p

 b) For T: W = {w₁, w₂}, R = {(w₁,w₁), (w₁,w₂)}, V(p) = {w₁, w₂}

 Then M,w₁ ⊨ □p but M,w₁ ⊭ □□p

 c) For S4: W = {w₁, w₂, w₃}, R = {(w₁,w₁), (w₂,w₂), (w₃,w₃), (w₁,w₂), (w₂,w₃)}

 V(p) = {w₂, w₃}

3. Proofs in S5:

 a) □◇□p ↔ ◇p:

 (→) If □◇□p is true, then ◇□p is true everywhere

 By S5 axioms, ◇□p → □p

 Therefore □p is true somewhere, so ◇p is true

 (←) Similar reasoning in reverse

 b) Similar proof structure for □◇p ↔ ◇□p

4. Accessibility relation analysis:

 a) Satisfies T (reflexive) and K; not S4 or S5

 b) Satisfies T (reflexive) only

 c) Satisfies T and S4 (reflexive and transitive); not S5

 d) Satisfies T and is symmetric; not S4 or S5

5. S5 properties:

 a) Reduction rules:

 - □□p ↔ □p

 - ◇◇p ↔ ◇p

 - □◇p ↔ ◇p

 - ◇□p ↔ □p

 b) The 14 non-equivalent formulas are:

 p, ¬p, □p, ¬□p, ◇p, ¬◇p, □¬p, ¬□¬p,

 ◇¬p, ¬◇¬p, p∧□p, p∧◇p, ¬p∧□p, ¬p∧◇p`
    },
    {
      id: "temporal-logic", 
      title: "Temporal Logic",
      content: `Temporal Logic

 Introduction

Temporal logic extends modal logic to reason about time and the temporal ordering of events. It provides formal tools for analyzing sequences of states, parallel processes, and temporal relationships. This makes it particularly valuable in computer science for program verification and in philosophy for analyzing the nature of time.

 Basic Temporal Operators

 Linear Time Operators

- G (Globally/Always): Gp means p is true at all future times

- F (Future/Eventually): Fp means p is true at some future time

- X (Next): Xp means p is true at the next time point

- U (Until): pUq means p holds continuously until q becomes true

- R (Release): pRq means q holds until p becomes true, or q holds forever

 Branching Time Operators

- A (All paths): Ap means p holds on all possible future paths

- E (Exists path): Ep means p holds on at least one future path

- Combined operators:

 * AG (Invariantly): true on all paths at all times

 * EF (Potentially): true on some path at some time

 * AF (Inevitably): true at some time on all paths

 * EG (Potentially always): true at all times on some path

 Linear Temporal Logic (LTL)

 Syntax

The syntax of LTL formulas is defined recursively:

- If p is an atomic proposition, then p is a formula

- If φ and ψ are formulas, then:

 * ¬φ, φ∧ψ, φ∨ψ, φ→ψ are formulas

 * Xφ, Gφ, Fφ, φUψ, φRψ are formulas

 Semantics

Given a path π = s₀,s₁,s₂,... and a position i:

- π,i ⊨ p iff p ∈ V(sᵢ)

- π,i ⊨ Xφ iff π,i+1 ⊨ φ

- π,i ⊨ Gφ iff ∀j≥i: π,j ⊨ φ

- π,i ⊨ Fφ iff ∃j≥i: π,j ⊨ φ

- π,i ⊨ φUψ iff ∃j≥i: (π,j ⊨ ψ ∧ ∀k∈[i,j): π,k ⊨ φ)

 Important Equivalences

1. Fp ≡ ⊤Up

2. Gp ≡ ¬F¬p

3. pRq ≡ ¬(¬pU¬q)

4. F(p∨q) ≡ Fp∨Fq

5. G(p∧q) ≡ Gp∧Gq

 Computation Tree Logic (CTL)

 Syntax

CTL combines path quantifiers (A,E) with temporal operators:

- AX, EX (all/exists next)

- AG, EG (all/exists globally)

- AF, EF (all/exists future)

- AU, EU (all/exists until)

 Semantics

For a state s in a structure M:

- M,s ⊨ AXφ iff ∀π starting at s: π,1 ⊨ φ

- M,s ⊨ AGφ iff ∀π starting at s, ∀i≥0: π,i ⊨ φ

- M,s ⊨ AFφ iff ∀π starting at s, ∃i≥0: π,i ⊨ φ

- M,s ⊨ A[φUψ] iff ∀π starting at s, ∃i≥0: (π,i ⊨ ψ ∧ ∀j<i: π,j ⊨ φ)

 Applications

 Program Verification

- Safety properties (nothing bad happens): AG¬bad

- Liveness properties (something good eventually happens): AF good

- Fairness conditions: AG(request → AF response)

 Real-time Systems

- Deadline properties: AG(start → AF≤t finish)

- Response time requirements: AG(signal → AX acknowledge)

- Resource management: AG(¬(critical₁ ∧ critical₂))

 Hardware Verification

- Circuit behavior

- Protocol correctness

- Race condition detection

Homework Problems

1. Express the following in LTL:

 a) p will eventually be true forever

 b) If p occurs, q will occur within the next two steps

 c) p occurs infinitely often

 d) p occurs at most once

2. For each CTL formula, construct a model that satisfies it and a model that falsifies it:

 a) AG(p → AFq)

 b) EF(p ∧ EGq)

 c) AG(EFp)

3. Prove the following equivalences:

 a) AGAFp ≡ AFAGp

 b) EFEGp ≡ EGEFp

 c) ¬AXp ≡ EX¬p

4. Consider a mutual exclusion system with two processes. Express the following properties:

 a) The processes are never in their critical`
    },
    {
      id: "section-2",
      title: "Section 2",
      content: `sections simultaneously

 b) If a process requests access, it will eventually receive it

 c) At most one process can be in its critical`
    },
    {
      id: "section-3",
      title: "Section 3",
      content: `section at any time

 d) The system is deadlock-free

5. For the following LTL formulas, determine if they are satisfiable:

 a) G(p → XGq) ∧ GF¬q

 b) (pUq) ∧ G¬q

 c) G(p → Fq) ∧ G(q → Fp)

 d) GFp ∧ FG¬p

Solutions

1. LTL expressions:

 a) FGp

 b) G(p → (Xq ∨ XXq))

 c) GFp

 d) (¬p)U(p ∧ G¬p) ∨ G¬p

2. Models:

 a) AG(p → AFq)

 Satisfying: Single state with both p and q true

 Falsifying: Two states, one with p true and q false, looping

 b) EF(p ∧ EGq)

 Satisfying: Path leading to state with p true, branching to infinite q path

 Falsifying: Single state with p false

 c) AG(EFp)

 Satisfying: Every state has path to p-state

 Falsifying: State leading to p-free loop

3. Proofs:

 a) AGAFp ≡ AFAGp

 - Both express that on all paths, p eventually becomes permanently enabled

 - If AGAFp holds, there must be a point where AFp holds permanently

 - If AFAGp holds, AFp must hold at all points before AGp becomes true

 b) EFEGp ≡ EGEFp

 - Both express existence of path where p occurs infinitely often

 - If EFEGp holds, there's a path to a state where p can hold forever

 - If EGEFp holds, at every point there's a future occurrence of p

 c) ¬AXp ≡ EX¬p

 - Direct from the duality of A and E quantifiers

 - "Not all next states have p" equals "some next state has not p"

4. Mutual exclusion properties:

 a) AG¬(crit₁ ∧ crit₂)

 b) AG(request₁ → AF crit₁)

 c) AG(crit₁ → (¬crit₂ W ¬crit₁))

 d) AG(EF(crit₁ ∨ crit₂))

5. Satisfiability analysis:

 a) G(p → XGq) ∧ GF¬q is unsatisfiable

 - GF¬q requires q to be false infinitely often

 - G(p → XGq) requires q to be permanently true after any p

 - These conditions contradict

 b) (pUq) ∧ G¬q is unsatisfiable

 - pUq requires q to become true

 - G¬q requires q to never be true

 c) G(p → Fq) ∧ G(q → Fp) is satisfiable

 - Model: alternate p and q infinitely

 d) GFp ∧ FG¬p is unsatisfiable

 - GFp requires p infinitely often

 - FG¬p requires p to eventually become permanently false`
    },
    {
      id: "higher-order-logic",
      title: "Higher-Order Logic", 
      content: `Epistemic Logic

 Introduction

Epistemic logic is the formal study of reasoning about knowledge and belief. It extends modal logic to analyze what agents know, believe, and can deduce about the world and about other agents' knowledge. This makes it crucial for analyzing multi-agent systems, game theory, and artificial intelligence.

 Basic Concepts

 Knowledge Operator

- Kᵢφ: "Agent i knows φ"

- For a group of agents G, we define:

 * Eᴳφ: "Everyone in group G knows φ"

 * Cᴳφ: "φ is common knowledge in group G"

 * Dᴳφ: "φ is distributed knowledge in group G"

 Properties of Knowledge

1. Factivity: Kᵢφ → φ

2. Positive Introspection: Kᵢφ → KᵢKᵢφ

3. Negative Introspection: ¬Kᵢφ → Kᵢ¬Kᵢφ

4. Distribution: Kᵢ(φ → ψ) → (Kᵢφ → Kᵢψ)

 Multi-Agent Epistemic Logic

 Syntax

The language of multi-agent epistemic logic (L_K):

- If p is an atomic proposition, then p ∈ L_K

- If φ,ψ ∈ L_K, then:

 * ¬φ ∈ L_K

 * (φ ∧ ψ) ∈ L_K

 * Kᵢφ ∈ L_K for any agent i

 Semantics

An epistemic model M = (W, {Rᵢ}ᵢ∈A, V) where:

- W is a set of possible worlds

- Rᵢ is an accessibility relation for each agent i

- V is a valuation function

Truth conditions:

- (M,w) ⊨ p iff w ∈ V(p)

- (M,w) ⊨ Kᵢφ iff ∀v(wRᵢv → (M,v) ⊨ φ)

- (M,w) ⊨ Eᴳφ iff ∀i∈G: (M,w) ⊨ Kᵢφ

- (M,w) ⊨ Cᴳφ iff ∀n≥1: (M,w) ⊨ (Eᴳ)ⁿφ

 Common Knowledge

 Definition

Common knowledge of φ means:

1. Everyone knows φ

2. Everyone knows that everyone knows φ

3. Everyone knows that everyone knows that everyone knows φ

4. And so on ad infinitum

 Properties

1. Cᴳφ → Eᴳφ

2. Cᴳφ → EᴳCᴳφ

3. Cᴳ(φ → ψ) → (Cᴳφ → Cᴳψ)

4. If ⊢ φ then ⊢ Cᴳφ

 Fixed Point Characterization

Cᴳφ ↔ Eᴳ(φ ∧ Cᴳφ)

 Distributed Knowledge

 Definition

Distributed knowledge represents what the group would know if they combined their individual knowledge.

 Properties

1. Dᴳφ → Eᴳφ

2. If G ⊆ H then Dᴳφ → Dᴴφ

3. Dᴳ(φ → ψ) → (Dᴳφ → Dᴳψ)

 Applications

 Game Theory

- Analysis of strategic situations

- Nash equilibrium reasoning

- Information asymmetry

 Multi-Agent Systems

- Coordination protocols

- Distributed algorithms

- Robot team planning

 Security Protocols

- Authentication

- Privacy analysis

- Information flow

 Artificial Intelligence

- Knowledge representation

- Reasoning about beliefs

- Planning under uncertainty

Homework Problems

1. Consider three agents (1,2,3) and a proposition p. Formalize:

 a) Agent 1 knows that agent 2 knows that agent 3 doesn't know p

 b) It's common knowledge that at least one agent knows p

 c) The group has distributed knowledge of p but no individual knows p

 d) Agent 1 knows something that agent 2 doesn't know they know

2. Prove the following:

 a) Cᴳ(φ ∧ ψ) ↔ (Cᴳφ ∧ Cᴳψ)

 b) Kᵢφ ∧ Kᵢ(φ → ψ) → Kᵢψ

 c) ¬Cᴳφ → Cᴳ¬Cᴳφ

3. For each formula, construct an epistemic model that satisfies it:

 a) K₁p ∧ ¬K₂K₁p

 b) E{1,2}p ∧ ¬C{1,2}p

 c) D{1,2}p ∧ ¬(K₁p ∨ K₂p)

4. In the muddy children puzzle with three children:

 a) Formalize "Each child sees the others' foreheads but not their own"

 b) Express "It's common knowledge that at least one child is muddy"

 c) Write the formula for "After two rounds of 'No' answers, the muddy child knows"

5. Consider a security protocol where:

 - Alice sends a message to Bob

 - Bob acknowledges receipt

 - Charlie observes the exchange

Formalize:

 a) Alice knows Bob received the message

 b) Bob knows Alice knows he received it

 c) Charlie knows about the successful exchange

 d) The successful exchange is common knowledge among all three

Solutions

1. Formalizations:

 a) K₁K₂¬K₃p

 b) Cᴳ(K₁p ∨ K₂p ∨ K₃p)

 c) D{1,2,3}p ∧ ¬K₁p ∧ ¬K₂p ∧ ¬K₃p

 d) K₁p ∧ ¬K₂K₁p

2. Proofs:

 a) Cᴳ(φ ∧ ψ) ↔ (Cᴳφ ∧ Cᴳψ)

 (→) If Cᴳ(φ ∧ ψ), then Eᴳ(φ ∧ ψ) and Eᴳ(Eᴳ(φ ∧ ψ))...

 This implies both Cᴳφ and Cᴳψ

 (←) If Cᴳφ and Cᴳψ, then at every level of knowledge both hold

 b) Kᵢφ ∧ Kᵢ(φ → ψ) → Kᵢψ

 - By distribution axiom: Kᵢ(φ → ψ) → (Kᵢφ → Kᵢψ)

 - By modus ponens with Kᵢφ

 c) ¬Cᴳφ → Cᴳ¬Cᴳφ

 - If φ isn't common knowledge, this fact is publicly observable

 - Therefore it becomes common knowledge

3. Model constructions:

 a) W = {w₁,w₂}, R₁ = {(w₁,w₁)}, R₂ = {(w₁,w₁),(w₁,w₂)}, V(p) = {w₁}

 b) W = {w₁,w₂,w₃}

 R₁ = R₂ = {(w₁,w₁),(w₁,w₂),(w₂,w₁),(w₂,w₂)}

 V(p) = {w₁,w₂}

 c) W = {w₁,w₂}

 R₁ = {(w₁,w₁),(w₁,w₂)}

 R₂ = {(w₁,w₁),(w₂,w₂)}

 V(p) = {w₁}

4. Muddy children formalization:

 a) ∧ᵢ≠ⱼ(Kᵢmuddyⱼ ∨ Kᵢ¬muddyⱼ)

 b) Cᴳ(muddy₁ ∨ muddy₂ ∨ muddy₃)

 c) K₁(¬K₁muddy₁ ∧ ¬K₂muddy₂ ∧ ¬K₃muddy₃) ∧

 K₁(¬K₁muddy₁ ∧ ¬K₂muddy₂ ∧ ¬K₃muddy₃) →

 K₁muddy₁

5. Security protocol formalization:

 a) K_Alice(received_Bob)

 b) K_Bob(K_Alice(received_Bob))

 c) K_Charlie(received_Bob ∧ K_Alice(received_Bob))

 d) C{Alice,Bob,Charlie}(received_Bob)`
    },
    {
      id: "non-classical-logic",
      title: "Non-Classical Logic", 
      content: `Non-Classical Logics - Many-Valued Logics

 Introduction

Many-valued logics extend classical logic by allowing truth values beyond just True and False. These logics provide frameworks for dealing with uncertainty, vagueness, and partial truth, making them valuable for applications in computer science, artificial intelligence, and philosophy.

 Types of Many-Valued Logics

 Three-Valued Logic (Łukasiewicz Logic)

Truth values: {0, ½, 1}

- 1: True

- ½: Indeterminate/Unknown

- 0: False

 Truth Tables

'''

¬p p

1 0

½ ½

0 1

p → q 0 ½ 1

0 1 1 1

½ ½ 1 1

1 0 ½ 1

p ∧ q 0 ½ 1

0 0 0 0

½ 0 ½ ½

1 0 ½ 1

'''

 Kleene's Strong Three-Valued Logic

Similar to Łukasiewicz but with different implication semantics:

- Useful for handling partial functions

- Middle value interpreted as "undefined"

 Gödel Many-Valued Logic

- Generalizes to infinitely many truth values in [0,1]

- Preserves more classical tautologies than Łukasiewicz logic

- Truth values form a totally ordered set

Operations:

- ¬p = if p = 0 then 1 else 0

- p ∧ q = min(p,q)

- p ∨ q = max(p,q)

- p → q = if p ≤ q then 1 else q

 Post Logic

- n-valued logic for any finite n

- Truth values: {0, 1/(n-1), 2/(n-1), ..., 1}

- Cyclical negation operation

 Semantics

 Truth Functionality

- All operators are truth-functional

- Value of compound formula determined by values of components

 Designated Values

- Subset of truth values considered "true enough"

- Usually includes 1 but not 0

- Determines valid inference

 Tautologies

- Formulas that always take designated values

- Fewer tautologies than classical logic

- Example: p ∨ ¬p not tautological in many systems

 Proof Theory

 Natural Deduction

Modified rules to handle multiple values:

1. Weakened excluded middle

2. Modified modus ponens

3. Additional rules for new truth values

 Axiomatization

Łukasiewicz's axioms:

1. (φ → ψ) → ((ψ → χ) → (φ → χ))

2. φ → (ψ → φ)

3. (¬φ → ¬ψ) → (ψ → φ)

4. ((φ → ψ) → ψ) → ((ψ → φ) → φ)

 Applications

 Computer Science

- Database query languages

- Logic programming

- Handling null values

 Artificial Intelligence

- Expert systems

- Fuzzy control systems

- Machine learning

 Philosophy

- Future contingents

- Vagueness

- Partial truth

 Hardware Design

- Circuit verification

- Multiple-valued processors

- Quaternary logic

Homework Problems

1. In Łukasiewicz three-valued logic, compute:

 a) (p → q) → (¬q → ¬p) when p = ½, q = 0

 b) (p ∧ ¬p) ∨ (q ∨ ¬q) when p = ½, q = ½

 c) p → (q → p) when p = 0, q = ½

 d) (p → q) ∧ (q → r) → (p → r) when p = 1, q = ½, r = 0

2. Prove that the following properties hold in Gödel many-valued logic:

 a) p → (q → p)

 b) (p ∧ q) → p

 c) p → (p ∨ q)

 d) ¬¬p → p does not hold generally

3. For each formula, find a three-valued interpretation that falsifies it:

 a) p ∨ ¬p

 b) (p → q) → (¬q → ¬p)

 c) (p → q) ∧ (q → r) → (p → r)

 d) p → (q → (p ∧ q))

4. In Post 4-valued logic with truth values {0, ⅓, ⅔, 1}, compute:

 a) The truth table for cyclical negation

 b) All values of p where p ∨ ¬p takes designated value 1

 c) The truth value of p → q when p = ⅔ and q = ⅓

5. Design a five-valued logic for reasoning about program execution states:

 - Running (R)

 - Waiting (W)

 - Completed (C)

 - Failed (F)

 - Unknown (U)

 Define truth tables for:

 a) Negation

 b) Conjunction

 c) Disjunction

 d) Implication

Solutions

1. Łukasiewicz calculations:

 a) (½ → 0) → (1 → ½) = ½ → ½ = 1

 b) (½ ∧ ½) ∨ (½ ∨ ½) = ½ ∨ ½ = ½

 c) 0 → (½ → 0) = 1 → ½ = ½

 d) (1 → ½) ∧ (½ → 0) → (1 → 0) = ½ ∧ ½ → 0 = ½ → 0 = ½

2. Gödel logic proofs:

 a) p → (q → p):

 - If p ≤ q → p, then value is 1

 - If p > q → p, then value is q → p

 - In all cases, result is 1

 b) (p ∧ q) → p:

 - min(p,q) ≤ p always holds

 - Therefore value is always 1

 c) p → (p ∨ q):

 - p ≤ max(p,q) always holds

 - Therefore value is always 1

 d) Counter-example for ¬¬p → p:

 - Let p = 0.5

 - Then ¬p = 0

 - ¬¬p = 0

 - 0 → 0.5 = 0.5 ≠ 1

3. Falsifying interpretations:

 a) p ∨ ¬p:

 Let p = ½, then ¬p = ½, so p ∨ ¬p = ½

 b) (p → q) → (¬q → ¬p):

 p = 1, q = ½ gives value ½

 c) (p → q) ∧ (q → r) → (p → r):

 p = 1, q = ½, r = 0 gives value ½

 d) p → (q → (p ∧ q)):

 p = 1, q = ½ gives value ½

4. Post 4-valued logic:

 a) Truth table for cyclical negation:

 p ¬p

 0 ⅓

 ⅓ ⅔

 ⅔ 1

 1 0

 b) p ∨ ¬p = 1 when:

 p = ⅔ or p = 1 (as ¬p = 1 or ¬p = 0 respectively)

 c) For p = ⅔, q = ⅓:

 ⅔ → ⅓ = ⅓

5. Five-valued program state logic:

 a) Negation:

 p ¬p

 R F

 W U

 C F

 F R

 U U

 b) Conjunction (∧):

 ∧ R W C F U

 R R W C F U

 W W W W F U

 C C W C F U

 F F F F F F

 U U U U F U

 c) Disjunction (∨):

 ∨ R W C F U

 R R R R R R

 W R W C W W

 C R C C C C

 F R W C F U

 U R W C U U

 d) Implication (→):

 → R W C F U

 R R W C F U

 W R R C F U

 C R W R F U

 F R R R R R

 U R W C F U`
    },
    {
      id: "proof-theory",
      title: "Advanced Proof Theory",
      content: `Fuzzy Logic

 Introduction

Fuzzy logic extends many-valued logic to handle degrees of truth, allowing for reasoning about imprecise or approximate information. Unlike classical logic's binary truth values or many-valued logic's discrete truth levels, fuzzy logic operates on the continuous interval [0,1].

 Fundamental Concepts

 Fuzzy Sets

A fuzzy set A in X is characterized by a membership function:

μₐ: X → [0,1]

Properties:

1. Support: supp(A) = {x ∈ X | μₐ(x) > 0}

2. Core: core(A) = {x ∈ X | μₐ(x) = 1}

3. Height: h(A) = sup{μₐ(x) | x ∈ X}

4. α-cut: Aα = {x ∈ X | μₐ(x) ≥ α}

 Fuzzy Operations

 Standard Operations

1. Complement: μ¬ₐ(x) = 1 - μₐ(x)

2. Union: μₐ∪ᵦ(x) = max(μₐ(x), μᵦ(x))

3. Inter`
    },
    {
      id: "section-4",
      title: "Section 4",
      content: `section: μₐ∩ᵦ(x) = min(μₐ(x), μᵦ(x))

 T-Norms and T-Conorms

T-Norm (generalized AND):

- Minimum: T_M(a,b) = min(a,b)

- Product: T_P(a,b) = a·b

- Łukasiewicz: T_L(a,b) = max(0, a+b-1)

T-Conorm (generalized OR):

- Maximum: S_M(a,b) = max(a,b)

- Probabilistic sum: S_P(a,b) = a+b-a·b

- Łukasiewicz: S_L(a,b) = min(1, a+b)

 Fuzzy Logic Systems

 Components

1. Fuzzification Interface

 - Converts crisp inputs to fuzzy values

 - Applies membership functions

2. Fuzzy Rule Base

 - IF-THEN rules

 - Linguistic variables

 - Fuzzy implications

3. Fuzzy Inference Engine

 - Applies fuzzy reasoning

 - Combines rule outputs

4. Defuzzification Interface

 - Converts fuzzy outputs to crisp values

 - Common methods:

 * Center of gravity

 * Mean of maxima

 * Weighted average

 Linguistic Variables

Components:

- Name

- Universe of discourse

- Fuzzy sets

- Linguistic terms

Example:

Temperature:

- Universe: [0°C, 40°C]

- Terms: {Cold, Warm, Hot}

- Membership functions for each term

 Fuzzy Inference Methods

 Mamdani Method

1. Fuzzify inputs

2. Apply fuzzy operators

3. Apply implication method

4. Aggregate outputs

5. Defuzzify

 Sugeno Method

1. Similar to Mamdani but:

 - Output membership functions are linear or constant

 - Defuzzification simplified to weighted average

 Tsukamoto Method

1. Monotonic membership functions

2. Weighted average defuzzification

 Applications

 Control Systems

- Industrial process control

- Consumer electronics

- Automotive systems

- Climate control

 Decision Support

- Medical diagnosis

- Risk assessment

- Financial analysis

- Pattern recognition

 Artificial Intelligence

- Expert systems

- Neural networks

- Pattern classification

- Natural language processing

Homework Problems

1. For the following fuzzy sets A and B on X = [0,10], calculate:

 A(x) = (x-2)/(6-2) for x ∈ [2,6], 0 otherwise

 B(x) = (8-x)/(8-4) for x ∈ [4,8], 0 otherwise

 a) A ∪ B

 b) A ∩ B

 c) ¬A

 d) The support and core of both sets

2. Given linguistic variable "Age" with terms {Young, Middle-aged, Old}:

 Young(x) = 1 if x ≤ 20, (40-x)/20 if 20 < x ≤ 40, 0 otherwise

 Middle-aged(x) = (x-30)/20 if 30 ≤ x < 50, (70-x)/20 if 50 ≤ x ≤ 70

 Old(x) = (x-60)/20 if 60 ≤ x < 80, 1 if x ≥ 80

 Calculate:

 a) Membership values for age 35

 b) Membership values for age 55

 c) α-cuts for α = 0.7

 d) Support of each fuzzy set

3. Design a fuzzy control system for a shower temperature controller:

 a) Define linguistic variables for temperature and flow rate

 b) Write appropriate fuzzy rules

 c) Sketch membership functions

 d) Describe the inference process

4. Using different t-norms, calculate:

 a) T_M(0.7, 0.4), T_P(0.7, 0.4), T_L(0.7, 0.4)

 b) S_M(0.7, 0.4), S_P(0.7, 0.4), S_L(0.7, 0.4)

 c) Compare and explain the differences

 d) Prove that T_L(a,b) ≤ T_P(a,b) ≤ T_M(a,b)

5. For a Mamdani fuzzy system with rules:

 IF service is good AND food is delicious THEN tip is high

 IF service is poor OR food is bad THEN tip is low

 Given:

 service(7) = 0.8, service(3) = 0.3

 food(8) = 0.9, food(4) = 0.2

 Calculate:

 a) Rule strengths

 b) Output fuzzy set

 c) Crisp output using center of gravity

 d) Crisp output using mean of maxima

Solutions

1. Fuzzy set calculations:

 a) A ∪ B:

 For x ∈ [2,4]: μₐ∪ᵦ(x) = (x-2)/4

 For x ∈ [4,6]: μₐ∪ᵦ(x) = max((x-2)/4, (8-x)/4)

 For x ∈ [6,8]: μₐ∪ᵦ(x) = (8-x)/4

 b) A ∩ B:

 For x ∈ [4,6]: μₐ∩ᵦ(x) = min((x-2)/4, (8-x)/4)

 0 otherwise

 c) ¬A:

 For x ∈ [2,6]: μ¬ₐ(x) = 1 - (x-2)/4

 1 otherwise

 d) Support:

 supp(A) = (2,6)

 supp(B) = (4,8)

 Core: Both sets have empty cores

2. Age membership values:

 a) For age 35:

 Young(35) = 0.25

 Middle-aged(35) = 0.25

 Old(35) = 0

 b) For age 55:

 Young(55) = 0

 Middle-aged(55) = 0.75

 Old(55) = 0

 c) 0.7-cuts:

 Young: [0,26]

 Middle-aged: [44,56]

 Old: [74,∞)

 d) Support:

 Young: [0,40]

 Middle-aged: [30,70]

 Old: [60,∞)

3. Shower controller design:

 a) Linguistic variables:

 Temperature: {Cold, Comfortable, Hot}

 Flow Rate: {Low, Medium, High}

 b) Rules:

 IF temp is Cold AND flow is Medium THEN increase_temp is High

 IF temp is Hot AND flow is Medium THEN decrease_temp is High

 IF temp is Comfortable THEN maintain_temp

 c) Membership functions:

 Temperature:

 Cold: trapezoidal(0,0,15,25)

 Comfortable: triangular(20,25,30)

 Hot: trapezoidal(25,35,50,50)

 d) Inference:

 1. Fuzzify inputs

 2. Apply AND operator

 3. Implication using minimum

 4. Aggregate using maximum

 5. Defuzzify using centroid

4. T-norm calculations:

 a) T_M(0.7, 0.4) = 0.4

 T_P(0.7, 0.4) = 0.28

 T_L(0.7, 0.4) = 0.1

 b) S_M(0.7, 0.4) = 0.7

 S_P(0.7, 0.4) = 0.82

 S_L(0.7, 0.4) = 1.0

 c) T-norms give increasingly stringent AND operations

 T-conorms give increasingly permissive OR operations

 d) Proof:

 For any a,b ∈ [0,1]:

 a+b-1 ≤ a·b ≤ min(a,b)

 Therefore T_L ≤ T_P ≤ T_M

5. Restaurant fuzzy system:

 a) Rule strengths:

 Rule 1: min(0.8, 0.9) = 0.8

 Rule 2: max(0.3, 0.2) = 0.3

 b) Output fuzzy set:

 μ_out(x) = max(min(0.8, μ_high(x)), min(0.3, μ_low(x)))

 c) Center of gravity:

 Assuming typical membership functions:

 CoG ≈ 18% tip

 d) Mean of maxima:

 MoM ≈ 20% tip`
    },
    {
      id: "computational-logic",
      title: "Computational Logic",
      content: `Intuitionistic Logic

 Introduction

Intuitionistic logic, developed by L.E.J. Brouwer and formalized by Arend Heyting, is a constructive approach to mathematical reasoning. Unlike classical logic, it rejects the law of excluded middle and double negation elimination, requiring constructive proofs of existence rather than proofs by contradiction.

 Philosophical Foundations

 Constructivism

- Mathematical objects exist only through mental construction

- Truth requires constructive proof

- Rejection of purely existential proofs

- Focus on actual computation and construction

 Key Principles

1. Proof as construction

2. Truth as verifiability

3. Existence requires constructive demonstration

4. Meaning through use

 Formal System

 Syntax

The language includes:

- Propositional variables: p, q, r, ...

- Logical connectives: ∧, ∨, →, ¬

- Parentheses: (, )

 Natural Deduction Rules

 Conjunction

'''

 A B

 --------- (∧I)

 A ∧ B

 A ∧ B A ∧ B

 ------- (∧E₁) ------- (∧E₂)

 A B

'''

 Disjunction

'''

 A B

 ------- (∨I₁) ------- (∨I₂)

 A ∨ B A ∨ B

 A ∨ B [A] [B]

 ... ...

 C C

 ----------------------- (∨E)

 C

'''

 Implication

'''

 [A]

 ...

 B

 --------- (→I)

 A → B

 A A → B

 ----------- (→E)

 B

'''

 Negation

'''

 [A]

 ...

 ⊥

 -------- (¬I)

 ¬A

 A ¬A

 --------- (¬E)

 ⊥

'''

 Key Differences from Classical Logic

1. Rejected Principles:

 - Law of excluded middle (A ∨ ¬A)

 - Double negation elimination (¬¬A → A)

 - Peirce's law ((A → B) → A) → A

 - Contraposition in full generality

2. Valid Principles:

 - Double negation introduction (A → ¬¬A)

 - Constructive dilemma ((A → B) ∧ (C → D) ∧ (A ∨ C)) → (B ∨ D)

 - Ex falso quodlibet (⊥ → A)

 Semantics

 Kripke Semantics

- Frames ⟨W,≤⟩ where:

 * W is a set of possible worlds

 * ≤ is a partial order (reflexive, transitive)

- Persistence requirement:

 * If w ≤ w' and w ⊨ p then w' ⊨ p

 Truth Conditions

1. w ⊨ A ∧ B iff w ⊨ A and w ⊨ B

2. w ⊨ A ∨ B iff w ⊨ A or w ⊨ B

3. w ⊨ A → B iff ∀w'≥w(w' ⊨ A implies w' ⊨ B)

4. w ⊨ ¬A iff ∀w'≥w(w' ⊭ A)

 Applications

 Computer Science

- Program extraction from proofs

- Type theory and programming languages

- Constructive mathematics

- Verified computation

 Mathematics

- Constructive analysis

- Intuitionistic set theory

- Category theory

- Topology

 Logic Programming

- Proof assistants

- Automated theorem proving

- Type checking

- Program synthesis

Homework Problems

1. Prove the following in intuitionistic logic:

 a) A → ¬¬A

 b) ¬(A ∧ ¬A)

 c) (A → B) → (¬B → ¬A)

 d) ¬¬(A ∨ ¬A)

2. For each formula, either provide an intuitionistic proof or explain why it fails intuitionistically:

 a) ((A → B) → A) → A

 b) ¬¬A → A

 c) (¬A → B) → (¬B → A)

 d) A ∨ ¬A

3. Construct Kripke models that show the following are not intuitionistically valid:

 a) ¬¬p → p

 b) ((p → q) → p) → p

 c) (¬p → q) ∨ (¬q → p)

 d) p ∨ ¬p

4. For the following sequents, determine which are intuitionistically valid:

 a) A → B, B → C ⊢ A → C

 b) ¬¬A ⊢ A

 c) ⊢ ((A → B) → A) → A

 d) A ∨ B, ¬A ⊢ B

5. Compare classical and intuitionistic treatments of:

 a) Disjunction property

 b) Existence property

 c) Double negation

 d) Proof by contradiction

Solutions

1. Intuitionistic proofs:

 a) A → ¬¬A:

 '''

 [A]₁ [¬A]₂

 ----------- (¬E)

 ⊥

 --------- (¬I)₂

 ¬¬A

 --------- (→I)₁

 A → ¬¬A

 '''

 b) ¬(A ∧ ¬A):

 '''

 [A ∧ ¬A]₁

 --------- (∧E₁) [A ∧ ¬A]₁

 A --------- (∧E₂)

 ¬A

 --------------------------- (¬E)

 ⊥

 ----------------------- (¬I)₁

 ¬(A ∧ ¬A)

 '''

 c) (A → B) → (¬B → ¬A):

 '''

 [A → B]₁ [¬B]₂ [A]₃

 ---------------------- (→E)

 B

 ---------------------- (¬E)

 ⊥

 -------------------- (¬I)₃

 ¬A

 -------------------- (→I)₂

 ¬B → ¬A

 -------------------- (→I)₁

 (A → B) → (¬B → ¬A)

 '''

 d) ¬¬(A ∨ ¬A):

 [Proof omitted - requires complex derivation]

2. Analysis:

 a) Not intuitionistically valid (Peirce's law)

 b) Not intuitionistically valid (double negation elimination)

 c) Not intuitionistically valid

 d) Not intuitionistically valid (law of excluded middle)

3. Kripke models:

 a) For ¬¬p → p:

 W = {w₁, w₂}

 w₁ ≤ w₂

 V(p) = {w₂}

 b) For ((p → q) → p) → p:

 W = {w₁, w₂, w₃}

 w₁ ≤ w₂ ≤ w₃

 V(p) = {w₃}

 V(q) = {w₂, w₃}

 c) Similar constructions for remaining formulas

4. Validity analysis:

 a) A → B, B → C ⊢ A → C is valid (by composition of implications)

 b) ¬¬A ⊢ A is not valid (requires double negation elimination)

 c) ⊢ ((A → B) → A) → A is not valid (Peirce's law)

 d) A ∨ B, ¬A ⊢ B is valid (by disjunction elimination)

5. Comparison:

 a) Disjunction property:

 - Intuitionistic: If ⊢ A ∨ B then ⊢ A or ⊢ B

 - Classical: Does not have this property

 b) Existence property:

 - Intuitionistic: If ⊢ ∃xA(x) then ⊢ A(t) for some term t

 - Classical: Does not have this property

 c) Double negation:

 - Intuitionistic: A → ¬¬A valid, but ¬¬A → A not valid

 - Classical: Both directions valid

 d) Proof by contradiction:

 - Intuitionistic: Limited use; cannot prove positive statements

 - Classical: Unrestricted use



--- Chapter 8 ---

 Linear Logic

 Introduction

Linear logic, introduced by Jean-Yves Girard in 1987, is a resource-conscious logic that tracks how premises are used in deductions. Unlike classical logic, where assumptions can be used arbitrarily many times or not at all, linear logic treats premises as resources that must be used exactly once.

 Basic Concepts

 Resource Management

- No contraction: A premise cannot be used multiple times

- No weakening: A premise cannot be ignored

- Each premise must be used exactly once

 Connectives

 Multiplicative Connectives

- Multiplicative conjunction (⊗): "both simultaneously"

- Multiplicative disjunction (⅋): "par"

- Linear implication (⊸): "consumes... produces..."

 Additive Connectives

- Additive conjunction (&): "external choice"

- Additive disjunction (⊕): "internal choice"

 Exponentials

- Of course (!): Allows reuse

- Why not (?): Allows discard

 Sequent Calculus

 Basic Rules

'''

Identity and Cut:

A ⊢ A (id) Γ ⊢ A A,Δ ⊢ B

 ---------------- (cut)

 Γ,Δ ⊢ B

Multiplicative Rules:

Γ ⊢ A Δ ⊢ B Γ,A,B ⊢ C

-------------- (⊗R) ------------ (⅋L)

Γ,Δ ⊢ A ⊗ B Γ,A⅋B ⊢ C

Γ,A ⊢ B

------------ (⊸R)

Γ ⊢ A ⊸ B

Additive Rules:

Γ ⊢ A Γ ⊢ B Γ,A ⊢ C

-------------- (&R) ------------ (⊕L₁)

 Γ ⊢ A&B Γ,A⊕B ⊢ C

'''

 Exponential Rules

'''

!Γ ⊢ A

------- (!R)

!Γ ⊢ !A

Γ,A ⊢ B

--------- (!)

Γ,!A ⊢ B

Γ ⊢ B

--------- (weakening)

Γ,!A ⊢ B

Γ,!A,!A ⊢ B

----------- (contraction)

Γ,!A ⊢ B

'''

 Fragments of Linear Logic

 Multiplicative Linear Logic (MLL)

- Only multiplicative connectives (⊗, ⅋, ⊸)

- Models resource combination and exchange

 Multiplicative Additive Linear Logic (MALL)

- Adds additive connectives (&, ⊕)

- Models choice and alternatives

 Full Linear Logic

- Includes exponentials (!, ?)

- Recovers classical/intuitionistic features through modalities

 Proof Nets

- Graphical representation of proofs

- Eliminates bureaucratic commutations

- Correctness criterion through trip condition

 Construction Rules

1. Axiom links for identities

2. Par and tensor links for multiplicatives

3. Boxes for exponentials

4. Correctness through acyclicity and connectedness

 Applications

 Computer Science

- Concurrent programming

- Resource management

- Process calculi

- Memory management

 Programming Languages

- Type systems

- Resource tracking

- Garbage collection

- Linear types

 Logic Programming

- Resource-conscious computation

- Transaction management

- State modeling

- Protocol verification

Homework Problems

1. Prove the following sequents in linear logic:

 a) A ⊗ B ⊢ B ⊗ A

 b) A ⊸ B, B ⊸ C ⊢ A ⊸ C

 c) !(A & B) ⊢ !A ⊗ !B

 d) A ⊗ (B ⊕ C) ⊢ (A ⊗ B) ⊕ (A ⊗ C)

2. For each sequent, determine if it is provable and explain why:

 a) A ⊢ A ⊗ A

 b) A & B ⊢ A ⊗ B

 c) !A ⊢ A ⊗ A

 d) (A ⊸ B) ⊗ A ⊢ B

3. Draw proof nets for:

 a) A ⊗ (B⅋C) ⊢ (A ⊗ B)⅋C

 b) A ⊸ B ⊢ (A ⊗ C) ⊸ (B ⊗ C)

 c) (A⅋B) ⊗ (C⅋D) ⊢ (A ⊗ C)⅋(B ⊗ D)

4. Model the following scenarios in linear logic:

 a) A vending machine that requires two coins for a candy

 b) A library where books can be borrowed and returned

 c) A chemical reaction where 2A + B → C + D

 d) A bank account with deposit and withdrawal operations

5. Compare the resource management of:

 a) Classical logic vs. linear logic

 b) Intuitionistic logic vs. linear logic

 c) Linear logic with and without exponentials

 d) Different fragments of linear logic (MLL, MALL)

Solutions

1. Linear logic proofs:

 a) A ⊗ B ⊢ B ⊗ A:

 '''

 A ⊢ A B ⊢ B

 --------------- (⊗R)

 A,B ⊢ B ⊗ A

 --------------- (⊗L)

 A ⊗ B ⊢ B ⊗ A

 '''

 b) A ⊸ B, B ⊸ C ⊢ A ⊸ C:

 '''

 A ⊢ A B ⊢ B

 ------------- (⊸L)

 A,A ⊸ B ⊢ B C ⊢ C

 --------------------- (⊸L)

 A,A ⊸ B,B ⊸ C ⊢ C

 --------------------- (⊸R)

 A ⊸ B,B ⊸ C ⊢ A ⊸ C

 '''

 c,d) [Similar detailed proofs]

2. Provability analysis:

 a) A ⊢ A ⊗ A: Not provable (violates linearity)

 b) A & B ⊢ A ⊗ B: Not provable (additive vs. multiplicative)

 c) !A ⊢ A ⊗ A: Provable (using contraction)

 d) (A ⊸ B) ⊗ A ⊢ B: Provable (modus ponens with resources)

3. Proof nets:

 [Detailed drawings showing correct linkages and boxes]

4. Resource modeling:

 a) Vending machine:

 coin ⊗ coin ⊸ candy

 b) Library:

 borrow: book ⊸ borrowed_book

 return: borrowed_book ⊸ book

 c) Chemical reaction:

 !A ⊗ !A ⊗ !B ⊸ !C ⊗ !D

 d) Bank account:

 deposit: money ⊸ balance ⊗ (balance ⊸ new_balance)

 withdraw: balance ⊸ money ⊗ new_balance

5. Comparison analysis:

 a) Classical vs. Linear:

 - Classical: Unlimited resource use

 - Linear: Exact resource counting

 - Example: A ⊢ A ∧ A valid classically, invalid linearly

 b) Intuitionistic vs. Linear:

 - Intuitionistic: Resources can be duplicated/discarded

 - Linear: Precise resource tracking

 - Bridge: Linear becomes intuitionistic with !

 c) Linear Logic with/without exponentials:

 - Without: Pure resource management

 - With: Can simulate classical reasoning

 - Trade-off: Expressivity vs. precision

 d) MLL vs. MALL:

 - MLL: Resource combination only

 - MALL: Adds choice mechanisms

 - Expressivity: MALL strictly more expressive



--- Chapter 9 ---

 Relevance Logic

 Introduction

Relevance logic (also called relevant logic) emerged from the critique of the paradoxes of material implication in classical logic. It requires that premises be genuinely relevant to their conclusions, eliminating "irrelevant" implications like (p ∧ ¬p) → q or p → (q → q).

 Philosophical Foundations

 The Relevance Criterion

- Premises must be used in deriving the conclusion

- Variables in conclusion must appear in premises

- No irrelevant premises allowed

 Paradoxes Avoided

1. Paradoxes of material implication:

 - p → (q → p)

 - ¬p → (p → q)

 - p → (q ∨ ¬q)

2. Paradoxes of strict implication:

 - (p ∧ ¬p) → q

 - p → (q → q)

 - □p → (q → p)

 Formal Systems

 System R (Basic Relevant Logic)

 Axioms

1. A → A

2. (A → B) → ((B → C) → (A → C))

3. A → ((A → B) → B)

4. (A ∧ B) → A

5. (A ∧ B) → B

6. ((A → B) ∧ (A → C)) → (A → (B ∧ C))

7. A → (A ∨ B)

8. B → (A ∨ B)

9. ((A → C) ∧ (B → C)) → ((A ∨ B) → C)

 Rules of Inference

1. A, A → B ⊢ B (Modus Ponens)

2. A, B ⊢ A ∧ B (Adjunction)

 System E (Entailment)

Adds to R:

- Modal necessity operator □

- Restricted transitivity

- Additional axioms for necessity

 System T (Ticket Entailment)

- Weaker than R

- Based on ticket inference idea

- Preserves stronger relevance

 Semantics

 Routley-Meyer Semantics

Frame ⟨K,R,*,0⟩ where:

- K is set of worlds

- R is ternary accessibility relation

- * is Routley star operation

- 0 is normal world

 Truth Conditions

1. Rabc and a ⊨ A → B implies: if b ⊨ A then c ⊨ B

2. a ⊨ A ∧ B iff a ⊨ A and a ⊨ B

3. a ⊨ A ∨ B iff a ⊨ A or a ⊨ B

4. a ⊨ ¬A iff a* ⊭ A

 Properties

 Variable Sharing

- For A → B to be valid, A and B must share variables

- Ensures genuine connection between antecedent and consequent

 Consistency

- No formula implies its own negation

- (A → ¬A) → ¬A is not valid

- Paraconsistent: contradictions don't imply everything

 Connection to Other Logics

- Weaker than classical logic

- Related to linear logic

- Connections to substructural logics

 Applications

 Computer Science

- Program specification

- Database dependencies

- Information flow

- Type systems

 Artificial Intelligence

- Relevant reasoning

- Knowledge representation

- Expert systems

- Causal inference

 Philosophy

- Causation theories

- Scientific explanation

- Conditional reasoning

- Ontological dependence

Homework Problems

1. For each of the following formulas, determine if they are valid in R and justify:

 a) (A → B) → (¬B → ¬A)

 b) ((A → B) ∧ (B → C)) → (A → C)

 c) A → ((A → B) → B)

 d) (A ∧ (A → B)) → B

2. Construct Routley-Meyer models that invalidate:

 a) p → (q → p)

 b) (p ∧ ¬p) → q

 c) p → (q ∨ ¬q)

 d) (p → q) → (¬q → ¬p)

3. Prove the following in system R:

 a) A → (B → (A ∧ B))

 b) (A → (B → C)) → ((A ∧ B) → C)

 c) (A → B) → ((B → C) → (A → C))

 d) (A → (A → B)) → (A → B)

4. Compare relevance logic with:

 a) Classical logic

 b) Intuitionistic logic

 c) Linear logic

 d) Modal logic

Regarding:

 - Treatment of implication

 - Handling of paradoxes

 - Proof theory

 - Applications

5. Model the following scenarios in relevance logic:

 a) Database dependencies

 b) Program specifications

 c) Scientific explanations

 d) Causal relationships

Solutions

1. Validity analysis:

 a) (A → B) → (¬B → ¬A): Valid in R

 - Shares variables

 - Preserves relevance

 - Constructive contraposition

 b) ((A → B) ∧ (B → C)) → (A → C): Valid in R

 - Transitivity of implication

 - All variables properly connected

 c) A → ((A → B) → B): Valid in R

 - Instance of axiom 3

 - Modus ponens structure

 d) (A ∧ (A → B)) → B: Valid in R

 - Follows from modus ponens

 - Variables properly shared

2. Routley-Meyer models:

 a) For p → (q → p):

 K = {0,1}, R = {(0,0,0),(0,1,1)}, 0* = 0

 V(p) = {0}, V(q) = {1}

 [Similar constructions for b, c, d]

3. Proofs in system R:

 a) A → (B → (A ∧ B)):

 '''

 1. A → A (Axiom 1)

 2. B → B (Axiom 1)

 3. A,B ⊢ A ∧ B (Adjunction)

 4. A → (B → (A ∧ B)) (→-Introduction)

 '''

 [Similar detailed proofs for b, c, d]

4. Comparative analysis:

 a) vs Classical logic:

 - Stricter implication

 - Avoids paradoxes

 - More complex semantics

 - More limited applications

 b) vs Intuitionistic logic:

 - Different motivation

 - Similar rejection of paradoxes

 - Different treatment of negation

 - Compatible applications

 c) vs Linear logic:

 - Different resource management

 - Similar attention to premise use

 - Compatible proof theories

 - Complementary applications

 d) vs Modal logic:

 - Different treatment of necessity

 - Different semantics

 - Compatible extensions

 - Different application domains

5. Modeling:

 a) Database dependencies:

 - FD: A → B means A genuinely determines B

 - Join dependencies require shared attributes

 - Transitive dependencies properly tracked

 b) Program specifications:

 - Preconditions relevantly imply postconditions

 - Resource dependencies tracked

 - State transitions properly connected

 c) Scientific explanations:

 - Causes relevantly connected to effects

 - No spurious correlations

 - Genuine explanatory power

 d) Causal relationships:

 - Direct causal connections

 - No irrelevant factors

 - Proper temporal ordering

 * Relevance logic`
    }
  ]
};
    