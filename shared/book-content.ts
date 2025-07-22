export interface BookSection {
  id: string;
  title: string;
  content: string;
}

export interface BookContent {
  title: string;
  author: string;
  sections: BookSection[];
}

// Book 1 Content
export const bookContent: BookContent = {
  title: "Mathematical Logic - Book 1",
  author: "Comprehensive Course",
  sections: [
    {
      id: "section-1",
      title: "Section 1",
      content: `Logic

Mathematical Logic Track



--- Part 1 ---



Foundations

Topics covered: 

- Propositional Logic

 * Truth tables and validity

 * Natural deduction systems

 * Resolution method

- First-Order Predicate Logic

 * Syntax and semantics

 * Quantifiers and variables

 * First-order theories

- Set Theory

 * Naive set theory

 * The Nature of Natural Numbers

 *Defining Zero and the Successor Operation

 *Set-theoretic Reconstructions of Arithmetical Operations

 *Set-theoretic Reconstructions of Ordered Pairs

 *Mathematical Induction – From Sets to Sequences

 *Transfinite Induction – Beyond the Natural Numbers

 * Serial Order and Mathematical Structure

 *Higher-Order Relations and Similarly Among Relations 

 *Practical Applications of Isomorphism

 * The Construction of the Rational and Real Numbers

 * Infinite Cardinal Numbers

 * Ordinal Numbers and Series 

 * Limits and Continuity – A Logical Analysis 

 * The Continuum Hypothesis – Foundations 

 * The Continuum Hypothesis - Gödel's Universe

 * Lecture: The Continuum Hypothesis - Cohen's Forcing

 *Lecture: The Continuum Hypothesis - Modern Perspectives and Large Cardinals

 *Lecture: Axiom of Choice and Related Concepts

- Proof Techniques

 * Direct proof

 * Proof by contradiction

 * Mathematical induction

 * Structural induction

Table of Contents

Course 1 Propositional Logic

Lecture 1: Introduction to Truth Tables and Validity

Homework Assignment 1: Truth Tables and Validity

Answer Key: Truth Tables and Validity Homework

Lecture 2: Natural Deduction Systems

Homework Assignment 2: Natural Deduction

Answer Key: Natural Deduction Homework

Lecture 3: The Resolution Method

Homework Assignment 3: Resolution Method

Answer Key: Resolution Method Homework

Course 2 First-order Predicate Logic

Lecture 1: Syntax and Semantics of First-Order Logic

Homework Assignment 1: First-Order Logic Syntax and Semantics

Answer Key: First-Order Logic Syntax and Semantics

Lecture 2: Quantifiers and Variables

Homework Assignment 2: Quantifiers and Variables

Answer Key: Quantifiers and Variables

Lecture 3: First-Order Theories

Homework Assignment 3: First-Order Theories

Answer Key: First-Order Theories

Course 3 Set Theory

Lecture: Introduction to Naive Set Theory

Homework Assignment 1: Naive Set Theory

Answer Key: Naive Set Theory Homework

Lecture: The Nature of Natural Numbers

Homework Assignment: The Nature of Natural Numbers

Answer Key: The Nature of Natural Numbers

Lecture: Defining Zero and the Successor Operation

Homework Assignment: Zero and Succession

Answer Key: Zero and Succession

Lecture: Set-theoretic Reconstructions of Arithmetical Operations

Homework Assignment: Set-theoretic Operations

Answer Key: Set-theoretic Operations

Lecture: Set-Theoretic Construction of Ordered Pairs

Homework Assignment: Ordered Pairs

Answer Key: Ordered Pairs

Lecture: Mathematical Induction - From Sets to Sequences

Homework Assignment: Mathematical Induction

Answer Key: Mathematical Induction

Lecture: Transfinite Induction - Beyond the Natural Numbers

Homework Assignment: Transfinite Induction

Answer Key: Transfinite Induction

Lecture: Serial Order and Mathematical Structure

Homework Assignment: Serial Order

Answer Key: Serial Order

Lecture: Higher-Order Relations and Similarity Among Relations

Homework Assignment: Higher-Order Relations

Answer Key: Higher-Order Relations

Lecture: Practical Applications of Isomorphism

Homework Assignment: Practical Isomorphisms

Answer Key: Practical Isomorphisms

Lecture: The Construction of Rational and Real Numbers

Homework Assignment: Rational and Real Numbers

Answer Key: Rational and Real Numbers

Lecture: Infinite Cardinal Numbers

Homework Assignment: Infinite Cardinals

Answer Key: Infinite Cardinals

Lecture: Ordinal Numbers and Series

Homework Assignment: Ordinal Numbers and Series

Answer Key: Ordinal Numbers and Series

Lecture: Limits and Continuity - A Logical Analysis

Homework Assignment: Limits and Continuity

Answer Key: Limits and Continuity

Lecture: The Continuum Hypothesis - Foundations

Homework Assignment 1: Foundations of the Continuum Hypothesis

Answer Key: Foundations of the Continuum Hypothesis

Lecture: The Continuum Hypothesis - Gödel's Universe

Homework Assignment 2: Gödel's Constructible Universe

Answer Key: Gödel's Constructible Universe

Lecture: The Continuum Hypothesis - Cohen's Forcing

Homework Assignment 3: Cohen's Forcing

Answer Key: Cohen's Forcing

Lecture: The Continuum Hypothesis - Modern Perspectives and Large Cardinals

Homework Assignment 4: Modern Perspectives on CH

Answer Key: Modern Perspectives on CH

Lecture: Axiom of Choice and Related Concepts

Homework Assignment: Axiom of Choice and Related Concepts

Answer Key: Axiom of Choice and Related Concepts

Course 4 Proof Techniques

Lecture: Direct Proof - The Foundation of Mathematical Reasoning

Homework Assignment: Direct Proof

Answer Key: Direct Proof

Lecture: Proof by Contradiction - When Direct Proof Fails

Homework Assignment: Proof by Contradiction

Answer Key: Proof by Contradiction

Lecture: Proof by Mathematical Induction

Homework Assignment: Mathematical Induction

Answer Key: Mathematical Induction

Lecture: Structural Induction - Reasoning About Recursive Structures

Answer Key: Structural Induction

Course 1 Propositional Logic

 * Truth tables and validity

 * Natural deduction systems

 * Resolution method

 Lecture 1: Introduction to Truth Tables and Validity

 1. What is a Proposition?

A proposition is a declarative sentence that is either true or false, but not both. Let's examine some examples:

✓ These are propositions:

- "Paris is the capital of France."

- "2 + 2 = 5"

- "All prime numbers are odd."

- "If it's raining, then the ground is wet."

✗ These are not propositions:

- "How are you?" (question)

- "Close the door!" (command)

- "x + 1 = 5" (variable expression)

- "This sentence is false." (paradox)

 2. Basic Logical Operators

We use symbols to represent logical operations. Here are the fundamental operators:

1. Negation (¬): "not"

 - ¬P means "not P"

 - If P is true, ¬P is false

 - If P is false, ¬P is true

2. Conjunction (∧): "and"

 - P ∧ Q means "P and Q"

 - True only when both components are true

3. Disjunction (∨): "or"

 - P ∨ Q means "P or Q"

 - True when at least one component is true

 - Note: This is inclusive OR

4. Conditional (→): "if...then"

 - P → Q means "if P then Q"

 - False only when antecedent is true and consequent is false

5. Biconditional (↔): "if and only if"

 - P ↔ Q means "P if and only if Q"

 - True when both components have same truth value

 3. Truth Tables: Basic Construction

A truth table shows all possible truth values for a compound proposition. Let's construct them:

 Single Proposition (P):

'''

P | ¬P

---------

T | F

F | T

'''

 Two Propositions (P, Q):

'''

P | Q | P ∧ Q | P ∨ Q | P → Q | P ↔ Q

----------------------------------------

T | T | T | T | T | T

T | F | F | T | F | F

F | T | F | T | T | F

F | F | F | F | T | T

'''

 4. Analyzing Validity Using Truth Tables

An argument is valid if and only if it's impossible for all premises to be true while the conclusion is false.

Example Analysis:

Consider the argument:

1. If it rains, the ground gets wet. (P → Q)

2. It is raining. (P)

∴ The ground is wet. (Q)

Truth Table Analysis:

'''

P | Q | P → Q | P | Q (conclusion)

--------------------------------

T | T | T | T | T

T | F | F | T | F

F | T | T | F | T

F | F | T | F | F

'''

Look for rows where:

1. All premises are true (P → Q is true AND P is true)

2. The conclusion is false (Q is false)

If no such row exists, the argument is valid.

 5. Special Types of Propositions

1. Tautology: Always true under all interpretations

 Example: P ∨ ¬P

2. Contradiction: Always false under all interpretations

 Example: P ∧ ¬P

3. Contingent Proposition: Sometimes true, sometimes false

 Example: P ∨ Q

 6. Practice Examples

Let's analyze this compound proposition: (P → Q) ∧ P

'''

P | Q | P → Q | (P → Q) ∧ P

----------------------------

T | T | T | T

T | F | F | F

F | T | T | F

F | F | T | F

'''

 7. Common Valid Argument Forms

1. Modus Ponens:

 P → Q

 P

 ∴ Q

2. Modus Tollens:

 P → Q

 ¬Q

 ∴ ¬P

3. Hypothetical Syllogism:

 P → Q

 Q → R

 ∴ P → R

 Homework Assignment 1: Truth Tables and Validity

 Part A: Basic Concepts (20 points)

1. (5 points) Identify which of the following are propositions. Explain why or why not:

 a) "The moon is made of cheese."

 b) "What time is it?"

 c) "x > 5"

 d) "Let's go to the movies!"

 e) "Chicago is in Illinois."

2. (5 points) For each proposition, write its negation in clear English:

 a) "Today is Monday."

 b) "All birds can fly."

 c) "Some students passed the exam."

 d) "Either it's raining or it's snowing."

 e) "If you study hard, you will pass."

3. (10 points) Translate the following English sentences into symbolic logic:

 a) "If it's sunny, then I'll go swimming."

 b) "I'll study math and chemistry."

 c) "Either John or Mary will attend the party."

 d) "It's not raining and it's cold."

 e) "I'll go to the party if and only if you go."

 Part B: Truth Tables (40 points)

4. (15 points) Construct complete truth tables for:

 a) P → (Q ∨ R)

 b) (P ∧ Q) → R

 c) ¬(P ∨ Q) ↔ (¬P ∧ ¬Q)

5. (15 points) Use truth tables to determine which of the following are tautologies, contradictions, or contingent:

 a) P ∨ ¬P

 b) (P → Q) ∧ (Q → P)

 c) P ∧ ¬P

6. (10 points) Use a truth table to determine if these statements are logically equivalent:

 P → Q and ¬P ∨ Q

 Part C: Validity Analysis (40 points)

7. (20 points) Use truth tables to determine if the following arguments are valid:

 Argument 1:

 P → Q

 Q → R

 ∴ P → R

 Argument 2:

 P ∨ Q

 ¬P

 ∴ Q

8. (20 points) For each invalid argument below, provide a counter-example (an assignment of truth values that makes all premises true but the conclusion false):

 Argument 1:

 P → Q

 Q

 ∴ P

 Argument 2:

 P ∨ Q

 P → R

 ∴ R

 Submission Guidelines:

- Show all work clearly

- For truth tables, include intermediate columns showing your work

- Explain your reasoning for counter-examples

- Due date: Next class session

- Submit electronically in PDF format

 Grading Criteria:

- Correct implementation of logical concepts (40%)

- Clear and complete truth tables (30%)

- Proper explanation of reasoning (20%)

- Neat and organized presentation (10%)

 Answer Key: Truth Tables and Validity Homework

 Part A: Basic Concepts (20 points)

 Question 1 (5 points)

a) "The moon is made of cheese."

 ✓ IS a proposition (1pt)

 - Explanation: It's a declarative statement that is either true or false (in this case, false)

b) "What time is it?"

 ✗ NOT a proposition (1pt)

 - Explanation: It's an interrogative sentence (question)

c) "x > 5"

 ✗ NOT a proposition (1pt)

 - Explanation: Contains a variable; truth value depends on value of x

d) "Let's go to the movies!"

 ✗ NOT a proposition (1pt)

 - Explanation: It's an imperative sentence (command)

e) "Chicago is in Illinois."

 ✓ IS a proposition (1pt)

 - Explanation: Declarative statement with definite truth value (true)

 Question 2 (5 points)

a) "Today is Monday." (1pt)

 Negation: "Today is not Monday." or "It is false that today is Monday."

b) "All birds can fly." (1pt)

 Negation: "Not all birds can fly." or "Some birds cannot fly."

c) "Some students passed the exam." (1pt)

 Negation: "No students passed the exam." or "All students failed the exam."

d) "Either it's raining or it's snowing." (1pt)

 Negation: "It's neither raining nor snowing."

e) "If you study hard, you will pass." (1pt)

 Negation: "You study hard and you do not pass."

 Question 3 (10 points)

a) "If it's sunny, then I'll go swimming." (2pts)

 S → W, where S: "It's sunny" and W: "I'll go swimming"

b) "I'll study math and chemistry." (2pts)

 M ∧ C, where M: "I'll study math" and C: "I'll study chemistry"

c) "Either John or Mary will attend the party." (2pts)

 J ∨ M, where J: "John will attend" and M: "Mary will attend"

d) "It's not raining and it's cold." (2pts)

 ¬R ∧ C, where R: "It's raining" and C: "It's cold"

e) "I'll go to the party if and only if you go." (2pts)

 P ↔ Q, where P: "I'll go" and Q: "You go"

 Part B: Truth Tables (40 points)

 Question 4 (15 points)

a) P → (Q ∨ R) (5pts)

'''

P | Q | R | Q ∨ R | P → (Q ∨ R)

---------------------------------

T | T | T | T | T

T | T | F | T | T

T | F | T | T | T

T | F | F | F | F

F | T | T | T | T

F | T | F | T | T

F | F | T | T | T

F | F | F | F | T

'''

b) (P ∧ Q) → R (5pts)

'''

P | Q | R | P ∧ Q | (P ∧ Q) → R

--------------------------------

T | T | T | T | T

T | T | F | T | F

T | F | T | F | T

T | F | F | F | T

F | T | T | F | T

F | T | F | F | T

F | F | T | F | T

F | F | F | F | T

'''

c) ¬(P ∨ Q) ↔ (¬P ∧ ¬Q) (5pts)

'''

P | Q | P ∨ Q | ¬(P ∨ Q) | ¬P | ¬Q | ¬P ∧ ¬Q | ¬(P ∨ Q) ↔ (¬P ∧ ¬Q)

----------------------------------------------------------------

T | T | T | F | F | F | F | T

T | F | T | F | F | T | F | T

F | T | T | F | T | F | F | T

F | F | F | T | T | T | T | T

'''

 Question 5 (15 points)

a) P ∨ ¬P (5pts)

'''

P | ¬P | P ∨ ¬P

-----------------

T | F | T

F | T | T

'''

This is a TAUTOLOGY (true in all rows)

b) (P → Q) ∧ (Q → P) (5pts)

'''

P | Q | P → Q | Q → P | (P → Q) ∧ (Q → P)

----------------------------------------

T | T | T | T | T

T | F | F | T | F

F | T | T | F | F

F | F | T | T | T

'''

This is CONTINGENT (sometimes true, sometimes false)

c) P ∧ ¬P (5pts)

'''

P | ¬P | P ∧ ¬P

-----------------

T | F | F

F | T | F

'''

This is a CONTRADICTION (false in all rows)

 Question 6 (10 points)

P → Q and ¬P ∨ Q

'''

P | Q | P → Q | ¬P | ¬P ∨ Q

----------------------------

T | T | T | F | T

T | F | F | F | F

F | T | T | T | T

F | F | T | T | T

'''

These statements ARE logically equivalent (same truth values in all rows)

 Part C: Validity Analysis (40 points)

 Question 7 (20 points)

Argument 1 (10pts):

'''

P | Q | R | P → Q | Q → R | P → R

--------------------------------

T | T | T | T | T | T

T | T | F | T | F | F

T | F | T | F | T | T

T | F | F | F | T | F

F | T | T | T | T | T

F | T | F | T | F | T

F | F | T | T | T | T

F | F | F | T | T | T

'''

The argument IS VALID (when both premises are true, conclusion is always true)

Argument 2 (10pts):

'''

P | Q | P ∨ Q | ¬P | Q (conclusion)

-----------------------------------

T | T | T | F | T

T | F | T | F | F

F | T | T | T | T

F | F | F | T | F

'''

The argument IS VALID (when both premises are true, conclusion is always true)

 Question 8 (20 points)

Argument 1 (10pts): P → Q, Q, ∴ P

Counter-example:

- Let P be false and Q be true

- Then P → Q is true (F → T is T)

- Q is true

- But P is false

- Therefore, premises are true but conclusion is false

Argument 2 (10pts): P ∨ Q, P → R, ∴ R

Counter-example:

- Let P be false, Q be true, and R be false

- Then P ∨ Q is true (F ∨ T is T)

- P → R is true (F → F is T)

- But R is false

- Therefore, premises are true but conclusion is false

 Grading Breakdown

- Part A: 20 points

 - Question 1: 5 points

 - Question 2: 5 points

 - Question 3: 10 points

- Part B: 40 points

 - Question 4: 15 points

 - Question 5: 15 points

 - Question 6: 10 points

- Part C: 40 points

 - Question 7: 20 points

 - Question 8: 20 points

Total: 100 points

 Common Mistakes to Look For:

1. Incomplete truth tables (missing rows)

2. Errors in complex truth table calculations

3. Incorrect negations of conditional statements

4. Confusing validity with truth

5. Incomplete counter-examples

 Lecture 2: Natural Deduction Systems

 1. Introduction to Natural Deduction

Natural deduction is a system for constructing formal proofs that mirrors human reasoning more closely than truth tables. While truth tables are mechanical and comprehensive, they become unwieldy with complex arguments. Natural deduction provides a more elegant approach.

 2. Proof Structure

A formal proof consists of:

1. Premises (given statements)

2. A sequence of steps (each justified by rules of inference)

3. Conclusion (final step)

Format for each line:

'''

Line number. Statement Justification

'''

Example:

'''

1. P → Q Premise

2. P Premise

3. Q 1,2 MP

'''

 3. Basic Rules of Inference

 Modus Ponens (MP)

'''

1. P → Q

2. P

∴ Q

'''

 Modus Tollens (MT)

'''

1. P → Q

2. ¬Q

∴ ¬P

'''

 Conjunction Introduction (∧I)

'''

1. P

2. Q

∴ P ∧ Q

'''

 Conjunction Elimination (∧E)

'''

1. P ∧ Q

∴ P (or Q)

'''

 Disjunction Introduction (∨I)

'''

1. P

∴ P ∨ Q (or Q ∨ P)

'''

 Disjunction Elimination (∨E)

'''

1. P ∨ Q

2. P → R

3. Q → R

∴ R

'''

 Double Negation (DN)

'''

1. ¬¬P

∴ P

'''

(And vice versa)

 4. Derived Rules

 Hypothetical Syllogism (HS)

'''

1. P → Q

2. Q → R

∴ P → R

'''

 Simplification (Simp)

'''

1. P ∧ Q

∴ P (or Q)

'''

 Addition (Add)

'''

1. P

∴ P ∨ Q

'''

 Conjunction (Conj)

'''

1. P

2. Q

∴ P ∧ Q

'''

 5. Complex Proof Strategies

 Conditional Proof (CP)

To prove P → Q:

1. Assume P

2. Derive Q

3. Conclude P → Q

Format:

'''

...

n. | P Assumption

n+1. | ...

n+k. | Q 

n+k+1. P → Q n-n+k CP

'''

 Indirect Proof (IP) / Reductio ad Absurdum

To prove P:

1. Assume ¬P

2. Derive a contradiction

3. Conclude P

Format:

'''

...

n. | ¬P Assumption

n+1. | ...

n+k. | Q ∧ ¬Q Contradiction

n+k+1. P n-n+k IP

'''

 6. Example Proofs

 Example 1: Simple Direct Proof

Prove: P → Q, P ⊢ Q

'''

1. P → Q Premise

2. P Premise

3. Q 1,2 MP

'''

 Example 2: Proof Using CP

Prove: P → Q ⊢ ¬Q → ¬P

'''

1. P → Q Premise

2. | ¬Q Assumption

3. | | P Assumption

4. | | Q 1,3 MP

5. | | Q ∧ ¬Q 2,4 Conj

6. | ¬P 3-5 IP

7. ¬Q → ¬P 2-6 CP

'''

 Example 3: Complex Proof

Prove: P → Q, Q → R ⊢ P → R

'''

1. P → Q Premise

2. Q → R Premise

3. | P Assumption

4. | Q 1,3 MP

5. | R 2,4 MP

6. P → R 3-5 CP

'''

 7. Common Proof Patterns

 Proving A → B from A ⊢ B

1. Assume A

2. Derive B

3. Use CP

 Proving ¬A

1. Assume A

2. Derive contradiction

3. Use IP

 Proving A ∨ B from ¬A ⊢ B

1. Assume ¬B

2. Derive A

3. Use IP and DN

 8. Strategy Tips

1. Work backwards from the conclusion

2. Look for opportunities to use CP or IP

3. Break complex conclusions into simpler parts

4. Use auxiliary assumptions when needed

5. Keep track of scope in subproofs

 9. Common Mistakes to Avoid

1. Invalid justification of steps

2. Incorrect nesting of subproofs

3. Using assumptions outside their scope

4. Forgetting to close subproofs

5. Missing necessary premises

 Homework Assignment 2: Natural Deduction

 Instructions

- Show all steps in your proofs

- Justify each line with the appropriate rule abbreviation

- Number all lines

- Use proper indentation for subproofs

- Each correct proof is worth the indicated points

 Part A: Basic Rules Application (25 points)

1. (5 points) Construct proofs for each of the following using only basic rules of inference:

 a) P → Q, Q → R, P ⊢ R

 b) P ∧ Q ⊢ Q ∧ P

 c) P, Q ⊢ P ∧ Q

 d) P ∧ (Q ∧ R) ⊢ (P ∧ Q) ∧ R

 e) P → Q, Q → R, R → S ⊢ P → S

 Part B: Conditional and Indirect Proofs (35 points)

2. (15 points) Construct proofs for:

 a) ⊢ P → P

 b) P → Q ⊢ ¬Q → ¬P

 c) ⊢ (P ∧ Q) → P

3. (20 points) Use indirect proof (IP) where appropriate to prove:

 a) ¬(P ∧ ¬P)

 b) ⊢ P ∨ ¬P

 c) P → Q, ¬Q ⊢ ¬P

 d) ¬¬P ⊢ P

 Part C: Complex Proofs (40 points)

4. (20 points) Prove the following:

 a) P → (Q → R) ⊢ (P ∧ Q) → R

 b) P → Q, P → R ⊢ P → (Q ∧ R)

5. (20 points) Construct proofs for:

 a) (P → Q) ∧ (P → R) ⊢ P → (Q ∧ R)

 b) P ∨ Q, ¬P ⊢ Q

 Extra Credit (10 points)

6. Prove the following:

 (P → Q) ∧ (R → S), P ∨ R ⊢ Q ∨ S

 Submission Guidelines

- Write all proofs clearly and neatly

- Include line numbers, statements, and justifications

- Properly indent subproofs

- Show all work

- Due: Next class session

 Grading Criteria

- Correct use of rules (40%)

- Proper structure and format (20%)

- Complete justifications (20%)

- Logical flow of proof (20%)

 Rule Abbreviations for Reference

- Modus Ponens: MP

- Modus Tollens: MT

- Conjunction Introduction: ∧I

- Conjunction Elimination: ∧E

- Disjunction Introduction: ∨I

- Disjunction Elimination: ∨E

- Conditional Proof: CP

- Indirect Proof: IP

- Double Negation: DN

- Hypothesis: Hyp

- Premise: Prem

 Answer Key: Natural Deduction Homework

 Part A: Basic Rules Application (25 points)

 1a) P → Q, Q → R, P ⊢ R (5 points)

'''

1. P → Q Premise

2. Q → R Premise

3. P Premise

4. Q 1,3 MP

5. R 2,4 MP

'''

 1b) P ∧ Q ⊢ Q ∧ P (5 points)

'''

1. P ∧ Q Premise

2. P 1 ∧E

3. Q 1 ∧E

4. Q ∧ P 2,3 ∧I

'''

 1c) P, Q ⊢ P ∧ Q (5 points)

'''

1. P Premise

2. Q Premise

3. P ∧ Q 1,2 ∧I

'''

 1d) P ∧ (Q ∧ R) ⊢ (P ∧ Q) ∧ R (5 points)

'''

1. P ∧ (Q ∧ R) Premise

2. P 1 ∧E

3. Q ∧ R 1 ∧E

4. Q 3 ∧E

5. R 3 ∧E

6. P ∧ Q 2,4 ∧I

7. (P ∧ Q) ∧ R 6,5 ∧I

'''

 1e) P → Q, Q → R, R → S ⊢ P → S (5 points)

'''

1. P → Q Premise

2. Q → R Premise

3. R → S Premise

4. | P Assumption

5. | Q 1,4 MP

6. | R 2,5 MP

7. | S 3,6 MP

8. P → S 4-7 CP

'''

 Part B: Conditional and Indirect Proofs (35 points)

 2a) ⊢ P → P (5 points)

'''

1. | P Assumption

2. P → P 1-1 CP

'''

 2b) P → Q ⊢ ¬Q → ¬P (5 points)

'''

1. P → Q Premise

2. | ¬Q Assumption

3. | | P Assumption

4. | | Q 1,3 MP

5. | | Q ∧ ¬Q 2,4 ∧I

6. | ¬P 3-5 IP

7. ¬Q → ¬P 2-6 CP

'''

 2c) ⊢ (P ∧ Q) → P (5 points)

'''

1. | P ∧ Q Assumption

2. | P 1 ∧E

3. (P ∧ Q) → P 1-2 CP

'''

 3a) ¬(P ∧ ¬P) (5 points)

'''

1. | P ∧ ¬P Assumption

2. | P 1 ∧E

3. | ¬P 1 ∧E

4. | P ∧ ¬P 2,3 ∧I

5. ¬(P ∧ ¬P) 1-4 IP

'''

 3b) ⊢ P ∨ ¬P (5 points)

'''

1. | ¬(P ∨ ¬P) Assumption

2. | | P Assumption

3. | | P ∨ ¬P 2 ∨I

4. | | ⊥ 1,3

5. | ¬P 2-4 IP

6. | P ∨ ¬P 5 ∨I

7. | ⊥ 1,6

8. P ∨ ¬P 1-7 IP

'''

 3c) P → Q, ¬Q ⊢ ¬P (5 points)

'''

1. P → Q Premise

2. ¬Q Premise

3. | P Assumption

4. | Q 1,3 MP

5. | Q ∧ ¬Q 2,4 ∧I

6. ¬P 3-5 IP

'''

 3d) ¬¬P ⊢ P (5 points)

'''

1. ¬¬P Premise

2. | ¬P Assumption

3. | ⊥ 1,2

4. P 2-3 IP

'''

 Part C: Complex Proofs (40 points)

 4a) P → (Q → R) ⊢ (P ∧ Q) → R (20 points)

'''

1. P → (Q → R) Premise

2. | P ∧ Q Assumption

3. | P 2 ∧E

4. | Q 2 ∧E

5. | Q → R 1,3 MP

6. | R 4,5 MP

7. (P ∧ Q) → R 2-6 CP

'''

 4b) P → Q, P → R ⊢ P → (Q ∧ R) (20 points)

'''

1. P → Q Premise

2. P → R Premise

3. | P Assumption

4. | Q 1,3 MP

5. | R 2,3 MP

6. | Q ∧ R 4,5 ∧I

7. P → (Q ∧ R) 3-6 CP

'''

 5a) (P → Q) ∧ (P → R) ⊢ P → (Q ∧ R) (20 points)

'''

1. (P → Q) ∧ (P → R) Premise

2. P → Q 1 ∧E

3. P → R 1 ∧E

4. | P Assumption

5. | Q 2,4 MP

6. | R 3,4 MP

7. | Q ∧ R 5,6 ∧I

8. P → (Q ∧ R) 4-7 CP

'''

 5b) P ∨ Q, ¬P ⊢ Q (20 points)

'''

1. P ∨ Q Premise

2. ¬P Premise

3. | P Assumption

4. | P ∧ ¬P 2,3 ∧I

5. | Q 4 ⊥E

6. | Q Assumption

7. Q 1,3-5,6 ∨E

'''

 Extra Credit (10 points)

 6) (P → Q) ∧ (R → S), P ∨ R ⊢ Q ∨ S

'''

1. (P → Q) ∧ (R → S) Premise

2. P ∨ R Premise

3. P → Q 1 ∧E

4. R → S 1 ∧E

5. | P Assumption

6. | Q 3,5 MP

7. | Q ∨ S 6 ∨I

8. | R Assumption

9. | S 4,8 MP

10.| Q ∨ S 9 ∨I

11. Q ∨ S 2,5-7,8-10 ∨E

'''

 Common Mistakes to Watch For:

1. Missing justifications for steps

2. Incorrect application of ∨E

3. Improper nesting of subproofs

4. Unnecessary steps or assumptions

5. Using premises/assumptions outside their scope

6. Incorrect closure of subproofs

7. Missing necessary steps in complex proofs

8. Improper use of IP when simpler direct proof exists

 Lecture 3: The Resolution Method

 1. Introduction to Resolution

Resolution is a powerful method for proving the validity of arguments and checking for satisfiability. Unlike natural deduction, which mimics human reasoning, resolution is particularly well-suited for automated theorem proving.

The key features of resolution are:

- Uses a single inference rule

- Operates on clauses in Conjunctive Normal Form (CNF)

- Proves invalidity by deriving a contradiction

 2. Conjunctive Normal Form (CNF)

 Definition

A formula is in CNF if it is a conjunction of disjunctions of literals.

- Literal: A propositional variable or its negation

- Clause: A disjunction of literals

- CNF: A conjunction of clauses

Example: (P ∨ Q) ∧ (¬P ∨ R) ∧ (¬Q ∨ ¬R)

 Converting to CNF

Step 1: Eliminate implications

- Replace P → Q with ¬P ∨ Q

Step 2: Move negations inward (De Morgan's Laws)

- ¬(P ∧ Q) becomes ¬P ∨ ¬Q

- ¬(P ∨ Q) becomes ¬P ∧ ¬Q

- ¬¬P becomes P

Step 3: Distribute ∨ over ∧

- P ∨ (Q ∧ R) becomes (P ∨ Q) ∧ (P ∨ R)

Example:

Original: P → (Q ∧ R)

1. Eliminate →: ¬P ∨ (Q ∧ R)

2. Distribute ∨: (¬P ∨ Q) ∧ (¬P ∨ R)

 3. The Resolution Rule

 Basic Rule

From clauses (P ∨ Q) and (¬P ∨ R), we can derive (Q ∨ R)

General form:

'''

(A ∨ B) and (¬A ∨ C)

--------------------------------

 (B ∨ C)

'''

 Example Applications

1. From (P ∨ Q) and (¬P ∨ R), derive (Q ∨ R)

2. From (P) and (¬P ∨ Q), derive (Q)

3. From (P ∨ Q) and (¬Q), derive (P)

 4. Resolution Proof Procedure

1. Convert premises and negation of conclusion to CNF

2. Write each clause on a separate line

3. Apply resolution rule to pairs of clauses

4. Continue until either:

 - Derive empty clause (□) - proves validity

 - No new clauses can be derived - proves invalidity

 Example Proof

Show: P → Q, Q → R ⊢ P → R

Step 1: Convert to CNF

- P → Q becomes ¬P ∨ Q

- Q → R becomes ¬Q ∨ R

- Negation of P → R is P ∧ ¬R

Step 2: Clauses:

1. ¬P ∨ Q

2. ¬Q ∨ R

3. P

4. ¬R

Step 3: Resolution:

5. Q (from 1,3)

6. R (from 2,5)

7. □ (from 4,6)

 5. Resolution Strategies

 Unit Resolution

Prioritize resolution with unit clauses (single literals)

Example:

1. P ∨ Q

2. ¬P

3. Q (unit resolution)

 Set-of-Support Strategy

Start with conclusion-related clauses and only resolve if at least one parent has support

Example:

'''

Premises: (P ∨ Q), (¬P ∨ R)

Conclusion negation: ¬R

Set-of-support: {¬R}

'''

 Pure Literal Rule

If a literal appears only positively or only negatively, it can't contribute to deriving □

 6. Completeness of Resolution

 Theorem

Resolution is complete: if a set of clauses is unsatisfiable, resolution will derive □

 Important Points

1. May need to try all possible resolutions

2. Order of resolutions doesn't affect completeness

3. Strategy choice affects efficiency, not correctness

 7. Resolution in Practice

 Example 1: Simple Proof

Show: P ∨ Q, ¬P ⊢ Q

Clauses:

1. P ∨ Q

2. ¬P

3. Q (from 1,2)

 Example 2: Complex Proof

Show: (P → Q) ∧ (Q → R) ⊢ P → R

Clauses:

1. ¬P ∨ Q

2. ¬Q ∨ R

3. P (assume antecedent)

4. ¬R (negate consequent)

5. Q (from 1,3)

6. R (from 2,5)

7. □ (from 4,6)

 8. Advantages and Limitations

 Advantages

1. Mechanical procedure

2. Single inference rule

3. Well-suited for automation

4. Complete method

 Limitations

1. Exponential worst-case complexity

2. Proofs may be hard to read

3. CNF conversion can be complex

4. May generate many irrelevant clauses

 Homework Assignment 3: Resolution Method

 Part A: CNF Conversion (30 points)

1. (15 points) Convert each of the following formulas into CNF. Show all steps.

 a) P → (Q → R)

 b) ¬(P ∧ Q) → R

 c) (P → Q) ↔ (¬Q → ¬P)

 d) ¬(P ∨ Q) → (R ∧ S)

 e) ¬(P → (Q ∨ R))

2. (15 points) For each of the following sets of clauses, identify:

 - Unit clauses

 - Pure literals

 - Complementary literals

 a) {P ∨ Q, ¬P, R ∨ ¬Q, ¬R}

 b) {P ∨ Q, P ∨ ¬Q, ¬P ∨ R, S}

 c) {P, Q ∨ R, ¬Q ∨ ¬R, P ∨ S}

 Part B: Basic Resolution (35 points)

3. (20 points) Apply the resolution rule to derive all possible resolvents for each set of clauses:

 a) {P ∨ Q, ¬P ∨ R, ¬Q ∨ ¬R}

 b) {P ∨ Q, ¬P, Q ∨ R}

 c) {P ∨ Q, ¬P ∨ ¬Q, P}

 d) {P ∨ Q ∨ R, ¬P ∨ Q, ¬Q}

4. (15 points) Use resolution to prove the validity of each argument:

 a) P → Q, Q → R ⊢ P → R

 b) P ∨ Q, ¬P ⊢ Q

 c) P → Q, P ⊢ Q

 Part C: Complex Resolution Proofs (35 points)

5. (20 points) Use resolution to prove or disprove the validity of:

 a) (P → Q) ∧ (Q → R) ∧ (R → S) ⊢ P → S

 b) (P → Q) ∧ (R → S) ⊢ (P ∨ R) → (Q ∨ S)

6. (15 points) Use resolution to determine whether the following sets of clauses are satisfiable. If satisfiable, give a satisfying assignment; if unsatisfiable, show the resolution proof that derives the empty clause:

 a) {P ∨ Q, ¬P ∨ Q, P ∨ ¬Q, ¬P ∨ ¬Q}

 b) {P ∨ Q, ¬P ∨ R, ¬Q ∨ ¬R, P}

 c) {P ∨ Q, P ∨ ¬Q, ¬P ∨ Q, ¬P ∨ ¬Q}

 Extra Credit (10 points)

7. Use resolution to prove or disprove:

 ((P → Q) ∧ (Q → R) ∧ P) ↔ ((P ∧ Q) ∧ R)

 Guidelines for Submission:

- Show all steps in CNF conversions

- Number each step in resolution proofs

- Clearly indicate which clauses are being resolved at each step

- When a proof is complete, indicate whether the argument is valid or invalid

- Use proper notation for clauses and resolvents

 Grading Criteria:

- Correct CNF conversions (30%)

- Proper application of resolution rule (30%)

- Complete and clear proofs (20%)

- Proper justification of steps (20%)

 Notation to Use:

- ∨ for disjunction

- ∧ for conjunction

- ¬ for negation

- □ for empty clause

- Use parentheses to group clauses clearly

Due Date: Next class session

 Answer Key: Resolution Method Homework

 Part A: CNF Conversion (30 points)

 1. CNF Conversions (15 points)

a) P → (Q → R)

'''

1. P → (¬Q ∨ R) [Convert inner →]

2. ¬P ∨ (¬Q ∨ R) [Convert outer →]

3. (¬P ∨ ¬Q) ∨ R [Association]

Final CNF: (¬P ∨ ¬Q ∨ R)

'''

b) ¬(P ∧ Q) → R

'''

1. ¬(¬(P ∧ Q)) ∨ R [Convert →]

2. (P ∧ Q) ∨ R [Double negation]

3. (P ∨ R) ∧ (Q ∨ R) [Distribution]

Final CNF: (P ∨ R) ∧ (Q ∨ R)

'''

c) (P → Q) ↔ (¬Q → ¬P)

'''

1. (¬P ∨ Q) ↔ (Q ∨ ¬P) [Convert →]

2. ((¬P ∨ Q) → (Q ∨ ¬P)) ∧ ((Q ∨ ¬P) → (¬P ∨ Q)) [Convert ↔]

3. (¬(¬P ∨ Q) ∨ (Q ∨ ¬P)) ∧ (¬(Q ∨ ¬P) ∨ (¬P ∨ Q)) [Convert →]

4. ((P ∧ ¬Q) ∨ Q ∨ ¬P) ∧ ((¬Q ∧ P) ∨ ¬P ∨ Q) [De Morgan's]

5. (P ∨ Q ∨ ¬P) ∧ (¬Q ∨ ¬P ∨ Q) ∧ (P ∨ ¬P ∨ Q) [Distribution]

Final CNF: (P ∨ Q ∨ ¬P) ∧ (¬Q ∨ ¬P ∨ Q) ∧ (P ∨ ¬P ∨ Q)

'''

d) ¬(P ∨ Q) → (R ∧ S)

'''

1. ¬(¬(P ∨ Q)) ∨ (R ∧ S) [Convert →]

2. (P ∨ Q) ∨ (R ∧ S) [Double negation]

3. ((P ∨ Q) ∨ R) ∧ ((P ∨ Q) ∨ S) [Distribution]

Final CNF: (P ∨ Q ∨ R) ∧ (P ∨ Q ∨ S)

'''

e) ¬(P → (Q ∨ R))

'''

1. ¬(¬P ∨ (Q ∨ R)) [Convert →]

2. P ∧ ¬(Q ∨ R) [De Morgan's]

3. P ∧ (¬Q ∧ ¬R) [De Morgan's]

Final CNF: P ∧ ¬Q ∧ ¬R

'''

 2. Clause Analysis (15 points)

a) {P ∨ Q, ¬P, R ∨ ¬Q, ¬R}

- Unit clauses: {¬P, ¬R}

- Pure literals: none

- Complementary literals: P/¬P, R/¬R

b) {P ∨ Q, P ∨ ¬Q, ¬P ∨ R, S}

- Unit clauses: {S}

- Pure literals: {S, R}

- Complementary literals: Q/¬Q, P/¬P

c) {P, Q ∨ R, ¬Q ∨ ¬R, P ∨ S}

- Unit clauses: {P}

- Pure literals: {P, S}

- Complementary literals: Q/¬Q, R/¬R

 Part B: Basic Resolution (35 points)

 3. Deriving Resolvents (20 points)

a) {P ∨ Q, ¬P ∨ R, ¬Q ∨ ¬R}

'''

1. Q ∨ R [from P ∨ Q and ¬P ∨ R]

2. ¬Q ∨ ¬R [given]

3. R ∨ ¬R [from 1,2]

'''

b) {P ∨ Q, ¬P, Q ∨ R}

'''

1. Q [from P ∨ Q and ¬P]

2. Q ∨ R [given]

'''

c) {P ∨ Q, ¬P ∨ ¬Q, P}

'''

1. Q [from P ∨ Q and P]

2. ¬Q [from ¬P ∨ ¬Q and P]

3. □ [from 1,2]

'''

d) {P ∨ Q ∨ R, ¬P ∨ Q, ¬Q}

'''

1. Q ∨ R [from P ∨ Q ∨ R and ¬P ∨ Q]

2. R [from Q ∨ R and ¬Q]

'''

 4. Basic Validity Proofs (15 points)

a) P → Q, Q → R ⊢ P → R

'''

1. ¬P ∨ Q [Premise 1]

2. ¬Q ∨ R [Premise 2]

3. P [Assume antecedent]

4. ¬R [Negate consequent]

5. Q [from 1,3]

6. R [from 2,5]

7. □ [from 4,6]

Therefore valid

'''

b) P ∨ Q, ¬P ⊢ Q

'''

1. P ∨ Q [Premise 1]

2. ¬P [Premise 2]

3. Q [from 1,2]

Therefore valid

'''

c) P → Q, P ⊢ Q

'''

1. ¬P ∨ Q [Premise 1]

2. P [Premise 2]

3. Q [from 1,2]

Therefore valid

'''

 Part C: Complex Resolution Proofs (35 points)

 5. Complex Validity Proofs (20 points)

a) (P → Q) ∧ (Q → R) ∧ (R → S) ⊢ P → S

'''

1. ¬P ∨ Q [Premise 1]

2. ¬Q ∨ R [Premise 2]

3. ¬R ∨ S [Premise 3]

4. P [Assume antecedent]

5. ¬S [Negate consequent]

6. Q [from 1,4]

7. R [from 2,6]

8. S [from 3,7]

9. □ [from 5,8]

Therefore valid

'''

b) (P → Q) ∧ (R → S) ⊢ (P ∨ R) → (Q ∨ S)

'''

1. ¬P ∨ Q [Premise 1]

2. ¬R ∨ S [Premise 2]

3. P ∨ R [Assume antecedent]

4. ¬Q [Negate consequent 

--- part 1 ---

]

5. ¬S [Negate consequent 

--- part 2 ---

]

6. P [from 1,4]

7. R [from 3,6]

8. S [from 2,7]

9. □ [from 5,8]

Therefore valid

'''

 6. Satisfiability Analysis (15 points)

a) {P ∨ Q, ¬P ∨ Q, P ∨ ¬Q, ¬P ∨ ¬Q}

'''

1. Q [from P ∨ Q and ¬P ∨ Q]

2. ¬Q [from P ∨ ¬Q and ¬P ∨ ¬Q]

3. □ [from 1,2]

Therefore unsatisfiable

'''

b) {P ∨ Q, ¬P ∨ R, ¬Q ∨ ¬R, P}

'''

1. Q [from P ∨ Q and P]

2. R [from ¬P ∨ R and P]

3. ¬R [from ¬Q ∨ ¬R and Q]

4. □ [from 2,3]

Therefore unsatisfiable

'''

c) {P ∨ Q, P ∨ ¬Q, ¬P ∨ Q, ¬P ∨ ¬Q}

'''

1. Q [from P ∨ Q and ¬P ∨ Q]

2. ¬Q [from P ∨ ¬Q and ¬P ∨ ¬Q]

3. □ [from 1,2]

Therefore unsatisfiable

'''

 Extra Credit (10 points)

((P → Q) ∧ (Q → R) ∧ P) ↔ ((P ∧ Q) ∧ R)

Forward direction:

'''

1. ¬P ∨ Q [From P → Q]

2. ¬Q ∨ R [From Q → R]

3. P [Given]

4. Q [From 1,3]

5. R [From 2,4]

Therefore proves P ∧ Q ∧ R

'''

Reverse direction:

'''

1. P ∧ Q ∧ R [Given]

2. P [From 1]

3. Q [From 1]

4. R [From 1]

5. P → Q [Satisfied by 2,3]

6. Q → R [Satisfied by 3,4]

Therefore proves (P → Q) ∧ (Q → R) ∧ P

'''

The equivalence is valid as both directions are proven.

Course 2 First-order Predicate Logic

 * Syntax and semantics

 * Quantifiers and variables

 * First-order theories

 Lecture 1: Syntax and Semantics of First-Order Logic

 1. Introduction to First-Order Logic

First-order logic (FOL) extends propositional logic by introducing:

- Individual objects (constants)

- Properties of objects (predicates)

- Relations between objects

- Variables

- Quantifiers

Example: "All humans are mortal" cannot be expressed in propositional logic but can be expressed in FOL.

 2. Basic Vocabulary

 Constants (a, b, c, ...)

- Names for specific objects

- Examples: 

 - socrates

 - paris

 - 2

 Variables (x, y, z, ...)

- Stand for arbitrary objects

- Can be bound by quantifiers

- Examples: 

 - x is a number

 - For all x

 Predicates (P, Q, R, ...)

- Express properties or relations

- Have fixed arity (number of arguments)

- Examples:

 - Human(x) - 1-place predicate

 - LessThan(x,y) - 2-place predicate

 - Between(x,y,z) - 3-place predicate

 Functions (f, g, h, ...)

- Map objects to objects

- Have fixed arity

- Examples:

 - father(x) - 1-place function

 - sum(x,y) - 2-place function

 - middlePoint(x,y,z) - 3-place function

 3. Formation Rules (Syntax)

 Terms

1. Constants are terms

2. Variables are terms

3. If f is an n-ary function and t₁,...,tₙ are terms, then f(t₁,...,tₙ) is a term

4. Nothing else is a term

Examples of terms:

- x

- c

- f(x)

- g(x,y)

- f(g(x,c))

 Atomic Formulas

If P is an n-ary predicate and t₁,...,tₙ are terms, then P(t₁,...,tₙ) is an atomic formula

Examples:

- Human(socrates)

- LessThan(x,y)

- Equals(f(x), g(y,c))

 Well-Formed Formulas (WFFs)

1. Atomic formulas are WFFs

2. If φ and ψ are WFFs, then:

 - ¬φ is a WFF

 - (φ ∧ ψ) is a WFF

 - (φ ∨ ψ) is a WFF

 - (φ → ψ) is a WFF

 - (φ ↔ ψ) is a WFF

3. If φ is a WFF and x is a variable, then:

 - ∀x(φ) is a WFF (universal quantification)

 - ∃x(φ) is a WFF (existential quantification)

4. Nothing else is a WFF

 4. Semantics

 Interpretations (Models)

An interpretation I consists of:

1. A non-empty domain D (universe of discourse)

2. For each constant c, an element cᴵ ∈ D

3. For each n-ary function f, a function fᴵ: Dⁿ → D

4. For each n-ary predicate P, a relation Pᴵ ⊆ Dⁿ

Example Interpretation:

- D = {1,2,3,4}

- cᴵ = 1

- fᴵ(x) = x+1

- Pᴵ = {(1,2), (2,3), (3,4)} (representing "less than")

 Variable Assignments

- A variable assignment s maps variables to elements of the domain

- s[x→d] is the assignment identical to s except x maps to d

 Semantic Rules

For terms t:

1. ⟦c⟧ᴵ,s = cᴵ for constants

2. ⟦x⟧ᴵ,s = s(x) for variables

3. ⟦f(t₁,...,tₙ)⟧ᴵ,s = fᴵ(⟦t₁⟧ᴵ,s,...,⟦tₙ⟧ᴵ,s)

For formulas φ:

1. I,s ⊨ P(t₁,...,tₙ) iff (⟦t₁⟧ᴵ,s,...,⟦tₙ⟧ᴵ,s) ∈ Pᴵ

2. I,s ⊨ ¬φ iff I,s ⊭ φ

3. I,s ⊨ φ ∧ ψ iff I,s ⊨ φ and I,s ⊨ ψ

4. I,s ⊨ ∀x(φ) iff I,s[x→d] ⊨ φ for all d ∈ D

5. I,s ⊨ ∃x(φ) iff I,s[x→d] ⊨ φ for some d ∈ D

 5. Free and Bound Variables

 Definitions

- An occurrence of a variable x is bound if it's within the scope of a quantifier ∀x or ∃x

- An occurrence of a variable is free if it's not bound

- A sentence (closed formula) is a WFF with no free variables

Examples:

- ∀x(P(x)) - x is bound

- P(x) - x is free

- ∀x(P(x) ∧ Q(y)) - x is bound, y is free

- ∀x∃y(P(x,y)) - both x and y are bound

 6. Translation Examples

English to FOL:

1. "All humans are mortal"

 ∀x(Human(x) → Mortal(x))

2. "Some number is even"

 ∃x(Even(x))

3. "Between any two numbers there is another number"

 ∀x∀y(x < y → ∃z(x < z ∧ z < y))

4. "Every student likes some professor"

 ∀x(Student(x) → ∃y(Professor(y) ∧ Likes(x,y)))

 Homework Assignment 1: First-Order Logic Syntax and Semantics

 Part A: Basic Syntax (30 points)

1. (15 points) For each of the following, state whether it is a well-formed formula (WFF) of first-order logic. If it is not, explain why. If it is, identify all terms that appear in it.

 a) P(x,y) ∧ Q(f(x))

 b) ∀x(P(x) → ∃y)

 c) ∃x∀x(P(x))

 d) P(f(g(x)), h(y,z)) → Q(x)

 e) ∀x(P(x) ∧ ∃y(R(x,y)) ∨ Q(z))

2. (15 points) For each well-formed formula below, identify all free and bound variables:

 a) ∀x(P(x) → Q(x,y))

 b) ∃x(P(x) ∧ Q(y)) → R(x)

 c) ∀x∃y(P(x,y) ∧ Q(y,z))

 d) P(x) ∧ ∀x(Q(x))

 e) ∀x∃y(P(x,y) → ∀zR(x,y,z))

 Part B: Semantics (35 points)

3. (20 points) Consider the following interpretation I:

 - Domain D = {1, 2, 3}

 - cᴵ = 1

 - fᴵ(x) = x + 1 if x < 3, and 3 if x = 3

 - Pᴵ = {(1,2), (2,3)}

 - Qᴵ = {1, 3}

 Determine whether each formula is true or false under this interpretation:

 a) ∃x(P(c,x))

 b) ∀x(Q(x) ∨ ∃y(P(x,y)))

 c) ∃x(Q(x) ∧ Q(f(x)))

 d) ∀x∀y(P(x,y) → Q(y))

4. (15 points) For each of the following formulas, give an interpretation that makes it true and an interpretation that makes it false:

 a) ∀x∃y(P(x,y))

 b) ∃x∀y(P(x,y))

 c) ∀x(P(x) → Q(x))

 Part C: Translation (35 points)

5. (20 points) Translate the following English sentences into first-order logic. Clearly state the intended meaning of all predicates and constants you use:

 a) Every student studies some subject

 b) Some professors teach all subjects

 c) Between any two distinct numbers there is another number

 d) No one is both a student and a professor

 e) Everyone who likes mathematics also likes logic

6. (15 points) Translate the following first-order formulas into natural English. Make your translations as natural as possible while preserving the exact meaning:

 a) ∀x(Dog(x) → ∃y(Person(y) ∧ Owns(y,x)))

 b) ∀x(Student(x) → (∃y(Course(y) ∧ Takes(x,y)) → ∃z(Professor(z) ∧ Advises(z,x))))

 c) ∀x∀y((Parent(x,y) ∧ Happy(x)) → Happy(y))

 Extra Credit (10 points)

7. Consider the sentence "Everyone loves someone who loves themselves."

 a) Translate this into first-order logic

 b) Give an interpretation that makes it true

 c) Give an interpretation that makes it false

 Submission Guidelines:

- Write all formulas clearly and use proper notation

- Explain your reasoning for semantic evaluations

- For translations, state all predicates and their intended meanings

- Due: Next class session

 Grading Criteria:

- Correct identification of WFFs and variables (30%)

- Proper semantic analysis (35%)

- Accurate translations (35%)

 Answer Key: First-Order Logic Syntax and Semantics

 Part A: Basic Syntax (30 points)

 1. Well-Formed Formula Analysis (15 points)

a) P(x,y) ∧ Q(f(x))

- ✓ IS a WFF (3pts)

- Terms: x, y, f(x)

- Explanation: Combines two atomic formulas with conjunction; all predicates have correct arity

b) ∀x(P(x) → ∃y)

- ✗ NOT a WFF (3pts)

- Explanation: ∃y is not a complete formula; quantifiers must bind a variable in a formula

c) ∃x∀x(P(x))

- ✓ IS a WFF (3pts)

- Terms: x

- Note: While syntactically valid, this is poor style as the inner quantifier shadows the outer one

d) P(f(g(x)), h(y,z)) → Q(x)

- ✓ IS a WFF (3pts)

- Terms: x, y, z, g(x), h(y,z), f(g(x))

e) ∀x(P(x) ∧ ∃y(R(x,y)) ∨ Q(z))

- ✓ IS a WFF (3pts)

- Terms: x, y, z

 2. Free and Bound Variables (15 points)

a) ∀x(P(x) → Q(x,y))

- Bound: x

- Free: y

b) ∃x(P(x) ∧ Q(y)) → R(x)

- Bound: x (in the antecedent only)

- Free: y, x (in the consequent)

- Note: x in R(x) is free because it's outside the scope of ∃x

c) ∀x∃y(P(x,y) ∧ Q(y,z))

- Bound: x, y

- Free: z

d) P(x) ∧ ∀x(Q(x))

- Bound: x (in Q(x) only)

- Free: x (in P(x))

- Note: The x in P(x) is different from the x in ∀x(Q(x))

e) ∀x∃y(P(x,y) → ∀zR(x,y,z))

- Bound: x, y, z

- Free: none

 Part B: Semantics (35 points)

 3. Interpretation Analysis (20 points)

Given interpretation I:

- D = {1, 2, 3}

- cᴵ = 1

- fᴵ(x) = x + 1 if x < 3, and 3 if x = 3

- Pᴵ = {(1,2), (2,3)}

- Qᴵ = {1, 3}

a) ∃x(P(c,x))

- TRUE (5pts)

- Because P(1,2) is true since (1,2) ∈ Pᴵ

b) ∀x(Q(x) ∨ ∃y(P(x,y)))

- TRUE (5pts)

- For x=1: Q(1) is true

- For x=2: P(2,3) is true

- For x=3: Q(3) is true

c) ∃x(Q(x) ∧ Q(f(x)))

- TRUE (5pts)

- When x=1: Q(1) is true and Q(f(1))=Q(2) is false

- When x=2: Q(2) is false

- When x=3: Q(3) is true and Q(f(3))=Q(3) is true

d) ∀x∀y(P(x,y) → Q(y))

- FALSE (5pts)

- Counterexample: P(1,2) is true but Q(2) is false

 4. Finding Interpretations (15 points)

a) ∀x∃y(P(x,y))

- True interpretation: D = {1,2}, Pᴵ = {(1,2), (2,1)}

- False interpretation: D = {1,2}, Pᴵ = {(1,1)}

b) ∃x∀y(P(x,y))

- True interpretation: D = {1,2}, Pᴵ = {(1,1), (1,2)}

- False interpretation: D = {1,2}, Pᴵ = {(1,1), (2,2)}

c) ∀x(P(x) → Q(x))

- True interpretation: D = {1,2}, Pᴵ = {1}, Qᴵ = {1}

- False interpretation: D = {1}, Pᴵ = {1}, Qᴵ = {}

 Part C: Translation (35 points)

 5. English to FOL (20 points)

a) Every student studies some subject

'''

∀x(Student(x) → ∃y(Subject(y) ∧ Studies(x,y)))

'''

b) Some professors teach all subjects

'''

∃x(Professor(x) ∧ ∀y(Subject(y) → Teaches(x,y)))

'''

c) Between any two distinct numbers there is another number

'''

∀x∀y(x ≠ y → ∃z(x < z ∧ z < y))

'''

d) No one is both a student and a professor

'''

¬∃x(Student(x) ∧ Professor(x))

or

∀x¬(Student(x) ∧ Professor(x))

'''

e) Everyone who likes mathematics also likes logic

'''

∀x(Likes(x,mathematics) → Likes(x,logic))

'''

 6. FOL to English (15 points)

a) ∀x(Dog(x) → ∃y(Person(y) ∧ Owns(y,x)))

"Every dog is owned by some person" or

"Every dog has an owner who is a person"

b) ∀x(Student(x) → (∃y(Course(y) ∧ Takes(x,y)) → ∃z(Professor(z) ∧ Advises(z,x))))

"Every student who takes at least one course has a professor as an advisor"

c) ∀x∀y((Parent(x,y) ∧ Happy(x)) → Happy(y))

"Happy parents have happy children" or

"If a parent is happy, then their child is happy"

 Extra Credit (10 points)

7. "Everyone loves someone who loves themselves"

a) Translation:

'''

∀x∃y(Loves(y,y) ∧ Loves(x,y))

'''

b) True interpretation:

- D = {1,2}

- Loves = {(1,1), (2,1), (1,2)}

c) False interpretation:

- D = {1,2}

- Loves = {(1,2), (2,1)}

 Lecture 2: Quantifiers and Variables

 1. Types of Quantifiers

 Universal Quantifier (∀)

- Meaning: "for all," "for every," "for each"

- ∀x(P(x)) is true iff P(x) is true for every x in the domain

- Example: "All humans are mortal" = ∀x(Human(x) → Mortal(x))

 Existential Quantifier (∃)

- Meaning: "there exists," "for some," "there is at least one"

- ∃x(P(x)) is true iff P(x) is true for at least one x in the domain

- Example: "Some bird can fly" = ∃x(Bird(x) ∧ Flies(x))

 2. Scope and Binding Rules

 Scope of Quantifiers

- Scope: The part of the formula to which a quantifier applies

- Determined by parentheses following the quantifier

- Example: In ∀x(P(x) → Q(x)), the scope is (P(x) → Q(x))

 Binding Rules

1. A variable x is bound if it occurs within the scope of ∀x or ∃x

2. A variable occurrence is free if it's not bound

3. The same variable can be free in one place and bound in another

4. A bound variable can be renamed (α-conversion) without changing meaning

Example Analysis:

'''

∀x(P(x) ∧ Q(x,y)) → R(x,z)

- x is bound in P(x) ∧ Q(x,y)

- x is free in R(x,z)

- y and z are free throughout

'''

 3. Multiple Quantifiers

 Order Matters

- ∀x∃y(P(x,y)) ≠ ∃y∀x(P(x,y))

- Example:

 - "Everyone has a mother" = ∀x∃y(Mother(y,x))

 - "Someone is everyone's mother" = ∃y∀x(Mother(y,x))

 Nested Quantifiers

- Can have multiple layers of quantification

- Read from left to right

- Example: ∀x∃y∀z(P(x,y,z))

 "For every x, there exists a y such that for all z, P(x,y,z) holds"

 4. Quantifier Negation

 De Morgan's Laws for Quantifiers

1. ¬∀x(P(x)) ≡ ∃x(¬P(x))

2. ¬∃x(P(x)) ≡ ∀x(¬P(x))

Examples:

- "Not everyone is happy" = ¬∀x(Happy(x)) ≡ ∃x(¬Happy(x))

- "No one is perfect" = ¬∃x(Perfect(x)) ≡ ∀x(¬Perfect(x))

 Negating Multiple Quantifiers

- Negate each quantifier and the matrix

- Change ∀ to ∃ and vice versa

Example:

'''

¬∀x∃y(P(x,y))

≡ ∃x∀y(¬P(x,y))

'''

 5. Common Quantifier Patterns

 Uniqueness Quantifier (∃!)

- "There exists exactly one"

- ∃!x(P(x)) ≡ ∃x(P(x) ∧ ∀y(P(y) → y = x))

Example: "There is exactly one even prime number"

 At Least n

- "There are at least n things satisfying P"

- Requires n distinct variables and conjunction

Example (n=2):

'''

∃x∃y(x ≠ y ∧ P(x) ∧ P(y))

'''

 At Most n

- "There are at most n things satisfying P"

- Requires universal quantifier and implication

Example (n=2):

'''

∀x∀y∀z((P(x) ∧ P(y) ∧ P(z)) → (x = y ∨ y = z ∨ x = z))

'''

 6. Quantifiers and Domain Restrictions

 Restricted Quantifiers

- Often more natural to restrict domain

- ∀x(P(x) → Q(x)) for "all P's are Q's"

- ∃x(P(x) ∧ Q(x)) for "some P is Q"

Examples:

1. "All students study"

 - Unrestricted: ∀x(Student(x) → Studies(x))

 - Restricted: ∀student x(Studies(x))

2. "Some bird flies"

 - Unrestricted: ∃x(Bird(x) ∧ Flies(x))

 - Restricted: ∃bird x(Flies(x))

 7. Common Translation Patterns

 Universal Statements

- "All A's are B's" = ∀x(A(x) → B(x))

- "No A's are B's" = ∀x(A(x) → ¬B(x))

- "Only B's are A's" = ∀x(A(x) → B(x))

 Existential Statements

- "Some A's are B's" = ∃x(A(x) ∧ B(x))

- "At least one A is B" = ∃x(A(x) ∧ B(x))

- "Not all A's are B's" = ∃x(A(x) ∧ ¬B(x))

 Mixed Statements

- "Every A has a B" = ∀x(A(x) → ∃y(B(y) ∧ R(x,y)))

- "Some A is related to every B" = ∃x(A(x) ∧ ∀y(B(y) → R(x,y)))

 Homework Assignment 2: Quantifiers and Variables

 Part A: Quantifier Analysis (30 points)

1. (15 points) For each formula, negate it and simplify using quantifier negation laws:

 a) ∀x∃y(P(x,y))

 b) ∃x∀y(P(x,y))

 c) ∀x(P(x) → Q(x))

 d) ∃x(P(x) ∧ ∀y(Q(y) → R(x,y)))

 e) ∀x∃y∀z(P(x,y) → Q(y,z))

2. (15 points) Determine whether the following pairs of formulas are logically equivalent. If they aren't, explain why by giving an interpretation that makes one true and the other false:

 a) ∀x∀y(P(x,y)) and ∀y∀x(P(x,y))

 b) ∃x∀y(P(x,y)) and ∀y∃x(P(x,y))

 c) ¬∀x(P(x)) and ∀x(¬P(x))

 d) ∃x∃y(P(x,y)) and ∃y∃x(P(x,y))

 e) ∀x(P(x) ∨ Q(x)) and ∀x(P(x)) ∨ ∀x(Q(x))

 Part B: Translation and Formalization (40 points)

3. (20 points) Translate the following English statements into first-order logic. State the intended meaning of all predicates and constants you use:

 a) "Everyone has exactly one best friend"

 b) "There are at least three prime numbers"

 c) "Between any two real numbers there is a rational number"

 d) "No two distinct triangles are exactly similar"

 e) "Every student either likes mathematics or takes a logic course"

4. (20 points) Write first-order formulas expressing the following mathematical statements:

 a) Every even number greater than 2 is the sum of two primes (Goldbach's Conjecture)

 b) There are infinitely many prime numbers

 c) Every non-empty set of natural numbers has a least element

 d) Between any two distinct real numbers there are infinitely many real numbers

 Part C: Advanced Quantifier Manipulation (30 points)

5. (15 points) For each of the following formulas, identify all possible ways to distribute the quantifiers while preserving logical equivalence:

 a) ∀x(P(x) ∧ Q(x))

 b) ∃x(P(x) ∨ Q(x))

 c) ∀x∃y(P(x) ∨ Q(y))

6. (15 points) Express each of the following using only the specified quantifiers and logical operators:

 a) Express "There are exactly three F's" using only ∃, ∧, ∨, ¬

 b) Express "There are at most two F's" using only ∀, →, ∧, ¬

 c) Express "For all but finitely many x, P(x) holds" using standard first-order logic

 Extra Credit (10 points)

7. Consider the sentence: "Every correct proof uses at least two distinct premises."

 a) Formalize this in first-order logic

 b) Write its negation in the most natural form

 c) Explain why your formalization captures the intended meaning

 Submission Guidelines:

- Show all steps in quantifier manipulations

- Explain your reasoning for non-equivalence proofs

- Clearly state all predicates used in translations

- Due: Next class session

 Grading Criteria:

- Correct quantifier manipulation (30%)

- Accurate translations (40%)

- Clear explanations and justifications (30%)

 Answer Key: Quantifiers and Variables

 Part A: Quantifier Analysis (30 points)

 1. Quantifier Negation (15 points)

a) ∀x∃y(P(x,y))

'''

¬∀x∃y(P(x,y))

≡ ∃x¬∃y(P(x,y))

≡ ∃x∀y¬P(x,y)

'''

b) ∃x∀y(P(x,y))

'''

¬∃x∀y(P(x,y))

≡ ∀x¬∀y(P(x,y))

≡ ∀x∃y¬P(x,y)

'''

c) ∀x(P(x) → Q(x))

'''

¬∀x(P(x) → Q(x))

≡ ∃x¬(P(x) → Q(x))

≡ ∃x(P(x) ∧ ¬Q(x))

'''

d) ∃x(P(x) ∧ ∀y(Q(y) → R(x,y)))

'''

¬∃x(P(x) ∧ ∀y(Q(y) → R(x,y)))

≡ ∀x¬(P(x) ∧ ∀y(Q(y) → R(x,y)))

≡ ∀x(¬P(x) ∨ ∃y¬(Q(y) → R(x,y)))

≡ ∀x(¬P(x) ∨ ∃y(Q(y) ∧ ¬R(x,y)))

'''

e) ∀x∃y∀z(P(x,y) → Q(y,z))

'''

¬∀x∃y∀z(P(x,y) → Q(y,z))

≡ ∃x¬∃y∀z(P(x,y) → Q(y,z))

≡ ∃x∀y∃z¬(P(x,y) → Q(y,z))

≡ ∃x∀y∃z(P(x,y) ∧ ¬Q(y,z))

'''

 2. Logical Equivalence Analysis (15 points)

a) ∀x∀y(P(x,y)) and ∀y∀x(P(x,y))

- EQUIVALENT

- Order doesn't matter when both quantifiers are universal

b) ∃x∀y(P(x,y)) and ∀y∃x(P(x,y))

- NOT EQUIVALENT

- Counter-interpretation:

 Domain D = {1,2}

 P = {(1,1), (2,2)}

 First formula is false (no x works for all y)

 Second formula is true (for each y, can choose matching x)

c) ¬∀x(P(x)) and ∀x(¬P(x))

- NOT EQUIVALENT

- Counter-interpretation:

 Domain D = {1,2}

 P = {1}

 ¬∀x(P(x)) is true (not everything has P)

 ∀x(¬P(x)) is false (1 has P)

d) ∃x∃y(P(x,y)) and ∃y∃x(P(x,y))

- EQUIVALENT

- Order doesn't matter when both quantifiers are existential

e) ∀x(P(x) ∨ Q(x)) and ∀x(P(x)) ∨ ∀x(Q(x))

- NOT EQUIVALENT

- Counter-interpretation:

 Domain D = {1,2}

 P = {1}

 Q = {2}

 First formula is true (each element has either P or Q)

 Second formula is false (neither property holds for all elements)

 Part B: Translation and Formalization (40 points)

 3. English to Logic Translation (20 points)

a) "Everyone has exactly one best friend"

'''

∀x∃y(BestFriend(x,y) ∧ ∀z(BestFriend(x,z) → z = y))

'''

b) "There are at least three prime numbers"

'''

∃x∃y∃z(Prime(x) ∧ Prime(y) ∧ Prime(z) ∧ x ≠ y ∧ y ≠ z ∧ x ≠ z)

'''

c) "Between any two real numbers there is a rational number"

'''

∀x∀y(RealNumber(x) ∧ RealNumber(y) ∧ x < y → 

 ∃z(RationalNumber(z) ∧ x < z ∧ z < y))

'''

d) "No two distinct triangles are exactly similar"

'''

∀x∀y((Triangle(x) ∧ Triangle(y) ∧ Similar(x,y)) → x = y)

'''

e) "Every student either likes mathematics or takes a logic course"

'''

∀x(Student(x) → (Likes(x,mathematics) ∨ ∃y(LogicCourse(y) ∧ Takes(x,y))))

'''

 4. Mathematical Statement Formalization (20 points)

a) Goldbach's Conjecture

'''

∀n((Even(n) ∧ n > 2) → ∃x∃y(Prime(x) ∧ Prime(y) ∧ n = x + y))

'''

b) Infinitely many primes

'''

∀n∃p(Prime(p) ∧ p > n)

'''

c) Every non-empty set of natural numbers has a least element

'''

∀S(∃x(Set(S) ∧ NaturalNumber(x) ∧ Contains(S,x)) → 

 ∃y(Contains(S,y) ∧ ∀z(Contains(S,z) → y ≤ z)))

'''

d) Between any two distinct reals are infinitely many reals

'''

∀x∀y(x < y → ∀n∃z₁...∃zₙ(x < z₁ ∧ z₁ < z₂ ∧ ... ∧ zₙ < y ∧

 ∀i∀j((1 ≤ i < j ≤ n) → zᵢ ≠ zⱼ)))

'''

 Part C: Advanced Quantifier Manipulation (30 points)

 5. Quantifier Distribution (15 points)

a) ∀x(P(x) ∧ Q(x))

'''

≡ ∀x(P(x)) ∧ ∀x(Q(x))

'''

b) ∃x(P(x) ∨ Q(x))

'''

NOT equivalent to ∃x(P(x)) ∨ ∃x(Q(x))

Original is weaker - requires one x that satisfies either P or Q

'''

c) ∀x∃y(P(x) ∨ Q(y))

'''

≡ ∀x(P(x)) ∨ ∃y(Q(y))

Because y isn't free in P(x)

'''

 6. Restricted Quantifier Expressions (15 points)

a) Exactly three F's

'''

∃x∃y∃z(F(x) ∧ F(y) ∧ F(z) ∧ x ≠ y ∧ y ≠ z ∧ x ≠ z ∧

 ∀w(F(w) → (w = x ∨ w = y ∨ w = z)))

'''

b) At most two F's

'''

∀x∀y∀z((F(x) ∧ F(y) ∧ F(z)) → (x = y ∨ y = z ∨ x = z))

'''

c) For all but finitely many x, P(x)

'''

∃n∃x₁...∃xₙ∀y(¬P(y) → (y = x₁ ∨ ... ∨ y = xₙ))

'''

 Extra Credit (10 points)

7. Every correct proof uses at least two distinct premises

a) Formalization:

'''

∀p(CorrectProof(p) → ∃x∃y(Premise(x) ∧ Premise(y) ∧ Uses(p,x) ∧ Uses(p,y) ∧ x ≠ y))

'''

b) Negation:

'''

∃p(CorrectProof(p) ∧ ∀x∀y((Premise(x) ∧ Premise(y) ∧ Uses(p,x) ∧ Uses(p,y)) → x = y))

'''

c) Explanation:

- The formalization captures that for any correct proof p:

- There must exist two things x and y that are:

 1. Both premises

 2. Both used in the proof

 3. Different from each other

- The negation states there exists a correct proof where all premises it uses are the same premise

 Lecture 3: First-Order Theories

 1. Introduction to First-Order Theories

 Definition

A first-order theory consists of:

1. A formal language (vocabulary)

2. A collection of axioms (basic assumptions)

3. All logical consequences of these axioms

 Components of a Theory

- Signature (non-logical symbols):

 * Function symbols

 * Predicate symbols

 * Constants

- Logical symbols (common to all theories):

 * Variables

 * Connectives

 * Quantifiers

 * Equality (=)

 Examples of First-Order Theories

1. Peano Arithmetic (PA)

2. Group Theory

3. Set Theory (ZFC)

4. Linear Order Theory

5. Theory of Real Numbers

 2. Models and Structures

 Definition of Model

- A model M consists of:

 1. A non-empty domain |M|

 2. Interpretations for all non-logical symbols

 3. Satisfies all axioms of the theory

 Types of Models

1. Standard Models

 - Intended interpretation

 - Example: ℕ for Peano Arithmetic

2. Non-Standard Models

 - Satisfy axioms but differ from intended interpretation

 - Example: Non-standard models of arithmetic

 Satisfaction and Truth

- M ⊨ φ: Formula φ is true in model M

- T ⊨ φ: φ follows from theory T

- Notation: M ⊨ T means M is a model of theory T

 3. Common First-Order Theories

 Group Theory

Signature:

- One binary function: · (multiplication)

- One constant: e (identity)

- One unary function: ⁻¹ (inverse)

Axioms:

1. ∀x∀y∀z(x·(y·z) = (x·y)·z) [Associativity]

2. ∀x(x·e = x ∧ e·x = x) [Identity]

3. ∀x(x·x⁻¹ = e ∧ x⁻¹·x = e) [Inverse]

 Linear Order Theory

Signature:

- One binary relation: <

Axioms:

1. ∀x¬(x < x) [Irreflexivity]

2. ∀x∀y∀z((x < y ∧ y < z) → x < z) [Transitivity]

3. ∀x∀y(x < y ∨ x = y ∨ y < x) [Trichotomy]

 Peano Arithmetic

Signature:

- One constant: 0

- One unary function: S (successor)

- Binary functions: +, ×

Key Axioms:

1. ∀x(S(x) ≠ 0)

2. ∀x∀y(S(x) = S(y) → x = y)

3. Induction Schema:

 [φ(0) ∧ ∀x(φ(x) → φ(S(x)))] → ∀xφ(x)

 4. Properties of Theories

 Consistency

- A theory is consistent if it has a model

- Inconsistent theories prove all formulas

- Example: PA + ¬Con(PA) is consistent

 Completeness

- Theory T is complete if for every sentence φ:

 T ⊨ φ or T ⊨ ¬φ

- Example: Theory of real closed fields is complete

 Decidability

- A theory is decidable if there's an algorithm to determine:

 Given φ, whether T ⊨ φ

- Example: Presburger arithmetic is decidable

 Categoricity

- A theory is categorical if all its models are isomorphic

- Example: Second-order PA is categorical

 5. Theory Extensions

 Conservative Extensions

- T₂ extends T₁

- Every T₁-formula provable in T₂ is provable in T₁

- Example: Adding definitions is conservative

 Definitional Extensions

- Add new symbols defined in terms of old ones

- Always conservative

- Example: Defining multiplication in terms of addition

 Theory Interpretations

- Theory T₁ interprets T₂ if:

 * Can translate T₂'s language into T₁'s

 * Translations of T₂'s theorems are T₁'s theorems

 6. Common Proof Techniques

 Direct Proof

- Assume axioms

- Derive conclusion through logical steps

- Example: Proving group properties

 Proof by Contradiction

- Assume negation of goal

- Derive contradiction with axioms

- Example: Irrationality of √2

 Mathematical Induction

- Base case: Prove P(0)

- Inductive step: Prove P(n) → P(n+1)

- Conclusion: ∀n P(n)

 Model Construction

- Build specific model satisfying properties

- Used to prove consistency

- Example: Building non-standard models

 7. Applications

 Mathematics

- Foundation for mathematical theories

- Formal verification of proofs

- Study of mathematical structures

 Computer Science

- Program verification

- Database theory

- Artificial Intelligence

 Logic Programming

- Prolog

- Automated theorem proving

- Knowledge representation

 Homework Assignment 3: First-Order Theories

 Part A: Theory Fundamentals (30 points)

1. (15 points) For each of the following theories, list its signature (function symbols, predicate symbols, constants) and state three key axioms:

 a) Theory of partial orders

 b) Ring theory

 c) Theory of dense linear orders without endpoints

2. (15 points) Consider the following models. Determine whether they satisfy the given theories. If not, explain which axioms fail:

 a) (ℤ, <) as a model of dense linear order

 b) ({1}, ·, 1) as a model of group theory

 c) (ℤ₃, +, ·, 0, 1) as a model of ring theory

 Part B: Models and Proofs (40 points)

3. (20 points) For group theory:

 a) Prove that the identity element is unique

 b) Prove that inverses are unique

 c) Prove that (ab)⁻¹ = b⁻¹a⁻¹

 d) Construct a model of group theory with exactly 4 elements

4. (20 points) For linear order theory:

 a) Prove that < is asymmetric: ∀x∀y(x < y → ¬(y < x))

 b) Prove that there are no cycles: ¬∃x∃y∃z(x < y ∧ y < z ∧ z < x)

 c) Give two non-isomorphic models of linear order theory

 d) Prove that if x < y, there must be either finitely or uncountably many elements between them

 Part C: Theory Extensions and Properties (30 points)

5. (15 points) Consider the theory of groups:

 a) Add a constant symbol "a" and an axiom stating that a² = e. Is this a conservative extension?

 b) Add a binary function symbol "÷" defined by x÷y = x·y⁻¹. Write axioms defining this symbol.

 c) Can group theory be extended to a complete theory? Explain.

6. (15 points) For each theory below, determine if it is:

 - Consistent

 - Complete

 - Decidable

 Justify your answers.

 a) Theory of dense linear orders without endpoints

 b) Theory of finite groups

 c) Theory of fields of characteristic 0

 Extra Credit (10 points)

7. Consider the theory of linear orders extended with a new unary function symbol "next" and the axiom:

 ∀x∀y(next(x) = y ↔ x < y ∧ ¬∃z(x < z ∧ z < y))

 a) Is this a conservative extension of linear order theory?

 b) Give a model where this function is total

 c) Give a model where this function is partial

 d) Prove that if next(a) exists, it must be unique

 Submission Guidelines:

- All proofs must be rigorous and complete

- Use proper mathematical notation

- Explain your reasoning clearly

- Due: Next class session

 Grading Criteria:

- Correct identification of theory properties (30%)

- Valid proofs and constructions (40%)

- Clear explanations and justifications (30%)

 Note on Notation:

- Use standard logical symbols (∀, ∃, ∧, ∨, →, ¬)

- Use proper notation for structure theory (⊨, ⊢)

- Clearly distinguish between syntax and semantics

 Answer Key: First-Order Theories

 Part A: Theory Fundamentals (30 points)

 1. Theory Signatures and Axioms (15 points)

a) Theory of partial orders

'''

Signature:

- One binary predicate: ≤

Axioms:

1. ∀x(x ≤ x) [Reflexivity]

2. ∀x∀y∀z((x ≤ y ∧ y ≤ z) → x ≤ z) [Transitivity]

3. ∀x∀y((x ≤ y ∧ y ≤ x) → x = y) [Antisymmetry]

'''

b) Ring theory

'''

Signature:

- Two binary functions: + (addition), · (multiplication)

- Two constants: 0 (additive identity), 1 (multiplicative identity)

- One unary function: - (additive inverse)

Axioms:

1. ∀x∀y∀z(x + (y + z) = (x + y) + z) [Associativity of +]

2. ∀x∀y(x + y = y + x) [Commutativity of +]

3. ∀x(x + 0 = x) [Additive identity]

4. ∀x(x + (-x) = 0) [Additive inverse]

5. ∀x∀y∀z(x·(y·z) = (x·y)·z) [Associativity of ·]

6. ∀x∀y∀z(x·(y + z) = x·y + x·z) [Distributivity]

'''

c) Theory of dense linear orders without endpoints

'''

Signature:

- One binary predicate: <

Axioms:

1. ∀x¬(x < x) [Irreflexivity]

2. ∀x∀y∀z((x < y ∧ y < z) → x < z) [Transitivity]

3. ∀x∀y(x < y ∨ x = y ∨ y < x) [Trichotomy]

4. ∀x∀y(x < y → ∃z(x < z ∧ z < y)) [Density]

5. ∀x∃y∃z(y < x ∧ x < z) [No endpoints]

'''

 2. Model Analysis (15 points)

a) (ℤ, <) as a model of dense linear order

'''

NOT a model

Failed axiom: Density

Counter-example: Between 1 and 2 there is no integer z such that 1 < z < 2

'''

b) ({1}, ·, 1) as a model of group theory

'''

IS a model

- Identity: 1 serves as identity

- Closure: 1·1 = 1

- Inverse: 1 is its own inverse

- Associativity: trivially satisfied with only one element

'''

c) (ℤ₃, +, ·, 0, 1) as a model of ring theory

'''

IS a model

- Forms additive group with + and 0

- Forms multiplicative monoid with · and 1

- Distributivity holds

- All ring axioms satisfied in modular arithmetic

'''

 Part B: Models and Proofs (40 points)

 3. Group Theory Proofs (20 points)

a) Uniqueness of identity

'''

Proof:

Suppose e and e' are both identity elements.

Then: e = e·e' (since e' is identity)

 = e' (since e is identity)

Therefore, identity is unique.

'''

b) Uniqueness of inverses

'''

Proof:

Let a⁻¹ and b be inverses of a.

Then: a⁻¹ = a⁻¹·e = a⁻¹·(a·b) = (a⁻¹·a)·b = e·b = b

Therefore, inverse is unique.

'''

c) (ab)⁻¹ = b⁻¹a⁻¹

'''

Proof:

Need to show (ab)(b⁻¹a⁻¹) = e

(ab)(b⁻¹a⁻¹) = a(bb⁻¹)a⁻¹ = a(e)a⁻¹ = aa⁻¹ = e

Therefore, b⁻¹a⁻¹ is the inverse of ab.

'''

d) Four-element group model

'''

Klein four-group V₄:

Elements: {e, a, b, c}

Operation table:

· | e a b c

---+------------

e | e a b c

a | a e c b

b | b c e a

c | c b a e

'''

 4. Linear Order Theory Proofs (20 points)

a) Asymmetry proof

'''

Proof:

Suppose x < y and y < x

By transitivity: x < x

This contradicts irreflexivity

Therefore, if x < y then ¬(y < x)

'''

b) No cycles proof

'''

Proof:

Suppose x < y ∧ y < z ∧ z < x

By transitivity of first two: x < z

Combined with z < x violates asymmetry

Therefore, no such cycle can exist

'''

c) Non-isomorphic models

'''

1. (ℚ, <) - countable, dense, no endpoints

2. (ℝ, <) - uncountable, dense, no endpoints

These are non-isomorphic as they have different cardinalities

'''

d) Elements between x < y

'''

Proof:

Let S = {z | x < z < y}

If S is finite, we're done

If S is infinite:

- Must be dense (by density axiom)

- Must be uncountable (by Cantor's theorem)

No other possibility exists

'''

 Part C: Theory Extensions and Properties (30 points)

 5. Group Theory Extensions (15 points)

a) Adding a² = e

'''

NOT conservative

Can prove new facts about original language

(e.g., existence of element of order 2)

'''

b) Division operation

'''

Axioms for ÷:

∀x∀y(x÷y = x·y⁻¹)

This is conservative as it's purely definitional

'''

c) Complete extension

'''

Not possible to extend to complete theory

Different groups satisfy different properties

(e.g., abelian vs non-abelian)

'''

 6. Theory Properties (15 points)

a) Dense linear orders without endpoints

'''

Consistent: Has models (e.g., ℚ, ℝ)

Complete: Every two models are elementarily equivalent

Decidable: Can use quantifier elimination

'''

b) Theory of finite groups

'''

Consistent: Has models (e.g., cyclic groups)

Not complete: Different finite groups have different properties

Not decidable: Reduces to word problem

'''

c) Theory of fields of characteristic 0

'''

Consistent: Has models (e.g., ℚ, ℝ)

Not complete: Different fields satisfy different algebraic equations

Not decidable: Requires solving arbitrary polynomial equations

'''

 Extra Credit (10 points)

 7. Next Function Extension

a) Conservative extension?

'''

Not conservative - can prove new facts about gaps

'''

b) Total model

'''

(ℤ, <, next) where next(n) = n+1

'''

c) Partial model

'''

(ℝ, <, next) where next is undefined everywhere

'''

d) Uniqueness proof

'''

Proof:

Suppose next(a) = b₁ and next(a) = b₂

Then by definition:

- a < b₁ ∧ ¬∃z(a < z ∧ z < b₁)

- a < b₂ ∧ ¬∃z(a < z ∧ z < b₂)

If b₁ ≠ b₂, WLOG assume b₁ < b₂

Then b₁ would be between a and b₂, contradiction

Therefore b₁ = b₂

'''

Course 3 Set Theory

 * Naive set theory

 * The Nature of Natural Numbers 

 * Defining Zero and the Successor Operation

 * Set-theoretic Reconstructions of Arithmetical Operations

 * Set-theoretic Construction of Ordered Pairs

 * Mathematical Induction - From Sets to Sequences

 * Transfinite Induction - Beyond the Natural Numbers

 * Higher-Order Relations and Similarity Among Relations

 * Practical Applications of Isomorphism

 * The Construction of Rational and Real Numbers

 * Infinite Cardinal Numbers

 * Limits and Continuity - A Logical Analysis

 * The Continuum Hypothesis – Foundations

 * The Continuum Hypothesis - Gödel's Universe

 * The Continuum Hypothesis - Cohen's Forcing

 * The Continuum Hypothesis - Modern Perspectives and Large Cardinals

 * Axiom of Choice and Related Concepts

 Lecture: Introduction to Naive Set Theory

 1. What is a Set?

In mathematics, we often need to work with collections of objects. A set is simply a collection of distinct objects that we consider as a whole. What makes sets special is that:

- Order doesn't matter: {1, 2, 3} is the same set as {3, 1, 2}

- Repetition doesn't matter: {1, 1, 2, 2, 3} is the same as {1, 2, 3}

- The objects in a set can be anything: numbers, letters, other sets, etc.

We typically write sets using capital letters (A, B, C, etc.) and their elements using lowercase letters (a, b, c, etc.).

 Basic Notation

1. Membership (∈): 

 - x ∈ A means "x is an element of A"

 - x ∉ A means "x is not an element of A"

 Example: If A = {1, 2, 3}, then:

 - 2 ∈ A (true)

 - 4 ∉ A (true)

 - {1} ∉ A (true - notice {1} ≠ 1)

2. Ways to Write Sets:

 a) Roster notation: List all elements between braces

 Example: {1, 2, 3, 4}

 b) Set-builder notation: {x | P(x)} means "the set of all x such that P(x) is true"

 Example: {x | x is an even number less than 10} = {2, 4, 6, 8}

 Special Sets

Let's familiarize ourselves with some important sets that we'll use frequently:

- Empty set: ∅ or {} (the set with no elements)

- Natural numbers: ℕ = {1, 2, 3, ...}

- Integers: ℤ = {..., -2, -1, 0, 1, 2, ...}

- Rational numbers: ℚ (numbers that can be written as fractions)

- Real numbers: ℝ (all points on the number line)

 2. Set Operations

 Basic Operations

1. Union (∪): Combines elements from both sets

 A ∪ B = {x | x ∈ A or x ∈ B}

 Example: If A = {1, 2, 3} and B = {3, 4, 5}, then:

 A ∪ B = {1, 2, 3, 4, 5}

2. Inter`
    },
    {
      id: "section-2",
      title: "Section 2",
      content: `section (∩): Elements common to both sets

 A ∩ B = {x | x ∈ A and x ∈ B}

 Example: If A = {1, 2, 3} and B = {3, 4, 5}, then:

 A ∩ B = {3}

3. Difference (A \ B): Elements in A that are not in B

 A \ B = {x | x ∈ A and x ∉ B}

 Example: If A = {1, 2, 3} and B = {3, 4, 5}, then:

 A \ B = {1, 2}

4. Complement (A'): All elements (in the universal set) not in A

 A' = {x | x ∉ A}

 Example: If our universal set is {1, 2, 3, 4, 5} and A = {1, 2, 3}, then:

 A' = {4, 5}

5. Symmetric Difference (△): Elements in one set but not both

 A △ B = (A \ B) ∪ (B \ A)

 Example: If A = {1, 2, 3} and B = {3, 4, 5}, then:

 A △ B = {1, 2, 4, 5}

 Set Relations

1. Subset (⊆): A ⊆ B means every element of A is also in B

 Example: If A = {1, 2} and B = {1, 2, 3}, then:

 A ⊆ B (true)

 B ⊆ A (false)

2. Proper Subset (⊂): A ⊂ B means A ⊆ B and A ≠ B

 Example: {1, 2} ⊂ {1, 2, 3} (true)

 {1, 2, 3} ⊂ {1, 2, 3} (false)

3. Set Equality (=): A = B means A ⊆ B and B ⊆ A

 Example: {1, 2, 3} = {3, 1, 2} (true)

 3. Properties of Set Operations

These properties might seem obvious, but they're crucial for solving more complex problems:

1. Commutativity:

 - A ∪ B = B ∪ A

 - A ∩ B = B ∩ A

 Example: Let A = {1, 2} and B = {2, 3}

 A ∪ B = {1, 2, 3} = B ∪ A

 A ∩ B = {2} = B ∩ A

2. Associativity:

 - (A ∪ B) ∪ C = A ∪ (B ∪ C)

 - (A ∩ B) ∩ C = A ∩ (B ∩ C)

 Example: Let A = {1, 2}, B = {2, 3}, C = {3, 4}

 (A ∪ B) ∪ C = {1, 2, 3} ∪ {3, 4} = {1, 2, 3, 4}

 A ∪ (B ∪ C) = {1, 2} ∪ {2, 3, 4} = {1, 2, 3, 4}

3. Distributivity:

 - A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)

 - A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)

 Example: Let A = {1, 2}, B = {2, 3}, C = {3, 4}

 A ∩ (B ∪ C) = {1, 2} ∩ {2, 3, 4} = {2}

 (A ∩ B) ∪ (A ∩ C) = {2} ∪ ∅ = {2}

4. De Morgan's Laws:

 - (A ∪ B)' = A' ∩ B'

 - (A ∩ B)' = A' ∪ B'

 Example: In universal set U = {1, 2, 3, 4, 5}

 Let A = {1, 2}, B = {2, 3}

 (A ∪ B)' = {1, 2, 3}' = {4, 5}

 A' ∩ B' = {3, 4, 5} ∩ {1, 4, 5} = {4, 5}

 Homework Assignment 1: Naive Set Theory

 Part A: Basic Concepts (30 points)

1. (10 points) For each of the following, determine whether the statement is true or false. Justify your answers.

 a) ∅ ∈ {∅}

 b) ∅ ⊆ {∅}

 c) {1} ⊆ {1, 2}

 d) {1} ∈ {1, 2}

 e) The empty set is a subset of every set

2. (10 points) Let A = {2, 4, 6, 8, 10}. Write each of these sets in roster notation:

 a) {x ∈ A | x > 5}

 b) {x ∈ A | x is divisible by 4}

 c) {x ∈ A | x² < 50}

3. (10 points) Let U = {1, 2, 3, 4, 5, 6}, A = {1, 2, 3}, and B = {2, 3, 4}. Find:

 a) A ∪ B

 b) A ∩ B

 c) A'

 d) B'

 e) (A ∪ B)'

 Part B: Set Operations (40 points)

4. (20 points) Let A = {1, 3, 5}, B = {2, 3, 4}, and C = {1, 2, 3}. Find:

 a) A \ B

 b) B \ A

 c) A △ B

 d) (A ∩ B) ∪ C

 e) A ∪ (B ∩ C)

5. (20 points) Prove or disprove each statement:

 a) For any sets A and B, A \ (A ∩ B) = A \ B

 b) For any sets A and B, if A ⊆ B then A ∪ B = B

 c) For any sets A and B, (A \ B) ∩ B = ∅

 d) For any sets A, B, and C, A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)

 Part C: Applications (30 points)

6. (15 points) In a survey of 200 students:

 - 160 use social media

 - 140 play video games

 - 120 students do both

 Find:

 a) How many students neither use social media nor play video games?

 b) How many students use social media but don't play video games?

 c) How many students do exactly one of these activities?

7. (15 points) In a small company:

 - Every employee speaks either English or Spanish (or both)

 - 25 employees speak English

 - 18 employees speak Spanish

 - 7 employees speak both languages

 Find:

 a) How many employees are there in total?

 b) How many employees speak only English?

 c) How many employees speak only Spanish?

 Answer Key: Naive Set Theory Homework

 Part A: Basic Concepts (30 points)

1. True/False (10 points)

 a) TRUE - ∅ is an element of {∅}. Note {∅} has exactly one element: the empty set

 b) TRUE - The empty set is a subset of every set

 c) TRUE - Every element of {1} (just 1) is also in {1, 2}

 d) FALSE - {1} is not an element of {1, 2}. The elements of {1, 2} are 1 and 2

 e) TRUE - Since the empty set contains no elements, all of its elements are in any set (vacuously true)

2. Set notation (10 points)

 a) {6, 8, 10}

 b) {4, 8}

 c) {2, 4, 6}

3. Set operations (10 points)

 a) A ∪ B = {1, 2, 3, 4}

 b) A ∩ B = {2, 3}

 c) A' = {4, 5, 6}

 d) B' = {1, 5, 6}

 e) (A ∪ B)' = {5, 6}

 Part B: Set Operations (40 points)

4. Complex operations (20 points)

 a) A \ B = {1, 5}

 b) B \ A = {2, 4}

 c) A △ B = {1, 2, 4, 5}

 d) (A ∩ B) ∪ C = {1, 2, 3}

 e) A ∪ (B ∩ C) = {1, 2, 3, 5}

5. Proofs (20 points)

a) Statement: A \ (A ∩ B) = A \ B

 Proof: Let x ∈ A \ (A ∩ B)

 Then x ∈ A and x ∉ (A ∩ B)

 Then x ∈ A and (x ∉ A or x ∉ B)

 Since x ∈ A, must have x ∉ B

 Therefore x ∈ A \ B

 Similar proof in reverse direction shows equality

b) Statement: If A ⊆ B then A ∪ B = B

 Proof: 

 (⊆) Let x ∈ A ∪ B

 Then x ∈ A or x ∈ B

 If x ∈ A, then x ∈ B (since A ⊆ B)

 Therefore x ∈ B

 (⊇) Let x ∈ B

 Then x ∈ A ∪ B

 Therefore A ∪ B = B

c) Statement: (A \ B) ∩ B = ∅

 Proof:

 Suppose x ∈ (A \ B) ∩ B

 Then x ∈ (A \ B) and x ∈ B

 Then (x ∈ A and x ∉ B) and x ∈ B

 This is a contradiction

 Therefore (A \ B) ∩ B = ∅

d) Statement: A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)

 Proof:

 (⊆) Let x ∈ A ∩ (B ∪ C)

 Then x ∈ A and x ∈ (B ∪ C)

 Then x ∈ A and (x ∈ B or x ∈ C)

 Then (x ∈ A and x ∈ B) or (x ∈ A and x ∈ C)

 Then x ∈ (A ∩ B) ∪ (A ∩ C)

 (⊇) Similar proof in reverse direction

 Therefore equality holds

 Part C: Applications (30 points)

6. Student survey (15 points)

 Let S = social media users, V = video game players

 a) Neither: 200 - |S ∪ V|

 |S ∪ V| = |S| + |V| - |S ∩ V| = 160 + 140 - 120 = 180

 Therefore 20 students do neither

 b) Social media only: |S| - |S ∩ V| = 160 - 120 = 40 students

 c) Exactly one: (|S| - |S ∩ V|) + (|V| - |S ∩ V|)

 = (160 - 120) + (140 - 120) = 40 + 20 = 60 students

7. Company language (15 points)

 Let E = English speakers, S = Spanish speakers

 a) Total employees = |E ∪ S|

 |E ∪ S| = |E| + |S| - |E ∩ S|

 = 25 + 18 - 7 = 36 employees

 b) English only = |E| - |E ∩ S|

 = 25 - 7 = 18 employees

 c) Spanish only = |S|

 Lecture: The Nature of Natural Numbers

 1. Numbers as Properties of Classes - A New Perspective

 The Fundamental Insight

Let's begin by examining two simple statements:

- "Jim has two cars"

- "Jim has zero cars"

What's fascinating about these statements is that neither one attributes properties to individual cars. In the first case, no specific car has the property of "being two." In the second case, there clearly exists no car having the property of "zero." This reveals something profound: numbers are properties of classes, not of individual objects.

 Common Misconception

Many think of numbers as abstract objects that somehow "float free" of physical reality. While numbers are indeed abstract, their connection to reality is through their role as properties of classes.

 2. The Quantifier Analysis 

 Numbers as Quantifiers

Words like "zero," "one," and "two" function similarly to quantifiers like "some" and "all" in logical notation. Consider:

"Some man is tall" answers the question "How many members does the class of tall men have?"

This leads to a crucial double interpretation:

1. As statements about classes of individuals

2. As statements about classes of propositions

Example: "Some man is tall" can mean either:

- The class of tall men has at least one member

- At least one statement of the form "x is a man and x is tall" is true

 3. Numbers as Second-Order Properties

This brings us to a key insight: numbers are properties of properties. For example:

- Zero is a property of the property "being a square circle"

- One is a property of the property "being a current U.S. President"

- Two is a property of the property "being a major U.S. political party"

 Formal Definition

For any number n:

- A property has number n if and only if it has exactly n instances

- A set has number n if and only if it has exactly n members

 4. Frege's Analysis of Cardinality

Let's examine precisely what it means for a class to have n members:

 Zero Members

A class k has zero members if and only if k is empty

 One Member

A class k has one member if and only if:

- For some x, x is a member of k

- For any y, y is a member of k if and only if y=x

 Two Members

A class k has two members if and only if:

- For some x and y where x≠y:

 - Each of x and y is a member of k

 - For any z, z is a member of k if and only if z=x or z=y

This pattern extends naturally to any finite number.

 5. Alternative Analysis: Numbers as Properties vs. Classes

 Class-Based Analysis

- The number 2 is the class of all pairs

- Problem: Makes number identity contingent on universe composition

 Property-Based Analysis

- The number 2 is the property of being a two-membered class

- Advantage: Doesn't require infinitely many objects

- Advantage: Makes number identity necessary, not contingent

 6. Practical Applications

 In Mathematics

- Foundation for arithmetic operations

- Basis for mathematical induction

- Connection to set theory

 In Logic

- Quantifier theory

- Cardinality proofs

- Formal semantics

 Homework Assignment: The Nature of Natural Numbers

 Part A: Conceptual Understanding (30 points)

1. (10 points) Explain why numbers cannot be properties of individual objects. Use specific examples in your explanation.

2. (10 points) Compare and contrast the following interpretations of "Some man is tall":

 a) As a statement about classes of individuals

 b) As a statement about classes of propositions

3. (10 points) Explain why zero is a particularly good example of why numbers must be properties of classes rather than properties of individuals.

 Part B: Formal Analysis (40 points)

4. (20 points) Using Frege's analysis, provide formal definitions for:

 a) What it means for a class to have three members

 b) What it means for a class to have four members

5. (20 points) Consider the class-based versus property-based analyses of numbers.

 a) Explain the main problem with the class-based analysis

 b) Show how the property-based analysis resolves this problem

 c) Which analysis better captures the necessity of mathematical truths? Why?

 Part C: Applications (30 points)

6. (15 points) Analyze the following statements using the framework developed in the lecture:

 a) "There are exactly two even prime numbers"

 b) "No unicorns exist"

 c) "Every natural number has exactly one successor"

7. (15 points) Consider the statement: "The number of planets in our solar system is eight."

 a) Analyze this statement using both class-based and property-based approaches

 b) Explain which approach better handles changes in astronomical classification

 c) Discuss the philosophical implications of your analysis

 Extra Credit (10 points)

8. Some philosophers argue that numbers must be objects because they can be referents of singular terms (e.g., "2 is even"). How would you respond to this objection using the framework developed in this lecture?

 Answer Key: The Nature of Natural Numbers

 Part A: Conceptual Understanding (30 points)

1. Numbers as Properties (10 points)

Key points to include:

- Individual objects cannot have numerical properties because numbers describe relationships between collections

- Example: In "there are two apples," neither apple has the property "two"

- Numbers must be properties of classes because they describe how many members a class has

- Zero is impossible as a property of individuals (cannot have "zero" of something)

2. "Some man is tall" Analysis (10 points)

a) As statement about classes:

- Describes inter`
    },
    {
      id: "section-3",
      title: "Section 3",
      content: `section of class of men and class of tall things

- Claims this inter`
    },
    {
      id: "section-4",
      title: "Section 4",
      content: `section is non-empty

- Focuses on extension

b) As statement about propositions:

- Claims at least one proposition of form "x is a man and x is tall" is true

- Focuses on intension

- Highlights logical structure

3. Zero Analysis (10 points)

Strong answer includes:

- Zero cannot be property of individuals (what would have it?)

- Must be property of empty class

- Shows numbers are inherently about classes

- Demonstrates limitation of individual-property view

 Part B: Formal Analysis (40 points)

4. Frege's Analysis Extended (20 points)

a) Three members:

'''

k has three members iff:

∃x∃y∃z(x∈k ∧ y∈k ∧ z∈k ∧

x≠y ∧ y≠z ∧ x≠z ∧

∀w(w∈k → (w=x ∨ w=y ∨ w=z)))

'''

b) Four members:

'''

k has four members iff:

∃w∃x∃y∃z(w∈k ∧ x∈k ∧ y∈k ∧ z∈k ∧

w≠x ∧ w≠y ∧ w≠z ∧ x≠y ∧ x≠z ∧ y≠z ∧

∀v(v∈k → (v=w ∨ v=x ∨ v=y ∨ v=z)))

'''

5. Analysis Comparison (20 points)

a) Class-based problems:

- Makes number identity contingent

- Requires infinitely many objects

- Changes with universe composition

b) Property-based resolution:

- Numbers as properties of classes

- Independent of actual objects

- Preserves necessary truths

c) Property-based better captures necessity because:

- Mathematical truths independent of contingent facts

- Properties exist necessarily

- Better aligns with mathematical practice

 Part C: Applications (30 points)

6. Statement Analysis (15 points)

a) "Exactly two even prime numbers":

- Property of property "being an even prime"

- Shows numbers as second-order properties

- Independent of specific numbers

b) "No unicorns exist":

- Zero-property of unicorn class

- Demonstrates power of property view

- Shows how existence claims work

c) "Every natural number has one successor":

- Relationship between properties

- Shows structural aspect of numbers

- Demonstrates necessity

7. Planets Analysis (15 points)

a) Dual analysis:

- Class-based: Collection of actual planets

- Property-based: Property of having eight members

b) Property approach better because:

- Independent of specific objects

- Handles classification changes

- Preserves meaning across changes

c) Philosophical implications:

- Nature of mathematical truth

- Relationship to physical reality

- Role of necessity in mathematics

 Extra Credit (10 points)

8. Response to Objects Argument

Strong answer includes:

- Distinction between grammatical and logical form

- Numbers can be subjects without being objects

- Similar to how "red" can be subject without being object

- Property-based view can handle apparent reference

- Shows deeper logical structure beneath surface grammar

 Lecture: Defining Zero and the Successor Operation

 1. The Problem of Circularity

 Traditional Definitions and Their Flaws

Consider the standard definitions we often see:

- "Zero is the number meaning 'none'"

- "A number's successor is that number plus one"

The problem becomes clear: these definitions are circular. They rely on:

- Understanding "none" to define zero

- Understanding "plus one" to define succession

- Understanding numbers to define numbers

 The Key Challenge

We need definitions that:

- Don't presuppose numerical concepts

- Capture essential properties

- Enable mathematical induction

 2. Hereditary (Inductive) Relations

 The "And So On" Problem

Consider a traditional definition of natural numbers:

"The natural numbers are 0, 1, 2, and so on..."

Problems with this:

1. "And so on" requires precise definition

2. The pattern isn't self-evident

3. The very concept we're defining seems presupposed

 The Correct Approach

The natural numbers are the smallest class:

1. Containing zero

2. Closed under the successor relation

3. Nothing else (minimality condition)

This avoids circularity by:

- Starting with rigorously defined zero

- Using precisely defined successor operation

- Enforcing minimality

 3. Frege's Definition of Zero

 Zero as a Class

Zero is the class of all empty classes

Key Properties:

1. There is exactly one empty class (by Extensionality)

2. The empty class exists necessarily

3. Makes zero independent of contingent facts

 Formal Definition

Let Ø be the empty class:

- 0 is identical with {Ø}

- Zero is the class whose sole member is the empty class

- Avoids circularity by using only set-theoretic concepts

 4. The Successor Operation

 Formal Definition

For any numbers m and n:

m is the successor of n (m = n+1) if and only if:

- For any member s of m

- For any member x of s

- The set s* that does not include x but otherwise has the same membership as s is a member of n

 Analysis of Components

1. m is a class of classes (all m-membered classes)

2. n is a class of classes (all n-membered classes)

3. Any m-membered class has exactly one more member than any n-membered class

 5. Proving the Peano Axioms

 Axiom 1: Zero is a Number

Proof:

1. "n is a number" means "n is a class of equinumerous sets"

2. Zero is the class of all empty sets

3. Any two empty sets are equinumerous

4. Therefore, zero is a number

 Axiom 2: The Successor of a Number is a Number

Proof:

1. Let n be an arbitrary number

2. Let s be an arbitrary n-membered class

3. Let x be an arbitrary non-member of s

4. Let s* be s ∪ {x}

5. s* is an n+1-membered class

6. The class of all n+1-membered classes is a number

 Axiom 3: No Two Numbers Have Same Successor

Proof:

1. Let n and m be distinct numbers

2. Let s be an n-membered class

3. Let s* be an m-membered class

4. Since n ≠ m, s and s* cannot be put in one-one correspondence

5. For any new member x:

 - Let sx include x but otherwise coincide with s

 - Let s*x include x but otherwise coincide with s*

6. sx and s*x cannot be put in one-one correspondence

7. Therefore n+1 ≠ m+1

 Axiom 4: Zero is Not the Successor of Any Number

Proof:

1. Zero is the class of empty sets

2. Any successor number's members have at least one element

3. Therefore, zero cannot be a successor

 6. Definition by Abstraction

 Nature of the Method

- Defines entities indirectly through equivalence relations

- Avoids circularity while capturing essential properties

- Provides rigorous foundation for mathematical concepts

 Examples

1. Length of physical objects

2. Direction of lines

3. Shape of geometric figures

 Homework Assignment: Zero and Succession

 Part A: Conceptual Understanding (30 points)

1. (15 points) Explain why each of these traditional definitions is inadequate:

 a) "Zero is the number meaning none"

 b) "Zero is the first number"

 c) "The successor of n is n+1"

2. (15 points) For each of Peano's axioms, explain why it captures an essential property of natural numbers:

 a) Zero is a number

 b) Every number has a successor

 c) No two numbers have the same successor

 d) Zero is not the successor of any number

 Part B: Technical Analysis (40 points)

3. (20 points) Using Frege's definition of zero:

 a) Prove that there can only be one empty class

 b) Show why this makes zero necessarily unique

 c) Explain why this definition avoids circularity

4. (20 points) For the successor operation:

 a) Show why n+1 must have exactly one more member than n

 b) Prove that if m is the successor of n, then m > n

 c) Demonstrate why zero cannot be a successor

 Part C: Applications (30 points)

5. (15 points) Consider these collections:

 a) The empty set

 b) The set containing only the empty set

 c) The set containing the set containing the empty set

 Explain how these relate to the first few natural numbers.

6. (15 points) Show how Frege's definitions enable us to:

 a) Count physical objects

 b) Perform basic arithmetic

 c) Establish mathematical induction

 Extra Credit (10 points)

7. Some argue that we must understand numbers to understand sets, making set-theoretic definitions circular. Respond to this objection.

 Answer Key: Zero and Succession

 Part A: Conceptual Understanding (30 points)

1. Traditional Definition Problems (15 points)

a) "Zero means none":

- Presupposes understanding of "none"

- Circular because "none" means "zero"

- Fails to provide logical foundation

b) "Zero is first number":

- Presupposes order on numbers

- Circular because order needs numbers

- Fails to define zero's nature

c) "Successor is n+1":

- Presupposes addition

- Circular because addition needs succession

- Fails to provide primitive definition

2. Peano's Axioms Analysis (15 points)

a) Zero is a number:

- Establishes starting point

- Ensures existence

- Grounds number sequence

b) Every number has successor:

- Enables infinity

- Ensures completeness

- Establishes generation

c) Injective succession:

- Ensures uniqueness

- Prevents cycles

- Establishes linearity

d) Zero not successor:

- Establishes minimum

- Prevents cycles

- Ensures well-ordering

 Part B: Technical Analysis (40 points)

3. Zero Analysis (20 points)

a) Uniqueness of empty class:

'''

Let A, B be empty classes

∀x(x ∉ A ∧ x ∉ B)

Therefore A = B (by extensionality)

'''

b) Uniqueness of zero:

- Zero = {Ø}

- Ø unique

- Therefore zero unique

c) Non-circularity:

- Uses only set membership

- No numerical concepts

- Pure logic suffices

4. Succession Analysis (20 points)

a) One more member:

'''

Let s ∈ m

Let s* ∈ n where s* ⊂ s

|s| = |s*| + 1

'''

b) Successor greater:

'''

If m successor of n:

- Every m-class has more members than any n-class

- Therefore m > n

'''

c) Zero not successor:

- Zero-classes empty

- Successor classes non-empty

- Therefore zero not successor

 Part C: Applications (30 points)

5. Set Sequence Analysis (15 points)

a) Ø corresponds to zero:

- Empty set

- No elements

- Foundation for counting

b) {Ø} first number:

- One element

- Contains zero

- First successor

c) {{Ø}} second number:

- Next structure

- Natural progression

- Shows generation

6. Practical Applications (15 points)

a) Counting physical objects:

- Map to classes

- Compare cardinalities

- Use succession

b) Basic arithmetic:

- Addition through union

- Multiplication through product

- Enables computation

c) Mathematical induction:

- Base case (zero)

- Successor step

- Minimal closure

 Extra Credit (10 points)

7. Response to Circularity Objection

Strong answer includes:

- Distinction between intuitive and formal understanding

- Set theory provides logical foundation

- Construction versus intuition

- Formal systems can clarify informal concepts

- Shows how rigorous definitions extend natural understanding

- Explains role of abstraction in mathematics

Additional points:

- Historical development

- Alternative foundations

- Philosophical implications

- Role in mathematical practice

Key insights:

1. Set theory formalizes basic logical concepts

2. Numbers emerge from pure logic

3. Circularity avoided through careful construction

4. Intuitive understanding guides but doesn't define

 Lecture: Set-theoretic Reconstructions of Arithmetical Operations

 1. The Core Insight: Numbers as Properties of Classes

 Foundational Principle

Before constructing operations, recall:

- Numbers aren't objects but properties of classes

- "2" is the property of being a two-membered class

- Operations are relations between these properties

 Basic Notation

For any number n:

- |A| = n means A has n members

- A ≈ B means A,B are equinumerous (same cardinality)

- P(A) is the power set of A

 2. Addition Through Union

 Basic Definition

For numbers m and n, m + n is the cardinality of the union of any disjoint m-membered and n-membered sets.

 Formal Construction

m + n = |A ∪ B| where:

- |A| = m

- |B| = n

- A ∩ B = ∅

 Examples

1. 2 + 3 = 5:

'''

Let A = {a,b} and B = {x,y,z}

Then |A ∪ B| = |{a,b,x,y,z}| = 5

'''

2. 1 + 2 = 3:

'''

Let A = {♢} and B = {♡,♣}

Then |A ∪ B| = |{♢,♡,♣}| = 3

'''

 Key Properties

1. Well-defined (independent of choice of sets)

2. Commutative (obvious from union properties)

3. Associative (follows from union associativity)

 3. Multiplication Through Cartesian Products

 Basic Definition

For numbers m and n, m × n is the cardinality of the Cartesian product of any m-membered set with any n-membered set.

 Formal Construction

m × n = |A × B| where:

- |A| = m

- |B| = n

- A × B = {(a,b) | a ∈ A and b ∈ B}

 Examples

1. 2 × 3 = 6:

'''

Let A = {0,1}, B = {a,b,c}

A × B = {(0,a), (0,b), (0,c), (1,a), (1,b), (1,c)}

|A × B| = 6

'''

2. 3 × 2 = 6:

'''

Let A = {x,y,z}, B = {▲,■}

A × B = {(x,▲), (x,■), (y,▲), (y,■), (z,▲), (z,■)}

|A × B| = 6

'''

 Key Properties

1. Well-defined (independent of set choice)

2. Commutative (bijection between A×B and B×A)

3. Distributive over addition (follows from set operations)

 4. Exponentiation Through Functions

 First Definition (Function Sets)

For numbers m and n, mⁿ is the cardinality of the set of all functions from any n-membered set to any m-membered set.

 Formal Construction

mⁿ = |ᴮA| where:

- |A| = m

- |B| = n

- ᴮA is set of all functions f: B → A

 Examples

1. 2³ = 8:

'''

Let A = {0,1}, B = {1,2,3}

Functions are sequences of choices from A for each element of B

Total functions = 2 × 2 × 2 = 8

'''

2. 3² = 9:

'''

Let A = {a,b,c}, B = {x,y}

Each function maps x,y to any element of A

Total functions = 3 × 3 = 9

'''

 Alternative Definition (Power Sets)

For finite sets:

2ⁿ = |P(A)| where |A| = n

 Connection Between Definitions

For n-membered set A:

- Functions from A to {0,1}

- Correspond to subsets of A

- Through characteristic functions

 5. Properties and Relationships

 Addition Properties

1. m + 0 = m (union with empty set)

2. m + n = n + m (union commutative)

3. (m + n) + k = m + (n + k) (union associative)

 Multiplication Properties

1. m × 1 = m (product with singleton)

2. m × n = n × m (product commutative)

3. (m × n) × k = m × (n × k) (product associative)

 Exponentiation Properties

1. m¹ = m (functions to single element)

2. m⁰ = 1 (only empty function)

3. mⁿ⁺¹ = mⁿ × m (extension principle)

 6. Relations Between Operations

 Distribution

m × (n + k) = (m × n) + (m × k)

Set-theoretically:

- Product with union

- Union of products

 Power Rules

1. mⁿ⁺ᵏ = mⁿ × mᵏ

2. (mⁿ)ᵏ = mⁿᵏ

3. (m × n)ᵏ = mᵏ × nᵏ

 Homework Assignment: Set-theoretic Operations

 Part A: Basic Constructions (30 points)

1. (15 points) For each equation, provide sets demonstrating the operation:

 a) 2 + 2 = 4

 b) 3 × 2 = 6

 c) 2² = 4

2. (15 points) For each statement, explain why it's true set-theoretically:

 a) m + 0 = m

 b) m × 1 = m

 c) m¹ = m

 Part B: Properties and Proofs (40 points)

3. (20 points) Prove set-theoretically:

 a) Addition is commutative

 b) Multiplication is commutative

 c) 2ⁿ equals the cardinality of the power set of an n-element set

 d) 1ⁿ = 1 for all n > 0

4. (20 points) For each identity, provide both a set-theoretic proof and concrete example:

 a) 2 × 3 = 3 × 2

 b) (2 + 3) × 2 = (2 × 2) + (3 × 2)

 c) 2³ = 8

 d) (2²)² = 2⁴

 Part C: Applications (30 points)

5. (15 points) How would you represent these using set operations:

 a) Multiplication of three numbers

 b) Addition of three numbers

 c) A number raised to a power then multiplied

6. (15 points) Explain the set-theoretic meaning of:

 a) Why 0 × n = 0

 b) Why n⁰ = 1

 c) Why 2ⁿ represents the number of subsets

 Extra Credit (10 points)

7. Develop a set-theoretic explanation for why (mⁿ)ᵏ = mⁿᵏ

 Answer Key: Set-theoretic Operations

 Part A: Basic Constructions (30 points)

1. Set Demonstrations (15 points)

a) 2 + 2 = 4:

'''

A = {a,b}, B = {c,d}

A ∪ B = {a,b,c,d}

|A ∪ B| = 4

'''

b) 3 × 2 = 6:

'''

A = {1,2,3}, B = {x,y}

A × B = {(1,x), (1,y), (2,x), (2,y), (3,x), (3,y)}

|A × B| = 6

'''

c) 2² = 4:

'''

A = {0,1}, B = {a,b}

Functions = {(a→0,b→0), (a→0,b→1), (a→1,b→0), (a→1,b→1)}

Total = 4

'''

2. Truth Analysis (15 points)

a) m + 0:

- Union with empty set

- No new elements added

- Original cardinality preserved

b) m × 1:

- Product with singleton

- One-to-one correspondence

- Preserves cardinality

c) m¹:

- Functions to single target

- Direct correspondence

- Original cardinality preserved

 Part B: Properties and Proofs (40 points)

3. Set-theoretic Proofs (20 points)

a) Addition commutative:

'''

|A ∪ B| = |B ∪ A|

Direct from set union properties

'''

b) Multiplication commutative:

'''

f: A×B → B×A by f(a,b) = (b,a)

Bijective mapping shows |A×B| = |B×A|

'''

c) 2ⁿ = |P(n)|:

'''

Characteristic functions of subsets

Each subset uniquely determines function

Each function determines unique subset

'''

d) 1ⁿ = 1:

'''

Functions to singleton set

Only one possible value for each input

Only one possible function

'''

4. Identities and Examples (20 points)

a) 2 × 3 = 3 × 2:

'''

{0,1} × {a,b,c} ≅ {a,b,c} × {0,1}

Six ordered pairs in each

'''

b) Distribution:

'''

Let A = {0,1}, B = {a,b,c}, C = {x,y}

Left side: six pairs

Right side: (four pairs) + (six pairs)

'''

c) 2³ = 8:

'''

Functions from {1,2,3} to {0,1}

Eight possible combinations

'''

d) (2²)² = 2⁴:

'''

Functions of functions

Sixteen total possibilities

'''

 Part C: Applications (30 points)

5. Operation Representation (15 points)

a) Three-way multiplication:

'''

A × B × C as iterated product

Or all triples from three sets

'''

b) Three-way addition:

'''

A ∪ B ∪ C with disjoint sets

Union is associative

'''

c) Power then multiply:

'''

First construct function space

Then take product

'''

6. Set-theoretic Meaning (15 points)

a) 0 × n = 0:

'''

Product with empty set

No ordered pairs possible

Empty product set

'''

b) n⁰ = 1:

'''

Functions from empty set

Only empty function exists

Single possibility

'''

c) 2ⁿ and subsets:

'''

Characteristic functions

Binary choice per element

Correspond to subset choices

'''

 Extra Credit (10 points)

7. (mⁿ)ᵏ = mⁿᵏ

Key insights:

1. Left side: Functions of functions

2. Right side: Direct functions

3. Composition principle

4. Bijective correspondence

Proof outline:

1. Construct bijection between:

 - k-functions of n-functions

 - (n×k)-functions

2. Show correspondence preserves structure

3. Use iteration principle

4. Demonstrate uniqueness

 Lecture: Set-Theoretic Construction of Ordered Pairs

 1. The Nature of Ordered Pairs

 Basic Properties

An ordered pair <x,y> must satisfy:

- <x,y> = <a,b> if and only if x=a and y=b

- Component recovery: Must be able to uniquely determine x and y from <x,y>

- Order matters: <x,y> ≠ <y,x> unless x=y

 Fundamental Problem

How can we construct ordered pairs using only sets, when sets are inherently unordered collections?

Solution requirements:

1. Use only set-theoretic primitives

2. Preserve essential properties of ordered pairs

3. Allow recovery of components

4. Maintain distinctness of order

 2. Kuratowski's Construction

 The Definition

<x,y> = {x, {x,y}}

 Verification of Properties

1. First component recovery:

- x is the only element that appears twice

- x appears as singleton element and alone

2. Second component recovery:

- If x ≠ y, then y only appears in pair with x

- If x = y, then second component equals first

3. Order preservation:

'''

If {a, {a,b}} = {x, {x,y}} then:

- a appears twice in left set

- x appears twice in right set

- Therefore a = x

- Then {a,b} = {x,y}, so b = y

'''

 3. Alternative Constructions

 Empty Set Construction

<x,y> = {x, {∅,y}}

where ∅ is empty set

 Singleton Construction

<x,y> = {{x}, {x,y}}

 General Pattern

Any construction must:

1. Use set-theoretic operations only

2. Allow unique recovery of components

3. Preserve order distinction

4. Be consistent across all possible values

 4. Equivalence of Constructions

 Definition of Equivalence

Two constructions C₁ and C₂ are equivalent if:

- C₁(x,y) = C₁(a,b) iff C₂(x,y) = C₂(a,b)

- Components recoverable in both

- Operations on one translate to other

 Formal Statement

For constructions C₁ and C₂:

'''

∃f,g: 

1. f(C₁(x,y)) = C₂(x,y)

2. g(C₂(x,y)) = C₁(x,y)

3. g∘f = f∘g = identity

'''

 5. Operations on Ordered Pairs

 Basic Operations

1. First projection:

'''

π₁(<x,y>) = x

For {x,{x,y}}: unique element appearing twice

'''

2. Second projection:

'''

π₂(<x,y>) = y

For {x,{x,y}}: unique element appearing once in pair

'''

 Derived Operations

1. Swap operation:

'''

swap(<x,y>) = <y,x>

= {y,{y,x}}

'''

2. Pair composition:

'''

compose(<x,y>, <y,z>) = <x,z>

= {x,{x,z}}

'''

 6. Applications in Mathematics

 Relations

A relation R is a set of ordered pairs:

- R ⊆ A × B

- Each element is an ordered pair

- Order captures direction of relation

 Functions

A function f: A → B is a special relation:

- Each first component appears once

- Ordered pairs capture input-output pairs

 Cartesian Products

A × B = {<a,b> : a ∈ A and b ∈ B}

- Uses ordered pairs throughout

- Basis for multi-dimensional structures

Study Questions:

1. Why does Kuratowski's construction work?

2. How do we recover components from {x,{x,y}}?

3. What makes constructions equivalent?

4. Why do we need ordered pairs in mathematics?

 Homework Assignment: Ordered Pairs

 Part A: Basic Understanding (30 points)

1. (15 points) For each construction, recover the components:

 a) {2,{2,3}}

 b) {5,{∅,7}}

 c) {{4},{4,1}}

2. (15 points) Show these pairs are different:

 a) <1,2> vs <2,1> using Kuratowski

 b) <x,y> vs <y,x> using empty set method

 c) <a,b> vs <b,a> using singleton method

 Part B: Technical Analysis (40 points)

3. (20 points) Prove:

 a) Kuratowski pairs satisfy axiom of extensionality

 b) Empty set construction allows unique recovery

 c) All three constructions are equivalent

 d) <x,y> = <a,b> iff x=a and y=b for your choice of construction

4. (20 points) For each construction, define and prove correct:

 a) First projection function

 b) Second projection function

 c) Swap operation

 d) Composition operation

 Part C: Applications (30 points)

5. (15 points) Using ordered pairs, define:

 a) Equivalence relation

 b) Partial ordering

 c) Function between sets

6. (15 points) Construct:

 a) Identity function using ordered pairs

 b) Composition of functions using ordered pairs

 c) Inverse relation using ordered pairs

 Extra Credit (10 points)

7. Prove that any construction of ordered pairs satisfying the basic axioms must be isomorphic to Kuratowski's construction.

 Answer Key: Ordered Pairs

 Part A: Basic Understanding (30 points)

1. Component Recovery (15 points)

a) {2,{2,3}}

'''

First: 2 (appears twice)

Second: 3 (appears once in pair)

Therefore <2,3>

'''

b) {5,{∅,7}}

'''

First: 5 (appears alone)

Second: 7 (appears with empty set)

Therefore <5,7>

'''

c) {{4},{4,1}}

'''

First: 4 (appears in both sets)

Second: 1 (appears once with first)

Therefore <4,1>

'''

2. Difference Proofs (15 points)

a) <1,2> vs <2,1>

'''

{1,{1,2}} ≠ {2,{2,1}}

1 appears twice left, once right

2 appears twice right, once left

'''

[Similar proofs for b) and c)]

 Part B: Technical Analysis (40 points)

3. Main Proofs (20 points)

a) Extensionality for Kuratowski:

'''

If <x,y> = <a,b>

Then {x,{x,y}} = {a,{a,b}}

By extensionality:

x appears twice ⇒ x=a

{x,y} unique ⇒ y=b

'''

b) Empty set recovery:

'''

First component appears alone

Second appears with empty set

Empty set distinguishes components

Recovery unique

'''

[Similar proofs for c) and d)]

4. Operations (20 points)

a) First projection:

'''

π₁({x,{x,y}}) = element appearing twice

Formal proof by cases

Show uniqueness

'''

[Similar definitions/proofs for b), c), d)]

 Part C: Applications (30 points)

5. Definitions (15 points)

a) Equivalence relation:

'''

R is equivalence relation iff:

1. <x,x> ∈ R (reflexive)

2. <x,y> ∈ R → <y,x> ∈ R (symmetric)

3. <x,y>,<y,z> ∈ R → <x,z> ∈ R (transitive)

'''

[Similar definitions for b) and c)]

6. Constructions (15 points)

a) Identity function:

'''

Id(A) = {<x,x> : x ∈ A}

Using chosen pair construction

Verify properties

'''

[Similar constructions for b) and c)]

 Extra Credit (10 points)

7. Isomorphism Proof

Key steps:

1. Show any construction must distinguish components

2. Prove ordering must be preserved

3. Construct explicit isomorphism

4. Verify properties preserved

5. Show uniqueness up to isomorphism

Detailed proof:

'''

Let C be alternative construction

Define f: C(x,y) → {x,{x,y}}

Show f preserves structure

Show f bijective

Therefore isomorphic

'''

 Lecture: Mathematical Induction - From Sets to Sequences

 1. The Core Idea: Building Infinite Certainty

 The Basic Principle

Mathematical induction allows us to establish truths about all natural numbers by:

1. Proving the statement true for a base case (usually n = 1 or n = 0)

2. Proving that if it's true for any k, it must be true for k + 1

Key insight: Like climbing an infinite ladder while proving each step is sound.

 Set-Theoretic Foundation

Induction emerges from the definition of natural numbers as the smallest set that:

1. Contains zero

2. Is closed under succession

3. Contains nothing else (minimality)

 2. The Formal Structure

 Standard Form

To prove P(n) for all natural numbers:

1. Base Step:

 - Prove P(0) or P(1)

 - Establishes starting point

2. Inductive Step:

 - Assume P(k) true for arbitrary k

 - Prove P(k+1) must also be true

 - This assumption is the "inductive hypothesis"

 Example: Sum of First n Natural Numbers

Prove: 1 + 2 + ... + n = n(n+1)/2

1. Base case (n = 1):

 - Left side: 1

 - Right side: 1(1+1)/2 = 1

 - Base case holds

2. Inductive step:

 - Assume true for k: 1 + 2 + ... + k = k(k+1)/2

 - Show for k+1:

 '''

 1 + 2 + ... + k + (k+1)

 = k(k+1)/2 + (k+1) [by inductive hypothesis]

 = [(k(k+1) + 2(k+1)]/2

 = (k+1)(k+2)/2

 = (k+1)((k+1)+1)/2

 '''

 3. Strong Induction

 Extended Form

Assume P(j) true for ALL j < k when proving P(k)

Example: Every natural number > 1 is a product of primes

1. Base case (n = 2):

 - 2 is prime

 - Thus is product of primes (itself)

2. Inductive step:

 - Assume true for all numbers < k

 - For k:

 * If k prime, done

 * If composite, k = ab where a,b < k

 * By inductive hypothesis, a and b are products of primes

 * Therefore k is product of primes

 Relation to Standard Induction

Strong induction equivalent to standard but sometimes more natural:

- Standard: Like climbing a ladder

- Strong: Like building a pyramid

 4. Set-Theoretic Connection

 Well-Ordering Principle

Induction equivalent to:

- Every non-empty set of natural numbers has a least element

Proof of equivalence:

1. Assume well-ordering

2. Let S = {n ∈ ℕ | ¬P(n)}

3. If S non-empty, has least element k

4. But k must violate inductive step

5. Therefore S empty

 Minimal Element Method

Alternative to explicit induction:

1. Assume statement false for some n

2. Consider smallest such n

3. Derive contradiction

4. Conclude statement true for all n

 5. Common Applications

 Summation Formulas

Example: Prove ∑i=1ⁿ i² = n(n+1)(2n+1)/6

 Divisibility Properties

Example: Prove 3ⁿ - 1 divisible by 2 for all n ≥ 1

 Inequalities

Example: Prove 2ⁿ > n² for all n ≥ 5

 Correctness Proofs

Example: Proving algorithm correctness:

- Base case: Simplest input

- Inductive step: Larger inputs

 6. Advanced Forms

 Two-Variable Induction

For proving statements about P(m,n):

1. Prove P(0,0)

2. Prove P(m,0) → P(m+1,0)

3. Prove P(m,n) → P(m,n+1)

 Transfinite Induction

Beyond natural numbers:

1. Applies to any well-ordered set

2. Used in set theory

3. Essential for ordinals

 Homework Assignment: Mathematical Induction

 Part A: Basic Proofs (30 points)

1. (15 points) Prove by induction:

 a) 1 + 3 + 5 + ... + (2n-1) = n²

 b) 3 divides 4ⁿ - 1 for all n ≥ 1

 c) (1 + x)ⁿ ≥ 1 + nx for x > -1, n ≥ 1

2. (15 points) For each statement, decide if induction is appropriate. If yes, outline the proof strategy:

 a) Every even number > 2 is sum of two primes

 b) n³ - n divisible by 6 for all n ≥ 1

 c) Between any two real numbers exists a rational

 Part B: Advanced Techniques (40 points)

3. (20 points) Use strong induction to prove:

 a) Every natural number > 7 is sum of 3s and 5s

 b) Fibonacci sequence Fₙ < 2ⁿ for all n > 3

 c) Any amount > 7¢ can be made with 3¢ and 5¢ stamps

 d) Every natural number has unique prime factorization

4. (20 points) For each, prove using both standard induction and minimal element method:

 a) n < 2ⁿ for all n ≥ 1

 b) Sum of divisors of n > n for all n > 5

 c) n! > 2ⁿ for all n ≥ 4

 d) n² > 2n + 1 for all n ≥ 3

 Part C: Applications (30 points)

5. (15 points) Prove these algorithmic properties:

 a) Bubble sort makes at most n(n-1)/2 comparisons

 b) Binary search takes at most ⌈log₂(n)⌉ steps

 c) Tower of Hanoi takes 2ⁿ-1 moves for n disks

6. (15 points) In graph theory, prove:

 a) A tree with n vertices has n-1 edges

 b) A complete graph on n vertices has n(n-1)/2 edges

 c) Every connected graph has a spanning tree

 Extra Credit (10 points)

7. Research and explain the connection between:

 a) Mathematical induction

 b) The well-ordering principle

 c) The axiom of infinity

 d) Peano's axioms

How do these foundational concepts relate to each other?

 Answer Key: Mathematical Induction

 Part A: Basic Proofs (30 points)

1. Inductive Proofs (15 points)

a) Sum of odd numbers:

'''

Base (n=1): 1 = 1²

Step: Assume true for k

k+1 case:

1 + 3 + ... + (2k-1) + (2(k+1)-1)

= k² + (2k+1)

= (k+1)²

'''

b) Divisibility by 3:

'''

Base: 4¹-1 = 3

Step: 4ⁿ⁺¹-1 = 4(4ⁿ)-1

= 4(4ⁿ-1+1)-1

= 4(3m+1)-1

= 12m+3

'''

c) Binomial inequality:

'''

Base: 1+x ≥ 1+x for n=1

Step: (1+x)ⁿ⁺¹ = (1+x)ⁿ(1+x)

≥ (1+nx)(1+x)

≥ 1+(n+1)x

'''

2. Strategy Analysis (15 points)

a) Not appropriate:

- Not true (Goldbach conjecture)

- Not amenable to induction

- Requires different approach

b) Appropriate:

'''

Base: 1³-1 = 0

Step: Show (k+1)³-(k+1) - (k³-k) divisible by 6

'''

c) Not appropriate:

- Statement about real numbers

- Not naturally ordered

- Density property instead

 Part B: Advanced Techniques (40 points)

3. Strong Induction (20 points)

a) 3s and 5s:

'''

Base cases: 8,9,10

Assume true up to k

k+1 = (k-2)+3 or (k-4)+5

'''

b) Fibonacci bound:

'''

Base: F₄ < 2⁴

Assume true up to k

Fₖ₊₁ = Fₖ + Fₖ₋₁ < 2ᵏ + 2ᵏ⁻¹ < 2ᵏ⁺¹

'''

c) Stamp problem:

'''

Similar to 3s and 5s

Use strong induction on smaller amounts

'''

d) Prime factorization:

'''

Base: 2 is prime

Strong induction on factors

Use fundamental theorem

'''

4. Dual Proofs (20 points)

a) 2ⁿ > n:

Standard:

'''

Base: 2¹ > 1

Step: 2ᵏ⁺¹ = 2·2ᵏ > 2k > k+1

'''

Minimal:

'''

Let S = {n | 2ⁿ ≤ n}

If non-empty, has least element

Contradicts base case

'''

[Similar proofs for b,c,d]

 Part C: Applications (30 points)

5. Algorithm Analysis (15 points)

a) Bubble sort:

'''

Outer loop n-1 times

Inner loop decreasing by 1 each time

Sum arithmetic sequence

'''

b) Binary search:

'''

Each step halves problem size

log₂(n) gives number of halvings

Ceiling for non-power-of-2

'''

c) Hanoi:

'''

Base: 1 disk = 1 move

Move n-1 to auxiliary

Move largest

Move n-1 back

'''

6. Graph Theory (15 points)

a) Tree edges:

'''

Base: 1 vertex, 0 edges

Adding vertex adds one edge

Use induction on vertices

'''

[Similar proofs for b,c]

 Extra Credit (10 points)

7. Foundational Connections

Key relationships:

1. Induction ↔ Well-ordering

 - Logically equivalent

 - Different perspectives

 - Same mathematical content

2. Infinity Axiom enables:

 - Natural number construction

 - Inductive definitions

 - Recursive constructions

3. Peano Axioms:

 - Formalize succession

 - Capture induction

 - Define natural numbers

Integration:

- All describe infinite progression

- Each captures different aspect

- Together form foundation

- Essential for arithmetic

 Lecture: Transfinite Induction - Beyond the Natural Numbers

 1. Introduction to Transfinite Induction

 The Basic Idea

While mathematical induction works on natural numbers, transfinite induction extends this powerful technique to well-ordered sets of any size. This includes infinite ordinals and other well-ordered structures.

Key insight: Instead of "next number," we use "next element in the ordering."

 Well-Ordered Sets

A set S with ordering < is well-ordered if:

- Every non-empty subset has a least element

- The ordering is total (any two elements comparable)

- The ordering is transitive (a<b and b<c implies a<c)

Examples:

1. Natural numbers with standard ordering

2. Ordinal numbers

3. Lexicographically ordered strings of finite length

 2. The Principle of Transfinite Induction

 Formal Statement

For a well-ordered set S and property P:

If for all α ∈ S:

[∀β<α P(β)] → P(α)

Then P(α) holds for all α ∈ S

 Comparison with Mathematical Induction

Mathematical Induction:

1. Prove P(0)

2. Prove P(n) → P(n+1)

3. Conclude ∀n P(n)

Transfinite Induction:

1. For any α, assume P(β) for all β<α

2. Prove P(α)

3. Conclude P holds for all elements

 3. Forms of Transfinite Induction

 Basic Form

1. Base case not always needed (empty set of predecessors)

2. Consider all predecessors, not just immediate predecessor

3. No "successor" function required

 Successor Case vs. Limit Case

For ordinals, often split into cases:

1. Zero case (no predecessors)

2. Successor case (immediate predecessor exists)

3. Limit case (no immediate predecessor)

Example: Defining ordinal addition

- α + 0 = α

- α + (β+1) = (α + β) + 1

- α + λ = sup{α + β : β < λ} for limit λ

 4. Applications in Set Theory

 Constructing Sets

Example: Constructing Vα hierarchy

- V₀ = ∅

- Vα₊₁ = P(Vα)

- Vλ = ∪{Vα : α < λ} for limit λ

 Defining Functions

Example: Rank function on sets

- rank(∅) = 0

- rank(x) = sup{rank(y) + 1 : y ∈ x}

 Proving Properties

Example: Every set has a rank

- Empty set has rank 0

- If all elements have ranks, set has rank

- Use transfinite induction on set structure

 5. Real-World Analogies

 Decision Trees

Consider infinite game strategies:

- Each position has well-ordered possible moves

- Strategy defined for all possible game states

- Use transfinite induction to prove strategy properties

 Hierarchical Systems

Example: Military command structure

- Clear ordering of authority

- No infinite descending chains

- Can prove properties about command flow

 Software Verification

Long-running processes:

- State transitions well-ordered

- No infinite descending sequences

- Prove termination properties

 6. Advanced Concepts

 Minimal Criminal

Alternative formulation:

1. Assume property fails somewhere

2. Take least counterexample

3. Derive contradiction

 Transfinite Recursion

Defining functions via:

F(α) = H(α, F↾α)

where F↾α is F restricted to predecessors of α

 Connection to Choice

- Well-ordering theorem equivalent to AC

- Enables transfinite induction on any set

- Shows power of choice axiom

 7. Common Pitfalls

 Watch Out For

1. Missing limit cases

2. Assuming immediate predecessors exist

3. Not verifying well-ordering

4. Confusing induction with recursion

 Best Practices

1. Clearly identify the well-ordering

2. Handle all cases explicitly

3. Verify assumptions about ordering

4. Keep track of scope in proofs

 Homework Assignment: Transfinite Induction

 Part A: Basic Understanding (30 points)

1. (15 points) For each set with given ordering, determine if well-ordered. If not, explain why:

a) Real numbers with standard <

b) Integer sequences ordered lexicographically

c) {1/n : n ∈ ℕ} ∪ {0} with standard <

2. (15 points) Compare and contrast:

a) Mathematical vs. transfinite induction

b) Successor vs. limit cases

c) Induction vs. recursion principles

 Part B: Technical Proofs (40 points)

3. (20 points) Use transfinite induction to prove:

a) Every ordinal α has the property that all β < α are transitive sets

b) The rank function is well-defined on all sets

c) Vα ⊆ Vβ whenever α < β

d) Every well-ordered set is isomorphic to exactly one ordinal number

4. (20 points) For ordinal arithmetic:

a) Prove α + 0 = α for all ordinals α

b) Prove (α + β) + γ = α + (β + γ)

c) Show that ordinal addition is not generally commutative

d) Prove that if α < β then α + γ < β + γ

 Part C: Applications (30 points)

5. (15 points) Consider this two-player game:

- Start with any ordinal α

- Players alternate subtracting smaller ordinals

- First player who can't move loses

a) Show this game must end

b) For which starting ordinals does first player have winning strategy?

c) Use transfinite induction to prove your answer

6. (15 points) In a hierarchical organization:

- Each position except top has unique supervisor

- No infinite chains of supervision

- Information flows up the chain

Prove using transfinite induction that:

a) Information from any position reaches the top

b) The number of steps is bounded by some ordinal

c) This bound is minimal

 Extra Credit (10 points)

7. Show that transfinite induction is equivalent to the well-ordering principle. That is, prove that if transfinite induction holds on a totally ordered set, then that set must be well-ordered.

 Answer Key: Transfinite Induction

 Part A: Basic Understanding (30 points)

1. Well-ordering Analysis (15 points)

a) Real numbers:

- NOT well-ordered

- {x : x > 0} has no least element

- Counterexample to well-ordering

b) Integer sequences:

- NOT well-ordered

- Consider decreasing sequence: (...,-2,-1,0), (...,-3,-2,-1), ...

- Has no least element

c) {1/n : n ∈ ℕ} ∪ {0}:

- IS well-ordered

- Every non-empty subset has least element

- 0 is lower bound, any non-empty subset of fractions has largest denominator

2. Comparison Analysis (15 points)

a) Mathematical vs. Transfinite:

- Math: Uses successor function

- Transfinite: Uses all predecessors

- Math: Two-step process

- Transfinite: One universal principle

b) Successor vs. Limit:

- Successor: Immediate predecessor exists

- Limit: No immediate predecessor

- Successor: Like natural numbers

- Limit: New infinite phenomenon

c) Induction vs. Recursion:

- Induction: Proves properties

- Recursion: Defines functions

- Induction: Verification tool

- Recursion: Construction tool

 Part B: Technical Proofs (40 points)

3. Proof Analysis (20 points)

a) Transitivity proof:

'''

Let α be least ordinal where some β < α isn't transitive

For γ < β < α:

If x ∈ y ∈ β then x ∈ β by transitivity of predecessors

Contradicts minimality

'''

b) Rank function:

'''

For any set x:

Assume rank defined for all elements of x

sup{rank(y) + 1 : y ∈ x} exists

Therefore rank(x) well-defined

'''

c) Vα inclusion:

'''

Use induction on β

For successor: Obvious from definition

For limit: Use inductive hypothesis

'''

d) Ordinal isomorphism:

'''

Construct isomorphism inductively

Use minimality of ordinals

Show uniqueness by induction

'''

4. Ordinal Arithmetic (20 points)

a) α + 0 = α:

'''

Immediate from definition

Base case of recursion

'''

b) Associativity:

'''

Induction on γ

Successor case: Use definition

Limit case: Use sup property

'''

c) Non-commutative example:

'''

1 + ω = ω

ω + 1 = ω + 1 > ω

'''

d) Monotonicity:

'''

Induction on γ

Use definition of addition

Apply inductive hypothesis

'''

 Part C: Applications (30 points)

5. Game Analysis (15 points)

a) Game termination:

'''

Ordinals well-ordered

No infinite descending chains

Must reach 0

'''

b) Winning strategy:

'''

First player wins if starting ordinal successor

Second player wins if limit or 0

'''

c) Strategy proof:

'''

Induction on starting ordinal

Consider possible moves

Apply inductive hypothesis

'''

6. Organization Analysis (15 points)

a) Information flow:

'''

Use induction on rank in hierarchy

Base case: Top position

Inductive step: Use supervisor property

'''

b) Bound existence:

'''

Rank function well-defined

Use transfinite induction

Show bound is ordinal

'''

c) Minimality:

'''

Construct example requiring full height

Use induction to show necessity

'''

 Extra Credit (10 points)

7. Equivalence Proof

Key steps:

1. Assume transfinite induction

2. Suppose not well-ordered

3. Take non-empty set with no least element

4. Define P(x) as "all y<x has least element"

5. Show P holds by transfinite induction

6. Derive contradiction

Detailed proof:

'''

Let S be totally ordered

Assume transfinite induction holds on S

Suppose A ⊆ S has no least element

Let P(x) be "every non-empty B ⊆ S with all elements < x has least element"

Show P(x) holds for all x

Contradicts assumption about A

Therefore S well-ordered

'''

 Lecture: Serial Order and Mathematical Structure

 1. Basic Concepts of Order

 Definition of a Series

A series is a pair <K,R> where:

- K is a class of objects (the domain)

- R is an ordering relation on K

- R has specific formal properties (discussed below)

 Essential Properties of Order Relations

A relation R on a domain K is an ordering relation if:

1. Asymmetry: 

 - If xRy then not(yRx)

 - Example: If 2 < 3, then not(3 < 2)

 - Prevents circular ordering

2. Transitivity:

 - If xRy and yRz, then xRz

 - Example: If 2 < 3 and 3 < 4, then 2 < 4

 - Ensures consistency

3. Connection:

 - If x≠y, then either xRy or yRx

 - Example: For any distinct real numbers, one is less than the other

 - Creates linear structure

 2. Types of Order

 Strict Ordering

Requirements:

1. Members of K connected under R

2. R asymmetrical for K's members

3. R transitive for K's members

Example: Natural Numbers

- K = {natural numbers}

- R = "less than" (<)

- Forms <ℕ,<>

 Partial Ordering

Requirements:

1. R asymmetrical and transitive

2. K's members not necessarily connected

Example: Set Inclusion

- K = {sets}

- R = "proper subset of" (⊂)

- Some sets incomparable

 3. Mathematical Examples

 The Natural Number Series <ℕ,<>

Properties:

1. Discrete ordering

2. Has minimal element

3. No maximal element

4. Each element has unique successor

 The Rational Number Series <ℚ,<>

Properties:

1. Dense ordering (between any two elements exists another)

2. No minimal/maximal elements

3. No gaps (but not complete)

 The Real Number Series <ℝ,<>

Properties:

1. Dense ordering

2. Complete (every bounded set has least upper bound)

3. No minimal/maximal elements

4. Connected topology

 4. Important Distinctions

 Strict vs. Non-strict Ordering

1. Strict ordering (<):

 - Irreflexive (x < x never holds)

 - Asymmetric

 - Transitive

2. Non-strict ordering (≤):

 - Reflexive (x ≤ x always holds)

 - Antisymmetric

 - Transitive

 Total vs. Partial Ordering

1. Total ordering:

 - All elements comparable

 - Example: Real numbers under <

2. Partial ordering:

 - Some elements incomparable

 - Example: Sets under ⊂

 5. Properties of Different Orders

 Density

Definition: Between any x,y where xRy, exists z where xRz and zRy

Examples:

1. Rationals are dense

2. Reals are dense

3. Integers are not dense

 Completeness

Definition: Every bounded set has a least upper bound

Examples:

1. Reals are complete

2. Rationals are not complete

3. Naturals are not complete

 Discreteness

Definition: Every element (except possibly first/last) has immediate predecessor/successor

Examples:

1. Integers are discrete

2. Rationals are not discrete

3. Reals are not discrete

 6. Applications

 Mathematical Structures

1. Number Systems:

 - Natural numbers: Discrete ordering

 - Rationals: Dense ordering

 - Reals: Complete ordering

2. Set Theory:

 - Subset relation: Partial ordering

 - Cardinal numbers: Total ordering

 - Ordinal numbers: Well-ordering

 Real-world Applications

1. Time Sequences:

 - Events ordered by temporal precedence

 - Demonstrates transitivity

 - May be dense or discrete

2. Hierarchical Structures:

 - Organizational charts

 - Taxonomic classifications

 - Family trees

 Homework Assignment: Serial Order

 Part A: Basic Understanding (30 points)

1. (15 points) For each relation below, determine if it forms a strict ordering and explain why or why not:

 a) "is taller than" on the set of people

 b) "is a proper subset of" on the power set of {1,2,3}

 c) "is an ancestor of" on a family tree

2. (15 points) Compare and contrast:

 a) Dense vs. discrete orderings

 b) Complete vs. incomplete orderings

 c) Total vs. partial orderings

 Part B: Technical Analysis (40 points)

3. (20 points) Let <K,R> be an ordering where K = {1,2,3,4,5} and R = "less than". For this structure:

 a) List all pairs in R

 b) Prove it satisfies asymmetry

 c) Prove it satisfies transitivity

 d) Show it is a total ordering

4. (20 points) Consider the rational numbers between 0 and 1:

 a) Prove this set is dense

 b) Prove this set is not complete

 c) Show this set can be put in one-to-one correspondence with all rational numbers

 d) Explain why this set has the same "size" as ℚ but different order properties

 Part C: Applications (30 points)

5. (15 points) Analyze these real-world ordering situations:

 a) Military ranks

 b) Academic prerequisites

 c) Temperature measurements

 For each, identify the type of ordering and explain its properties.

6. (15 points) Consider the "divisibility" relation on natural numbers (a|b means "a divides b"):

 a) Show this is a partial order

 b) Draw the Hasse diagram for numbers 1 through 12

 c) Find all maximal and minimal elements

 Extra Credit (10 points)

7. The rationals are countable but dense, while the reals are uncountable and dense. Explain how this is possible and what it tells us about the relationship between density and cardinality.

 Answer Key: Serial Order

 Part A: Basic Understanding (30 points)

1. Relations Analysis (15 points)

a) "is taller than":

- Asymmetric: ✓ (if A taller than B, B not taller than A)

- Transitive: ✓ (if A taller than B and B taller than C, A taller than C)

- Connected: ✗ (two people can be same height)

Therefore: Not a strict total ordering, but is a strict partial ordering

b) "proper subset":

- Asymmetric: ✓ (if A⊂B, then not B⊂A)

- Transitive: ✓ (if A⊂B and B⊂C, then A⊂C)

- Connected: ✗ (some sets incomparable)

Therefore: Strict partial ordering

c) "ancestor of":

- Asymmetric: ✓ (if A ancestor of B, B not ancestor of A)

- Transitive: ✓ (if A ancestor of B and B of C, A ancestor of C)

- Connected: ✗ (siblings incomparable)

Therefore: Strict partial ordering

2. Comparison Analysis (15 points)

a) Dense vs. Discrete:

- Dense: Between any two elements exists another (ℚ)

- Discrete: Elements have immediate successors (ℤ)

- Cannot be both

b) Complete vs. Incomplete:

- Complete: Every bounded set has lub (ℝ)

- Incomplete: Some bounded sets lack lub (ℚ)

- Completeness stronger than density

c) Total vs. Partial:

- Total: All elements comparable

- Partial: Some elements incomparable

- Total implies partial

 Part B: Technical Analysis (40 points)

3. Finite Ordering Analysis (20 points)

a) R = {(1,2), (1,3), (1,4), (1,5), (2,3), (2,4), (2,5), (3,4), (3,5), (4,5)}

b) Asymmetry proof:

- For any (a,b) ∈ R, a < b

- Therefore b ≮ a

- Thus (b,a) ∉ R

c) Transitivity proof:

- If (a,b) ∈ R and (b,c) ∈ R

- Then a < b and b < c

- Therefore a < c

- Thus (a,c) ∈ R

d) Total ordering:

- For any x,y ∈ K where x≠y

- Either x < y or y < x

- All elements comparable

4. Rational Analysis (20 points)

a) Density proof:

For any p/q, r/s ∈ ℚ∩[0,1] where p/q < r/s:

- Let m = (p/q + r/s)/2

- Then p/q < m < r/s

- m ∈ ℚ∩[0,1]

b) Incompleteness proof:

Consider S = {x ∈ ℚ : x² < 2}∩[0,1]

- S bounded above by 1

- No rational least upper bound

- √2 would be lub but irrational

c) Bijection construction:

f(x) = x/(1-x) maps (0,1) to (0,∞)

Compose with standard ℚ⁺ to ℚ bijection

d) Order vs. Cardinality:

- Same cardinality (countable)

- Different order type

- Shows independence of these properties

 Part C: Applications (30 points)

5. Real-world Orders (15 points)

a) Military ranks:

- Discrete total ordering

- Has minimal element

- Has maximal element

- Finite set

b) Academic prerequisites:

- Partial ordering

- Some courses incomparable

- No cycles allowed

- Directed acyclic graph

c) Temperature measurements:

- Dense total ordering

- No minimal/maximal elements

- Complete (in ℝ)

- Continuous scale

6. Divisibility Analysis (15 points)

a) Partial order proof:

- Reflexive: n|n

- Antisymmetric: if a|b and b|a then a=b

- Transitive: if a|b and b|c then a|c

b) Hasse diagram: [diagram showing divisibility relations]

c) Elements:

- Minimal: {1}

- Maximal: {12}

- Multiple chains possible

 Extra Credit (10 points)

7. Density vs. Cardinality

Key points:

1. Density is order property

2. Cardinality is size property

3. No necessary connection

4. ℚ countable because can enumerate

5. Density creates "visual illusion" of continuity

6. Real completion fills actual gaps

7. Shows limitation of intuition

Additional insights:

- Construction method for ℚ

- Cantor's diagonal for ℝ

- Topological vs. cardinal properties

- Role in analysis

 Lecture: Higher-Order Relations and Similarity Among Relations

 1. Isomorphic Orderings: A Foundational Example

Let's begin with a concrete illustration of structural similarity between apparently different series.

 Case Study: Two Different Series

Consider these two seemingly distinct series:

Series 1 (S₁):

- Domain: Whole numbers from 1 to 100

- Relation: "is one less than"

- Notation: <K, R>

Series 2 (S₂):

- Domain: Even numbers from 200 to 400

- Relation: "is two less than"

- Notation: <K*, R*>

 Structural Analysis

Despite different domains and relations, both series have identical structure:

1. Both have 50 links in a chain

2. Both have unique first/last elements

3. Both preserve same ordering relationships

4. Both generate same pattern of connections

This reveals a deeper truth: seemingly different mathematical structures can be fundamentally identical.

 2. The Concept of Isomorphism

 Formal Definition

Two orderings <K,R> and <K*,R*> are isomorphic if there exists a mapping f such that:

1. f maps K onto K* one-to-one

2. For any x,y in K: xRy if and only if f(x)R*f(y)

 Key Properties

1. Preservation of Structure:

 - Order-preserving bijection

 - Maintains all relationships

 - Preserves "shape" of ordering

2. Equivalence Relation:

 - Reflexive: Every ordering isomorphic to itself

 - Symmetric: If A ≅ B then B ≅ A

 - Transitive: If A ≅ B and B ≅ C then A ≅ C

 3. Ordinal Numbers

 Definition

An ordinal number is the class of all orderings isomorphic to a given ordering.

 Properties

1. For Finite Sets:

 - All orderings of n elements are isomorphic

 - Ordinal determined solely by size

 - Simple correlation with cardinals

2. For Infinite Sets:

 - Multiple non-isomorphic orderings possible

 - Same cardinality can have different ordinals

 - Order type matters fundamentally

 Example: Omega and Beyond

1. ω (first infinite ordinal):

 - Natural numbers in standard order

 - <ℕ, <> generates 1,2,3,...

2. ω+1:

 - Natural numbers plus one extra element

 - 1,2,3,...,a

3. ω×2:

 - Two copies of natural numbers

 - 1,2,3,...,a₁,a₂,a₃,...

 4. Higher-Order Relations

 Definition

Relations between relations or between structures of relations

 Types of Higher-Order Relations

1. "Is more dense than":

 - Compares ordering density

 - Example: ℚ more dense than ℤ

2. "Is a suborder of":

 - Structural containment

 - Preserves original ordering

3. "Is order-embeddable in":

 - Weaker than isomorphism

 - Preserves structure in one direction

 Formal Treatment

For relations R and S:

'''

R ≤ S ↔ ∃f: dom(R) → dom(S):

∀x,y ∈ dom(R): xRy → f(x)Sf(y)

'''

 5. Applications of Structural Similarity

 Mathematical Structures

1. Number Systems:

 - ℤ ≅ 2ℤ (integers and even integers)

 - [0,1] ≅ [0,2] (different intervals)

 - ℚ⁺ ≅ ℚ (positive rationals and all rationals)

2. Geometric Objects:

 - Similar triangles

 - Scaled figures

 - Congruent shapes

 Abstract Applications

1. Pattern Recognition:

 - Identifying similar structures

 - Abstracting common features

 - Recognizing invariants

2. Classification:

 - Grouping by structure

 - Identifying essential properties

 - Creating taxonomies

 6. Practical Implications

 Mathematical Practice

1. Simplification:

 - Reduce complex structures to simpler ones

 - Transfer proofs between isomorphic structures

 - Unify apparently different cases

2. Generalization:

 - Identify common patterns

 - Abstract essential features

 - Develop general theories

 Applied Mathematics

1. Physics:

 - Symmetry groups

 - Conservation laws

 - Structural invariants

2. Computer Science:

 - Data structure equivalence

 - Algorithm analysis

 - Type theory

 Homework Assignment: Higher-Order Relations

 Part A: Basic Understanding (30 points)

1. (15 points) For each pair of orderings, determine if they are isomorphic. If yes, provide the isomorphism; if no, explain why not:

 a) <ℤ⁺, <> and <2ℤ⁺, <>

 b) <[0,1], <> and <[0,2], <>

 c) <ℕ, <> and <ℕ ∪ {a}, <> where a > all natural numbers

2. (15 points) Compare and contrast:

 a) Isomorphism vs. embedding

 b) Finite vs. infinite ordinal numbers

 c) Order type vs. cardinality

 Part B: Technical Analysis (40 points)

3. (20 points) Consider these three orderings:

 A = <{1,2,3,4}, <>

 B = <{a,b,c,d}, R> where R = {(a,b),(b,c),(c,d)}

 C = <{w,x,y,z}, S> where S = {(w,x),(x,y),(y,z),(w,y),(x,z)}

 a) Are any pairs isomorphic?

 b) For any isomorphic pairs, give the isomorphism

 c) For non-isomorphic pairs, explain why

 d) Which have the same order type?

4. (20 points) Prove or disprove:

 a) Every countable dense linear ordering without endpoints is isomorphic to ℚ

 b) If A ≅ B and B ≅ C then A ≅ C

 c) An ordering cannot be isomorphic to a proper initial segment of itself

 d) Every finite linear ordering is isomorphic to an initial segment of ℕ

 Part C: Applications (30 points)

5. (15 points) For each structure, identify its order type and explain its significance:

 a) The integers with standard ordering

 b) The rationals with standard ordering

 c) ℕ ∪ {∞} where ∞ greater than all natural numbers

6. (15 points) Consider these real-world structures:

 a) A company's organizational chart

 b) A family tree

 c) A timeline of historical events

 For each, identify the relevant order type and explain how structural similarity could be useful in analysis.

 Extra Credit (10 points)

7. Cantor proved that any countable dense linear ordering without endpoints is isomorphic to the rational numbers. Explain the significance of this result and sketch how such a proof might work.

 Answer Key: Higher-Order Relations

 Part A: Basic Understanding (30 points)

1. Isomorphism Analysis (15 points)

a) <ℤ⁺, <> and <2ℤ⁺, <>

- ISOMORPHIC

- f(n) = 2n provides isomorphism

- Preserves all order relations

- Bijective mapping

b) <[0,1], <> and <[0,2], <>

- ISOMORPHIC

- f(x) = 2x provides isomorphism

- Preserves order and density

- Maintains completeness

c) <ℕ, <> and <ℕ ∪ {a}, <>

- NOT ISOMORPHIC

- Second has maximal element

- First doesn't

- Different order types (ω vs. ω+1)

2. Comparisons (15 points)

a) Isomorphism vs. embedding:

- Isomorphism bidirectional

- Embedding one-directional

- Isomorphism preserves all structure

- Embedding preserves only some structure

b) Finite vs. infinite ordinals:

- Finite determined by size

- Infinite have multiple types

- Finite well-understood

- Infinite more complex

c) Order type vs. cardinality:

- Order type includes structure

- Cardinality only size

- Same cardinality different order types

- Order type more refined

 Part B: Technical Analysis (40 points)

3. Ordering Analysis (20 points)

a) Isomorphism analysis:

- A and B isomorphic

- Neither isomorphic to C

- C has additional relations

b) A ≅ B via:

f(1) = a

f(2) = b

f(3) = c

f(4) = d

c) Non-isomorphic because:

- C has different structure

- More relations than A or B

- Different transitivity properties

d) Order types:

- A and B same type (4 elements linearly ordered)

- C different type (different structure)

4. Proofs/Disproofs (20 points)

a) True:

- Cantor's back-and-forth method

- Constructs isomorphism

- Uses countability and density

b) True:

- Let f: A → B, g: B → C be isomorphisms

- g∘f: A → C is isomorphism

- Preserves all properties

c) True for well-orderings:

- Initial segment strictly smaller

- Would contradict well-ordering

- Impossible for same type

d) True:

- Map to first n natural numbers

- Preserves order

- Unique up to isomorphism

 Part C: Applications (30 points)

5. Order Type Analysis (15 points)

a) Integers:

- Type ω* + ω

- Unbounded both directions

- Discrete ordering

b) Rationals:

- Dense countable ordering

- No endpoints

- Unique up to isomorphism

c) ℕ ∪ {∞}:

- Type ω + 1

- One point compactification

- Has maximal element

6. Real-world Analysis (15 points)

a) Organizational chart:

- Finite partial order

- Multiple incomparable elements

- Hierarchical structure

b) Family tree:

- Tree ordering

- Branching structure

- Multiple generations

c) Timeline:

- Linear order

- Dense or discrete

- May be bounded or unbounded

 Extra Credit (10 points)

7. Cantor's Theorem

Key points:

1. Shows uniqueness of ℚ structure

2. Uses back-and-forth construction

3. Exploits countability

4. Shows power of isomorphism

5. Demonstrates structural characterization

Proof sketch:

- List elements of both orderings

- Build isomorphism inductively

- Maintain order at each step

- Use density to fill gaps

- Complete by countability

Significance:

- Characterizes countable dense orders

- Shows structural uniqueness

- Fundamental to model theory

- Basis for other results

Additional insights:

- Role of countability

- Importance of density

- Power of back-and-forth

- Connection to completeness

 Lecture: Practical Applications of Isomorphism

 1. Understanding Isomorphism Through Real-World Examples

 Definition Revisited

An isomorphism is a structure-preserving bijective mapping between two systems.

Key insight: The systems can be radically different in appearance while sharing identical structural relationships.

 Everyday Example: Language Translation

Consider English and Spanish number words:

'''

English: one, two, three, four, five

Spanish: uno, dos, tres, cuatro, cinco

'''

Isomorphic because:

1. One-to-one correspondence between terms

2. Preserves order relations ("two" > "one" maps to "dos" > "uno")

3. Preserves arithmetic operations ("two + three = five" maps to "dos + tres = cinco")

 2. Sound and Electricity: A Physical Isomorphism

 The Transformation Chain

1. Sound waves (air pressure variations)

2. Mechanical vibrations (microphone diaphragm)

3. Electrical signals (varying voltage)

4. Digital data (binary representation)

5. Back to electrical, mechanical, and sound waves

 Structure Preservation

1. Amplitude maps to:

 - Air pressure intensity

 - Voltage level

 - Binary value magnitude

2. Frequency maps to:

 - Wave oscillations

 - Signal cycles

 - Digital sampling rate

3. Pattern maps to:

 - Waveform shape

 - Signal modulation

 - Data sequence

This is why we can recover the original sound!

 3. Relative Isomorphism: Context Matters

 Example: Number Systems Under Different Operations

Consider sets A = {0,1} and B = {T,F}:

Isomorphic under:

- Boolean operations (AND, OR, NOT)

- Can map 0↔F, 1↔T

- Preserves logical structure

Not isomorphic under:

- Arithmetic operations (+, ×)

- No way to preserve both operations

- Different algebraic structure

 Another Example: Vector Spaces

R² and C:

- Isomorphic as vector spaces over R (both 2-dimensional)

- Not isomorphic as fields (C has √-1, R² doesn't)

 4. Computer Science Applications

 Programming Language Translation

Compiler operation:

1. Source code (high-level language)

2. Abstract syntax tree (structural representation)

3. Machine code (executable instructions)

Preserves:

- Program logic

- Control flow

- Data relationships

 Data Structure Transformations

Array ↔ Linked List:

- Same sequential structure

- Different physical implementation

- Operations map between representations

 5. Biological Isomorphisms

 Analogous Structures

1. Bird Wing ↔ Bat Wing:

 - Different genetic origin

 - Same functional structure

 - Isomorphic as flight mechanisms

2. Eye Structures Across Species:

 - Different physical implementations

 - Same functional organization

 - Isomorphic as visual processors

 6. Social and Economic Isomorphisms

 Market Systems

Different markets can be isomorphic:

- Stock market ↔ Cryptocurrency market

- Labor market ↔ Goods market

- Supply/demand structures preserved

 Social Networks

Structural equivalence:

- Online networks ↔ Physical communities

- Professional networks ↔ Social hierarchies

- Communication patterns preserved

 Homework Assignment: Practical Isomorphisms

 Part A: Identifying Isomorphisms (30 points)

1. (15 points) For each pair, determine if they are isomorphic with respect to the given property. If yes, describe the isomorphism; if no, explain why not:

 a) Musical notes and color frequencies (with respect to wave properties)

 b) Temperature scales (Celsius and Fahrenheit)

 c) Roman and Arabic numerals (as number systems)

2. (15 points) Consider a simple traffic light system and a three-state computer process (running, paused, stopped). Are they isomorphic? Analyze in detail.

 Part B: Relative Isomorphism (40 points)

3. (20 points) Consider the sets:

 A = {0,1,2}

 B = {rock, paper, scissors}

 Are they isomorphic under:

 a) Ordering relations

 b) Cyclic relations (rock beats scissors, etc.)

 c) Counting properties

 d) Group operations

4. (20 points) Consider digital images and text descriptions:

 a) Can they be isomorphic? Under what conditions?

 b) What structural features might be preserved?

 c) What aspects necessarily get lost?

 d) How does this relate to AI image generation?

 Part C: Applications (30 points)

5. (15 points) Analyze the structural similarities between:

 a) A family tree and a computer file system

 b) A subway map and an electrical circuit

 c) A recipe and a computer program

6. (15 points) Consider the process of translation between languages:

 a) What aspects can be preserved (are isomorphic)?

 b) What aspects cannot be preserved (fail isomorphism)?

 c) How does this relate to machine translation?

 Extra Credit (10 points)

7. Design a system for converting music into visual patterns that preserves as much musical structure as possible. Explain what features would be preserved and what would be lost.

 Answer Key: Practical Isomorphisms

 Part A: Identifying Isomorphisms (30 points)

1. Property Analysis (15 points)

a) Musical notes and color frequencies:

- PARTIALLY ISOMORPHIC

- Wave frequency structure preserved

- Intensity mappings possible

- But human perception not isomorphic

- Different sensory processing systems

b) Temperature scales:

- ISOMORPHIC

- Linear transformation: F = 1.8C + 32

- Preserves ordering

- Preserves interval ratios

- Complete structural preservation

c) Roman/Arabic numerals:

- ISOMORPHIC under:

 * Value representation

 * Ordering relations

 * Basic arithmetic

- NOT ISOMORPHIC under:

 * Algorithmic operations

 * Positional notation structure

2. Traffic Light Analysis (15 points)

ISOMORPHIC because:

- Three distinct states

- Sequential transitions

- Cyclic structure

- Similar control function

Mapping:

- Green ↔ Running

- Yellow ↔ Paused

- Red ↔ Stopped

Preserved structure:

- State transitions

- Temporal sequence

- Safety constraints

- Control patterns

 Part B: Relative Isomorphism (40 points)

3. Set Analysis (20 points)

a) Ordering relations:

- NOT ISOMORPHIC

- Natural order in A

- No natural order in B

b) Cyclic relations:

- ISOMORPHIC

- 0 beats 2 ↔ rock beats scissors

- 1 beats 0 ↔ paper beats rock

- 2 beats 1 ↔ scissors beats paper

c) Counting properties:

- ISOMORPHIC

- Same cardinality

- One-to-one correspondence

- Enumeration possible

d) Group operations:

- ISOMORPHIC under modulo 3

- NOT ISOMORPHIC under standard addition

4. Digital Images/Text (20 points)

a) Isomorphic conditions:

- Limited domain

- Well-defined features

- Structured representation

b) Preserved features:

- Object relationships

- Spatial arrangement

- Basic attributes

c) Lost aspects:

- Exact visual details

- Subtle nuances

- Contextual meaning

d) AI implications:

- Neural network mappings

- Feature preservation

- Semantic relationships

 Part C: Applications (30 points)

5. Structural Analysis (15 points)

a) Family tree/File system:

- Hierarchical structure

- Parent-child relationships

- Branching patterns

- Inheritance properties

b) Subway map/Circuit:

- Network topology

- Flow patterns

- Connection points

- System constraints

c) Recipe/Program:

- Sequential steps

- Input/output relationships

- Conditional branches

- Resource management

6. Language Translation (15 points)

a) Preserved aspects:

- Basic meaning

- Logical structure

- Information content

- Reference relationships

b) Lost aspects:

- Cultural connotations

- Sound patterns

- Word play

- Stylistic nuances

c) Machine translation:

- Statistical patterns

- Structural mappings

- Semantic preservation

- Context challenges

 Extra Credit (10 points)

7. Music Visualization System

Strong answer includes:

Preserved features:

1. Temporal structure (time → space)

2. Pitch relationships (frequency → position)

3. Intensity (volume → brightness)

4. Harmony (chord → color combinations)

5. Rhythm (temporal → spatial patterns)

Lost features:

1. Timbre complexity

2. Emotional resonance

3. Cultural context

4. Performance nuance

Implementation:

1. Frequency analysis

2. Pattern mapping

3. Visual synthesis

4. Interactive display

Key considerations:

1. Human perception

2. Information density

3. Aesthetic coherence

4. Interface design

 Lecture: The Construction of Rational and Real Numbers

 1. From Counting to Continuity

 The Foundational Challenge

How do we get from discrete counting numbers to continuous real numbers? The path involves:

1. Understanding signed integers as relations between natural numbers

2. Constructing rationals as equivalence classes

3. Building reals through either Dedekind cuts or Cauchy sequences

 Key Definitions

1. +n is the relation that m+n bears to m

2. -n is the relation that n bears to m-n

3. p/q is the relation that x bears to y when xq=yp

4. A real number is (per Russell) the class of all rationals less than it

 2. Signed Integers: A Relational Approach

 Core Insight

Consider what "-3" really means:

- It's the relation borne by 4 to 7

- Or by 1 to 4

- Or generally, by n to n+3

 Formal Construction

For any natural numbers a and b:

1. +a is the relation that (m+a) bears to m

2. -a is the relation that m bears to (m+a)

3. These are equivalence classes of ordered pairs

 Operations Reexamined

Two distinct kinds of addition:

1. Cardinal addition ("5+3=8")

 - Operation on cardinal numbers

 - Direct counting

2. Integer addition ("-3+8=5")

 - Operation on relations between cardinals

 - More abstract structure

 3. Rational Numbers: Relations Between Integers

 Basic Construction

Definition: p/q is the relation that holds between numbers x and y when xq=yp

 Key Properties

1. Well-defined:

 - Independent of representation

 - 2/4 same as 1/2

 - All equivalent fractions identify same rational

2. Ordering naturally emerges:

 - p/q < m/n if and only if pn < mq

 - Preserves intuitive number line structure

3. Operations:

 - Addition: (p/q) + (m/n) = (pn+mq)/qn

 - Multiplication: (p/q) × (m/n) = (pm)/(qn)

 The Density Property

Between any two distinct rationals exists another rational:

- For p/q < m/n, consider (p+m)/(q+n)

- Always lies between original numbers

- Leads to infinite divisibility

 4. Real Numbers: Bridging the Gaps

 The Problem of √2

Classic proof of irrationality:

1. Assume √2 = p/q in lowest terms

2. Then p² = 2q²

3. p must be even

4. Leads to contradiction

Implications:

- Rationals have "holes"

- Need completion of number system

- Motivates construction of reals

 Russell's Construction

Define real number as class of all rationals less than it:

1. Every rational defines a real number

2. Some reals (like √2) aren't defined by any rational

3. Natural ordering: r < s if class for r ⊂ class for s

 Alternative: Cauchy Sequences

A fundamentally different approach:

1. Consider sequences that "should" converge

2. Define reals as equivalence classes of these sequences

3. Example: 1, 1.4, 1.41, 1.414, ... approaching √2

 5. Comparing the Constructions

 Dedekind Cuts (Russell's Approach)

Advantages:

1. Static, set-theoretic view

2. Clear ordering properties

3. Intuitive connection to number line

Limitations:

1. Less computational

2. Harder to see convergence

3. More set theory required

 Cauchy Sequences

Advantages:

1. Dynamic, process-oriented

2. Natural for computation

3. Connects to analysis

Limitations:

1. Less intuitive

2. Requires equivalence classes

3. More machinery needed

 Isomorphism Between Approaches

Key insight: Both constructions yield isomorphic structures:

1. Can translate between them

2. Same mathematical properties

3. Different conceptual frameworks

 6. Philosophical Implications

 Nature of Mathematical Objects

1. Numbers as relations vs. objects

2. Role of construction vs. axiomatization

3. Different but equivalent approaches

 Ontological Questions

1. What makes these constructions valid?

2. Why are different approaches equivalent?

3. What is the "real" nature of real numbers?

 Homework Assignment: Rational and Real Numbers

 Part A: Understanding Constructions (30 points)

1. (15 points) Compare and contrast the following pairs:

 a) Natural number addition vs. integer addition

 b) Rationals as fractions vs. rationals as relations

 c) Dedekind cuts vs. Cauchy sequences

2. (15 points) For each construction below, identify what structural properties are preserved and what new properties emerge:

 a) From naturals to integers

 b) From integers to rationals

 c) From rationals to reals

 Part B: Technical Analysis (40 points)

3. (20 points) Consider these rational number constructions:

 a) Show that 2/6 = 1/3 using the relational definition

 b) Prove that between any rational numbers p/q and r/s exists another rational

 c) Construct a bijection between ℤ and ℚ⁺ (positive rationals)

 d) Show that ℚ is countable

4. (20 points) For real numbers:

 a) Give the Dedekind cut defining √2

 b) Construct a Cauchy sequence converging to √2

 c) Prove these definitions yield the same number

 d) Show that this construction yields a unique real number

 Part C: Applications and Implications (30 points)

5. (15 points) Analyze these statements:

 a) "The square root of 2 exists"

 b) "There are numbers between 0 and 1"

 c) "The real numbers are continuous"

 What do they mean under different constructions?

6. (15 points) Consider physical measurement:

 a) Why are rationals sufficient for counting but not for measurement?

 b) How do real numbers relate to physical continuity?

 c) What role does infinity play in these constructions?

 Extra Credit (10 points)

7. Cantor showed the real numbers are uncountable. Explain how this relates to the different constructions of real numbers we've studied. How does each construction illuminate this fact?

 Answer Key: Rational and Real Numbers

 Part A: Understanding Constructions (30 points)

1. Comparison Analysis (15 points)

a) Natural vs. Integer Addition:

- Natural: Direct counting operation

- Integer: Operation on relations

- Different conceptual frameworks

- Same formal properties

b) Rationals Fractions vs. Relations:

- Fractions: Intuitive pairs

- Relations: Formal equivalence classes

- Same mathematical structure

- Different cognitive approach

c) Dedekind vs. Cauchy:

- Dedekind: Static, set-based

- Cauchy: Dynamic, sequence-based

- Isomorphic results

- Different conceptual frameworks

2. Properties Analysis (15 points)

a) Naturals to Integers:

Preserved:

- Ordering

- Addition structure

- Multiplication structure

New:

- Subtraction always possible

- Negative elements

- Additive inverses

b) Integers to Rationals:

Preserved:

- Ordering

- Algebraic operations

New:

- Division (except by 0)

- Density

- Multiplicative inverses

c) Rationals to Reals:

Preserved:

- Density

- Field operations

New:

- Completeness

- Continuity

- Limit points

 Part B: Technical Analysis (40 points)

3. Rational Constructions (20 points)

a) 2/6 = 1/3 proof:

'''

xq = yp means:

x·6 = y·2 for 2/6

x·3 = y·1 for 1/3

These define same relation

'''

b) Between rationals proof:

'''

For p/q < r/s:

Let m = (p+r)/(q+s)

Then p/q < m < r/s

'''

c) ℤ to ℚ⁺ bijection:

'''

f(n) maps to:

p/q where n = 2ᵃ·3ᵇ

p = 2ᵃ

q = 3ᵇ

'''

d) ℚ countability:

'''

Map (p,q) to natural via pairing function

Skip pairs where gcd(p,q) ≠ 1

'''

4. Real Number Analysis (20 points)

a) √2 Dedekind cut:

'''

{r ∈ ℚ | r < 0 or r² < 2}

'''

b) √2 Cauchy sequence:

'''

1, 1.4, 1.41, 1.414, ...

Where aₙ truncates decimal expansion

'''

c) Equivalence proof:

'''

Show sequence converges to cut boundary

Use ε-δ definition

'''

d) Uniqueness proof:

'''

Show any other sequence/cut yields different number

Use order properties

'''

 Part C: Applications (30 points)

5. Statement Analysis (15 points)

a) "√2 exists":

- Dedekind: Cut exists

- Cauchy: Sequence converges

- Both: Well-defined object

b) "Numbers between 0 and 1":

- Dedekind: Proper cuts

- Cauchy: Convergent sequences

- Both: Uncountably many

c) "Reals continuous":

- Dedekind: No gaps in cuts

- Cauchy: All limits exist

- Both: Completeness

6. Physical Measurement (15 points)

a) Rationals inadequate because:

- Can't represent all lengths

- Missing limit points

- Incomplete for measurement

b) Real-physical connection:

- Mathematical idealization

- Perfect continuity

- Measurement approximation

c) Infinity roles:

- Potential vs. actual

- Completion process

- Limit concepts

 Extra Credit (10 points)

7. Uncountability and Constructions

Key points:

1. Dedekind approach:

- Uncountable cuts

- Power set connection

- Set-theoretic size

2. Cauchy approach:

- Uncountable sequences

- Diagonal argument

- Completeness relation

3. Common features:

- Continuity requirement

- Lack of enumeration

- Transcendental existence

Deeper insights:

- Nature of infinity

- Constructive vs. existential

- Different but equivalent views

 Lecture: Infinite Cardinal Numbers

 1. Reflexive Classes: Understanding Infinity

 Definition and Basic Properties

A class K is reflexive if it can be put into one-to-one correspondence with a proper part of itself.

Key insight: This self-mirroring property defines infinity.

Example: Natural Numbers

- Can be mapped one-to-one with even numbers:

 '''

 1 → 2

 2 → 4

 3 → 6

 ...

 '''

- Also with squares:

 '''

 1 → 1

 2 → 4

 3 → 9

 ...

 '''

- Even with primes (though less obviously)

 Formal Definition

K is reflexive if and only if:

'''

∃f: K → K such that:

1. f is injective (one-to-one)

2. range(f) ⊊ K (proper subset)

'''

 2. The Power-Set Theorem and the Transfinite Hierarchy

 Cantor's Theorem

Statement: For any cardinal n: n < 2ⁿ (the cardinality of the power set)

Proof:

1. Let K be any class, assume function F maps K onto P(K)

2. Define S* = {x ∈ K | x ∉ F(x)}

3. S* must be assigned to some y ∈ K by F

4. Then y ∈ S* ↔ y ∉ S* (contradiction)

 The Transfinite Hierarchy

This generates an endless sequence of ever-larger infinities:

'''

ℵ₀ < 2^ℵ₀ < 2^(2^ℵ₀) < 2^(2^(2^ℵ₀)) < ...

'''

 3. Cardinal Arithmetic

 Addition of Transfinite Numbers

Basic rules:

1. ℵ₀ + 1 = ℵ₀

2. ℵ₀ + n = ℵ₀ (for finite n)

3. ℵ₀ + ℵ₀ = ℵ₀

Proof example for ℵ₀ + ℵ₀ = ℵ₀:

Map natural numbers to pairs (n,0) and (n,1):

'''

1 → (1,0)

2 → (1,1)

3 → (2,0)

4 → (2,1)

...

'''

 Multiplication

Basic properties:

1. ℵ₀ × 2 = ℵ₀

2. ℵ₀ × n = ℵ₀ (for finite n)

3. ℵ₀ × ℵ₀ = ℵ₀

Example: ℵ₀ × 2

Consider pairs {<A,1>, <A,2>, <B,1>, <B,2>, ...}

Can be reordered into countable sequence

 Cardinal Exponentiation

Properties:

1. 2^ℵ₀ = c (the continuum)

2. κ^ℵ₀ ≥ 2^ℵ₀ for infinite κ

3. (2^ℵ₀)^ℵ₀ = 2^(ℵ₀·ℵ₀) = 2^ℵ₀

 4. Size Comparisons

 Countable vs. Uncountable

1. Rational Numbers (Countable):

- Can be enumerated using Cantor's pairing function

- Shows |ℚ| = ℵ₀

2. Real Numbers (Uncountable):

- Cantor's diagonal argument shows |ℝ| > ℵ₀

- In fact, |ℝ| = 2^ℵ₀

 The Continuum Hypothesis

Statement (CH): There is no cardinal κ with ℵ₀ < κ < 2^ℵ₀

Key facts:

- Independent of ZFC (Gödel, Cohen)

- Equivalent to 2^ℵ₀ = ℵ₁

- Neither provable nor disprovable in standard set theory

 5. Special Properties of Cardinal Arithmetic

 Absorption Properties

For infinite cardinals:

1. κ + κ = κ

2. κ × κ = κ

3. κ < κ^κ

 Subtraction and Division

Peculiarities:

1. ℵ₀ - ℵ₀ is indeterminate

2. Could equal any finite number

3. Could equal ℵ₀ itself

Examples:

1. Remove evens from naturals: ℵ₀ - ℵ₀ = ℵ₀

2. Remove all but finite set: ℵ₀ - ℵ₀ = n (finite)

 6. Applications and Implications

 Mathematical Applications

1. Analysis:

- Cardinality of function spaces

- Dimension theory

- Measure theory

2. Topology:

- Size of topological spaces

- Compactness

- Separation axioms

 Philosophical Implications

1. Nature of Infinity:

- Different sizes of infinity

- Non-intuitive arithmetic

- Hierarchy of infinities

2. Foundational Questions:

- Role of Choice axiom

- Independence results

- Nature of mathematical existence

 Homework Assignment: Infinite Cardinals

 Part A: Basic Concepts (30 points)

1. (15 points) For each set, determine if it is countable or uncountable. Prove your answer:

 a) Set of all finite subsets of ℕ

 b) Set of all infinite sequences of 0s and 1s

 c) Set of all polynomials with rational coefficients

2. (15 points) Prove or disprove:

 a) Every infinite set contains a countable subset

 b) The union of countably many countable sets is countable

 c) The power set of a countable set is uncountable

 Part B: Cardinal Arithmetic (40 points)

3. (20 points) Prove:

 a) ℵ₀ + ℵ₀ = ℵ₀

 b) ℵ₀ × ℵ₀ = ℵ₀

 c) 2^ℵ₀ > ℵ₀

 d) |ℚ| = ℵ₀

4. (20 points) For each statement, prove or find a counterexample:

 a) If A and B are infinite sets, |A| + |B| = |A| × |B|

 b) For any infinite cardinal κ, κ + 1 = κ

 c) If |A| = |B|, then |P(A)| = |P(B)|

 d) If A ⊆ B and |A| = |B|, then A = B

 Part C: Applications (30 points)

5. (15 points) Answer with proof:

 a) Can ℝ be written as countable union of countable sets?

 b) Is the set of continuous functions f:ℝ→ℝ countable?

 c) Does there exist a bijection between [0,1] and [0,2]?

6. (15 points) Assuming the Continuum Hypothesis:

 a) List all infinite cardinal numbers κ satisfying ℵ₀ ≤ κ ≤ 2^2^ℵ₀

 b) What is the cardinality of the set of all functions f:ℝ→ℝ?

 c) Can there exist a set A with |ℕ| < |A| < |P(ℕ)|?

 Extra Credit (10 points)

7. Show that any infinite set must be reflexive (can be put in one-to-one correspondence with a proper subset of itself).

 Answer Key: Infinite Cardinals

 Part A: Basic Concepts (30 points)

1. Cardinality Analysis (15 points)

a) Finite subsets of ℕ:

'''

COUNTABLE

Proof:

- Each finite subset can be encoded as finite sequence

- Use Cantor's pairing function

- Enumerate all possibilities

'''

b) Infinite 0-1 sequences:

'''

UNCOUNTABLE

Proof:

- Equivalent to P(ℕ)

- Apply Cantor's diagonal argument

'''

c) Polynomials with rational coefficients:

'''

COUNTABLE

Proof:

- Each polynomial determined by finite sequence of rationals

- ℚ is countable

- Finite sequences of countable set are countable

'''

2. Proofs/Disproofs (15 points)

a) TRUE:

'''

- Take element a₁

- Take a₂ ≠ a₁

- Continue inductively

- Forms countable subset

'''

b) TRUE for finite unions:

'''

- Can enumerate each set

- Use diagonal method to enumerate union

- Key: finite case only

'''

c) TRUE:

'''

- Use Cantor's theorem

- |P(A)| > |A| when A countable

- Therefore P(A) uncountable

'''

 Part B: Cardinal Arithmetic (40 points)

3. Key Proofs (20 points)

a) ℵ₀ + ℵ₀ = ℵ₀:

'''

f(n) = 2n for first set

f(n) = 2n+1 for second set

Bijection to ℕ

'''

b) ℵ₀ × ℵ₀ = ℵ₀:

'''

Use Cantor pairing function:

π(m,n) = ((m+n)(m+n+1))/2 + m

'''

c) 2^ℵ₀ > ℵ₀:

'''

Cantor's diagonal argument

Assume enumeration, construct new sequence

'''

d) |ℚ| = ℵ₀:

'''

Represent as pairs of integers

Use pairing function

Skip reducible fractions

'''

4. Analysis (20 points)

a) TRUE for infinite cardinals:

'''

max(|A|,|B|) = |A| + |B| = |A| × |B|

'''

b) TRUE:

'''

Bijection with proper subset

Using reflexivity property

'''

c) TRUE:

'''

|A| = |B| implies bijection f

P(A) ≅ P(B) via f[X] mapping

'''

d) FALSE:

'''

Counterexample:

A = ℕ, B = ℕ ∪ {a}

'''

 Part C: Applications (30 points)

5. Analysis with Proofs (15 points)

a) NO:

'''

Assume ℝ = ∪ₙAₙ with |Aₙ| ≤ ℵ₀

Then |ℝ| ≤ ℵ₀ × ℵ₀ = ℵ₀

Contradicts uncountability

'''

b) NO:

'''

|C(ℝ,ℝ)| = 2^(2^ℵ₀)

Uncountable

'''

c) YES:

'''

f(x) = 2x provides bijection

Both have cardinality c

'''

6. CH Analysis (15 points)

a) Cardinals under CH:

'''

ℵ₀, ℵ₁(=2^ℵ₀), ℵ₂(=2^ℵ₁)

'''

b) Functions ℝ→ℝ:

'''

|ℝ^ℝ| = 2^c = 2^2^ℵ₀ = ℵ₂

'''

c) NO:

'''

Under CH, no cardinal between ℵ₀ and 2^ℵ₀

'''

 Extra Credit (10 points)

7. Infinite Set Reflexivity

Proof outline:

1. Let S be infinite set

2. Choose a₁ ∈ S

3. S\{a₁} still infinite

4. Choose a₂ from remainder

5. Continue process

6. Define f(aₙ) = aₙ₊₁

7. f maps S to proper subset

8. f is injective by construction

Key insights:

1. Infinite set never exhausted

2. Selection process continues

3. Natural ordering emerges

4. Demonstrates Dedekind's definition

Extended implications:

1. Characterizes infinity

2. Links to natural numbers

3. Foundation for cardinals

4. Connects to ordinals

 Lecture: Ordinal Numbers and Series

 1. The Nature of Ordinal Numbers

 Basic Definition 

An ordinal number characterizes the order-type of a well-ordered set. Unlike cardinal numbers which measure only size, ordinals capture both size and structure.

 Key Insight

Consider three collections:

1. Natural numbers: {1, 2, 3, ...}

2. Even numbers: {2, 4, 6, ...}

3. Natural numbers plus ω: {1, 2, 3, ..., ω}

Though (1) and (2) have the same cardinality (ℵ₀), they are isomorphic as ordered sets. However, (3) has the same cardinality but a fundamentally different order structure - it has a last element.

 Formal Definition

An ordinal α is a transitive set that is well-ordered by ∈:

- x ∈ α implies x ⊆ α (transitivity)

- For any non-empty X ⊆ α, X has a least element under ∈

 2. Construction of Ordinals

 Finite Ordinals

Start with empty set:

0 = ∅

1 = {0} = {∅}

2 = {0,1} = {∅, {∅}}

3 = {0,1,2} = {∅, {∅}, {∅, {∅}}}

 The First Infinite Ordinal

ω = {0,1,2,3,...}

- First ordinal with infinitely many predecessors

- Smallest infinite ordinal

- Type of natural numbers under standard ordering

 Beyond ω

ω+1 = ω ∪ {ω}

ω+2 = (ω+1) ∪ {ω+1}

...

ω×2 = type of two copies of natural numbers

ω² = type of ω copies of ω

 3. Arithmetic of Ordinals

 Addition

Basic principle: Order of addition matters

Example: 1 + ω = ω but ω + 1 > ω

Rules:

1. α + 0 = α

2. α + (β+1) = (α + β) + 1

3. α + λ = sup{α + β : β < λ} for limit λ

 Multiplication

Not commutative:

2 × ω = ω but ω × 2 > ω

Rules:

1. α × 0 = 0

2. α × (β+1) = (α × β) + α

3. α × λ = sup{α × β : β < λ} for limit λ

 Exponentiation

Even less well-behaved:

2ω ≠ ω2

Rules follow similar pattern using suprema at limits.

 4. Well-Ordered Sets

 Definition

A set S with ordering < is well-ordered if every non-empty subset has a least element.

 Key Properties

1. No infinite descending sequences

2. Induction applies

3. Every element except first has immediate predecessor

4. Not every element has immediate successor (consider ω)

 Importance

1. Enables transfinite induction

2. Allows ordinal assignment

3. Foundation for set theory

 5. Infinite Series

 Definition

For ordinal-indexed sequence {aᵢ}, sum:

Σᵢ<α aᵢ = sup{Σᵢ<β aᵢ : β < α}

 Example: ω-series

Consider series: 1 + 1/2 + 1/4 + 1/8 + ...

- Each finite partial sum < 2

- Series has limit 2

- Well-defined despite infinite terms

 Divergent Series

Series 1 + 1 + 1 + ...

- Each finite partial sum finite

- But limit "equals" ω

- Shows need for ordinal arithmetic

 6. Applications

 Set Theory

1. Foundation for transfinite induction

2. Construction of hierarchies

3. Cardinal arithmetic

 Mathematical Logic

1. Proof theory

2. Ordinal analysis

3. Independence results

 Computer Science

1. Program termination

2. Complexity theory

3. Database theory

Study Questions:

1. How do ordinals differ from cardinals?

2. Why isn't ordinal arithmetic commutative?

3. What makes well-ordering important?

4. How do infinite series work with ordinals?

 Homework Assignment: Ordinal Numbers and Series

 Part A: Basic Concepts (30 points)

1. (15 points) For each ordinal expression, determine if true or false:

 a) ω + 1 = 1 + ω

 b) ω × 2 = 2 × ω

 c) (ω + ω) + ω = ω + (ω + ω)

2. (15 points) Consider these ordered sets. Which are well-ordered?

 a) Integers with standard <

 b) {1/n : n ∈ ℕ} ∪ {0} with standard <

 c) Reals in [0,1] with standard <

 Part B: Technical Analysis (40 points)

3. (20 points) Prove:

 a) Every well-ordered set is isomorphic to unique ordinal

 b) For ordinals α,β: α < β iff α ∈ β

 c) Sum of two countable ordinals is countable

 d) If α is ordinal, α ∪ {α} is ordinal

4. (20 points) Calculate:

 a) ω + (ω × 2)

 b) (ω + 1) × 2

 c) ω^ω

 d) Show these are all different

 Part C: Applications (30 points)

5. (15 points) For each program termination proof:

 a) Assign appropriate ordinal to measure progress

 b) Prove decreases at each step

 c) Conclude termination

'''python

def f(n,m):

 while n > 0:

 n = n - 1

 m = 2*m

 return m

'''

'''python

def g(x,y):

 while x > 0 and y > 0:

 if x > y:

 x = x - y

 else:

 y = y - x

 return x + y

'''

6. (15 points) Consider transfinite series:

 a) Show Σᵢ<ω 1/2ⁱ converges

 b) Find sum of Σᵢ<ω 1

 c) Explain why Σᵢ<ω²1 > ω

 Extra Credit (10 points)

7. Prove that every countable well-ordered set has order-type < ω₁ (first uncountable ordinal).

 Answer Key: Ordinal Numbers and Series

 Part A: Basic Concepts (30 points)

1. True/False Analysis (15 points)

a) ω + 1 = 1 + ω

FALSE

- ω + 1 has last element

- 1 + ω = ω has no last element

b) ω × 2 = 2 × ω

FALSE

- ω × 2 type of two copies of ω

- 2 × ω = ω has no gaps

c) (ω + ω) + ω = ω + (ω + ω)

TRUE

- Both equal ω × 3

- Association irrelevant here

2. Well-Ordering Analysis (15 points)

a) Integers with standard <

NOT well-ordered

- {..., -2, -1, 0, 1, 2, ...}

- No least element

b) {1/n : n ∈ ℕ} ∪ {0} with standard <

IS well-ordered

- 0 is least element

- Each subset has least element

- Decreasing sequence terminates

c) Reals in [0,1]

NOT well-ordered

- (0,1) has no least element

- Denseness prevents well-ordering

 Part B: Technical Analysis (40 points)

3. Proofs (20 points)

a) Well-ordered set isomorphism

'''

Let S be well-ordered

Define f recursively:

- Map least element to least ordinal

- Continue transfinitely

- Process must terminate

- Result unique by construction

'''

b) α < β iff α ∈ β

'''

Forward: Use transfinite induction

Reverse: Use well-ordering

Show contradiction if false

'''

c) Countable ordinals sum

'''

Use order-preserving map

Construct explicit bijection

Show countability preserved

'''

d) α ∪ {α} is ordinal

'''

Check transitivity

Verify well-ordering

Use α's properties

'''

4. Calculations (20 points)

a) ω + (ω × 2) = ω × 3

'''

ω + ω = ω × 2

Add another ω

Gets ω × 3

'''

b) (ω + 1) × 2 = ω × 2 + 2

'''

Distribute

Use non-commutativity

Count copies carefully

'''

c) ω^ω = sup{ω, ω², ω³, ...}

'''

Use definition

Show proper supremum

Verify ordinal properties

'''

d) Difference proof:

'''

Compare order types

Use fundamental sequences

Show non-isomorphism

'''

 Part C: Applications (30 points)

5. Program Analysis (15 points)

First program:

'''

Ordinal: ω

Measure: Current value of n

Decreases by 1 each iteration

Must terminate

'''

Second program:

'''

Ordinal: ω × 2

Measure: x + y

Decreases each iteration

Strictly decreasing sequence

'''

6. Series Analysis (15 points)

a) Σᵢ<ω 1/2ⁱ convergence

'''

Finite bound exists (2)

Standard convergence applies

Limit exists

'''

b) Σᵢ<ω 1 = ω

'''

Each term adds 1

No finite bound

Sum is ω

'''

c) Σᵢ<ω²1 > ω

'''

ω terms of ω terms

Each block sums to ω

Total exceeds ω

'''

 Extra Credit (10 points)

7. Countable Well-Ordering Proof

Key steps:

1. Let S be countable well-ordered

2. Enumerate S = {s₁, s₂, ...}

3. Define f: S → ω₁ recursively

4. Show f preserves order

5. Range must be bounded below ω₁

6. Therefore order-type < ω₁

Detailed proof:

'''

Use enumeration to build order-preserving map

Show map must be bounded

Contradiction if not

Use countability crucially

'''

 Lecture: Limits and Continuity - A Logical Analysis

 1. The Nature of Limits

 The Basic Insight

Consider motion: When we say an object's velocity at time t is v, what exactly do we mean? Not that distance/time = v for any actual time interval, but rather:

For any degree of precision ε, there exists a time interval δ around t where:

- The average velocity over any subinterval

- Differs from v by less than ε

 Formal Definition

For function f(x), limit L as x approaches a means:

'''

∀ε>0 ∃δ>0: |x-a|<δ → |f(x)-L|<ε

'''

Key aspects:

1. No mention of reaching limit

2. About arbitrarily close approach

3. Order of quantifiers crucial

 2. Different Types of Limits

 One-sided Limits

Left-hand limit:

'''

∀ε>0 ∃δ>0: (a-δ<x<a) → |f(x)-L|<ε

'''

Right-hand limit:

'''

∀ε>0 ∃δ>0: (a<x<a+δ) → |f(x)-L|<ε

'''

 Infinite Limits

'''

∀M>0 ∃δ>0: 0<|x-a|<δ → f(x)>M

'''

 Limits at Infinity

'''

∀ε>0 ∃N>0: x>N → |f(x)-L|<ε

'''

 3. Continuity

 Point Continuity

Function f continuous at a means:

1. f(a) exists

2. lim(x→a) f(x) exists

3. f(a) = lim(x→a) f(x)

 Function Continuity

Function f continuous on interval I means:

1. Continuous at each point in I

2. At endpoints, appropriate one-sided continuity

3. No "jumps" or "gaps"

 Types of Discontinuity

1. Removable Discontinuity

- Limit exists

- Different from function value

- Example: sin(x)/x at x=0

2. Jump Discontinuity

- Left and right limits exist

- But are different

- Example: step function

3. Essential Discontinuity

- Limit doesn't exist

- Example: 1/x at x=0

 4. Logical Analysis of Continuity

 The ε-δ Definition

Continuity at a point a means:

'''

∀ε>0 ∃δ>0 ∀x: |x-a|<δ → |f(x)-f(a)|<ε

'''

 Logical Structure

1. Three quantifiers:

- Universal over precision (ε)

- Existential over neighborhood (δ)

- Universal over points (x)

2. Key implications:

- Order matters

- δ can depend on ε

- But not on x

 Alternative Formulation

Using neighborhoods:

'''

∀U∈N(f(a)) ∃V∈N(a): f[V]⊆U

'''

Where N(x) denotes neighborhood system at x.

 5. Properties of Continuous Functions

 Intermediate Value Theorem

If f continuous on [a,b]:

1. f(a) ≤ y ≤ f(b)

2. ∃c∈[a,b]: f(c)=y

Proof strategy:

1. Define S={x∈[a,b]: f(x)≤y}

2. Show S has supremum c

3. Prove f(c)=y using continuity

 Maximum Value Theorem

If f continuous on closed interval [a,b]:

1. f attains maximum value

2. f attains minimum value

Key insight:

- Completeness of reals crucial

- Closed interval necessary

- Continuity ensures no "jumps"

 6. Physical Applications

 Motion Analysis

1. Position function s(t):

- Continuous in normal motion

- Discontinuous in quantum "jumps"

2. Velocity v(t):

- Derivative of position

- May be discontinuous

- Example: bouncing ball

 Measurement

1. Continuous quantities:

- Temperature

- Pressure

- Distance

2. Discrete quantities:

- Particle counts

- Digital readings

- Quantum states

 The Continuum Hypothesis

1. Physical continuity:

- Observable measurements

- Always involves uncertainty

2. Mathematical continuity:

- Ideal abstraction

- Perfect precision

Study Questions:

1. Why are three quantifiers needed for continuity?

2. How does point continuity relate to function continuity?

3. What makes completeness crucial for extreme value theorem?

4. How do physical and mathematical continuity differ?

 Homework Assignment: Limits and Continuity

 Part A: Logical Analysis (30 points)

1. (15 points) For each statement, write formal ε-δ definition:

 a) lim(x→2) x² = 4

 b) f is continuous at x=1

 c) lim(x→∞) 1/x = 0

2. (15 points) Analyze quantifier structure in:

 a) Uniform continuity

 b) Sequential continuity

 c) Left-hand limits

 Part B: Proofs and Constructions (40 points)

3. (20 points) Prove:

 a) Sum of continuous functions is continuous

 b) Composition of continuous functions is continuous

 c) If f continuous on [a,b] and f(a)f(b)<0, then ∃c: f(c)=0

 d) Product of continuous functions is continuous

4. (20 points) Construct:

 a) Function continuous at exactly one point

 b) Function with essential discontinuity

 c) Function with countably many discontinuities

 d) Nowhere continuous function

 Part C: Applications (30 points)

5. (15 points) For physical system:

 a) Model temperature change with continuous function

 b) Justify continuity assumptions

 c) Analyze where continuity might fail

6. (15 points) For each sequence:

 a) Determine if it's Cauchy

 b) If convergent, find limit

 c) Relate to function continuity

Sequences:

1. an = n/(n+1)

2. an = sin(n)

3. an = (-1)ⁿ/n

 Extra Credit (10 points)

7. Prove that between any two continuous functions on [a,b], there exists a continuous function different from both (except possibly at countably many points).

 Answer Key: Limits and Continuity

 Part A: Logical Analysis (30 points)

1. ε-δ Definitions (15 points)

a) lim(x→2) x² = 4

'''

∀ε>0 ∃δ>0: |x-2|<δ → |x²-4|<ε

'''

b) f continuous at x=1

'''

∀ε>0 ∃δ>0 ∀x: |x-1|<δ → |f(x)-f(1)|<ε

'''

c) lim(x→∞) 1/x = 0

'''

∀ε>0 ∃N>0: x>N → |1/x|<ε

'''

2. Quantifier Analysis (15 points)

a) Uniform continuity:

'''

∀ε>0 ∃δ>0 ∀x,y: |x-y|<δ → |f(x)-f(y)|<ε

Single δ works for all points

'''

b) Sequential continuity:

'''

∀(xn→x) (f(xn)→f(x))

Hidden quantifiers in limits

'''

c) Left-hand limits:

'''

∀ε>0 ∃δ>0 ∀x: (a-δ<x<a) → |f(x)-L|<ε

Restricted domain for x

'''

 Part B: Proofs and Constructions (40 points)

3. Proofs (20 points)

a) Sum continuous:

'''

Let f,g continuous at a

For ε>0, get δ₁,δ₂ for f,g

Take δ=min(δ₁,δ₂)

|f(x)+g(x)-[f(a)+g(a)]| ≤ |f(x)-f(a)| + |g(x)-g(a)| < ε

'''

b) Composition continuous:

'''

Let g continuous at a, f at g(a)

For ε>0, get δ₁ for f

Get δ₂ for g using δ₁

Compose inequalities

'''

[Similar complete proofs for c) and d)]

4. Constructions (20 points)

a) Single point continuous:

'''

f(x) = { 0 if x=0

 { 1/x if x≠0

Continuous only at x=0

'''

[Similar constructions for b), c), d)]

 Part C: Applications (30 points)

5. Temperature Model (15 points)

a) Model:

'''

T(t) = T₀e⁻ᵏᵗ + Ta(1-e⁻ᵏᵗ)

T₀ initial temperature

Ta ambient temperature

k cooling constant

'''

b) Justification:

- Heat transfer continuous

- No instantaneous changes

- Molecular motion averages

c) Failures:

- Phase transitions

- External disturbances

- Measurement limitations

6. Sequence Analysis (15 points)

a) an = n/(n+1)

'''

Cauchy: Yes

Convergent: Yes

Limit: 1

Continuous function: x/(x+1)

'''

[Similar analysis for other sequences]

 Extra Credit (10 points)

7. Continuous Function Construction

Key steps:

1. Let f,g be continuous on [a,b]

2. Consider h(x)=(f(x)+g(x))/2

3. Modify at rationals using small continuous bumps

4. Show resulting function continuous

5. Prove it differs from f,g except countably often

Detailed construction:

'''

For each rational r, add φr(x)=ε/(1+(x-r)²)

Choose ε to maintain continuity

Use countability of rationals

Verify all properties

'''

The modified function provides explicit construction.

 Lecture: The Continuum Hypothesis - Foundations

 1. Introduction: Cantor's Revolutionary Question

In 1878, Georg Cantor posed a question that would reshape our understanding of infinity. After proving that the real numbers are uncountable, he naturally asked: Are there any infinite sets whose size lies strictly between that of the integers and that of the real numbers?

This seemingly straightforward question—now known as the Continuum Hypothesis (CH)—would prove to be one of the most profound and elusive problems in mathematics.

 The Formal Statement

CH can be stated precisely as:

2^ℵ₀ = ℵ₁

Or equivalently: There is no cardinal number κ such that ℵ₀ < κ < 2^ℵ₀

 2. The Building Blocks: Cardinals and Ordinals

Before delving deeper into CH, we must understand the fundamental concepts of cardinal and ordinal numbers.

 Cardinal Numbers

Cardinal numbers measure the "size" of sets. Two sets have the same cardinal number if there exists a one-to-one correspondence between them.

Key properties:

1. ℵ₀ (aleph-null): cardinal number of natural numbers

2. 2^ℵ₀: cardinal number of real numbers

3. For any cardinal κ, 2^κ > κ (Cantor's Theorem)

 Ordinal Numbers

Ordinal numbers capture not just size but order-type. An ordinal number represents the order-type of a well-ordered set.

Key concepts:

1. Finite ordinals: 0, 1, 2, ...

2. First infinite ordinal: ω

3. Beyond ω: ω+1, ω+2, ..., ω·2, ..., ω², ...

 The Connection

Every ordinal has an associated cardinal (its cardinality), but many different ordinals can have the same cardinal number. For example:

- |ω| = ℵ₀

- |ω + ω| = ℵ₀

- |ω²| = ℵ₀

 3. The Power Set Operation and Cardinal Arithmetic

 Power Sets

For any set A, its power set P(A) is the set of all subsets of A.

Key theorem (Cantor): For any set A:

|P(A)| = 2^|A|

Example:

- If |A| = n (finite), then |P(A)| = 2ⁿ

- If |A| = ℵ₀, then |P(A)| = 2^ℵ₀

 Cardinal Arithmetic

Basic operations:

1. Addition: κ + λ = max(κ,λ) for infinite cardinals

2. Multiplication: κ · λ = max(κ,λ) for infinite cardinals

3. Exponentiation: κ^λ more complex, central to CH

 4. The Challenge of CH

Why is CH so difficult? Several factors contribute:

 1. Size Gap

The gap between ℵ₀ and 2^ℵ₀ is vast. We're asking about an infinite collection of possible cardinal numbers.

 2. Incompleteness

As we'll see in later lectures, CH is independent of standard set theory (ZFC). This means we cannot prove or disprove it using standard methods.

 3. Intuition Failure

Our intuition about finite sets often fails with infinite sets. For example:

- Adding or multiplying infinite cardinals doesn't increase their size

- There are as many even numbers as natural numbers

- The rational numbers are countable but dense

 5. Initial Attempts and Insights

 Cantor's Work

Cantor spent years trying to prove CH. His attempts led to important developments:

1. The diagonal argument

2. Theory of ordinal numbers

3. Transfinite arithmetic

 Early Approaches

Various mathematicians attempted to:

1. Construct intermediate sets

2. Find contradictions

3. Develop new axioms

All these attempts failed, but for a profound reason we'll explore in subsequent lectures.

 6. Looking Ahead

In our next lectures, we'll explore:

1. Gödel's constructible universe L

2. The consistency proof of CH

3. Cohen's revolutionary forcing technique

4. The ultimate independence result

The story of CH teaches us fundamental lessons about:

1. The nature of mathematical truth

2. The limits of formal systems

3. The role of axioms in mathematics

Study Questions:

1. Why can't we simply "count" the number of real numbers?

2. What makes cardinal arithmetic different from ordinary arithmetic?

3. Why might there be (or not be) sets of intermediate cardinality?

4. How does CH relate to our understanding of infinity?

 Homework Assignment 1: Foundations of the Continuum Hypothesis

 Part A: Basic Concepts (30 points)

1. (15 points) For each statement, determine if it's true or false. Justify your answers:

 a) If κ is an infinite cardinal, then κ + κ = κ

 b) There exists a bijection between ℕ and ℚ

 c) The set of all countable ordinals has cardinality ℵ₁

2. (15 points) For each cardinal arithmetic expression, simplify and explain:

 a) ℵ₀ · ℵ₀

 b) ℵ₀ + 2^ℵ₀

 c) (2^ℵ₀)^ℵ₀

 Part B: Technical Analysis (40 points)

3. (20 points) Prove:

 a) There is no infinite cardinal κ such that ℵ₀ < κ < |ℝ| if and only if CH is true

 b) For any infinite cardinal κ, κ + 1 = κ

 c) |ℚ| = ℵ₀

 d) For any set A, |A| < |P(A)|

4. (20 points) For each set, determine its cardinality and prove your answer:

 a) The set of all finite subsets of ℕ

 b) The set of all continuous functions from ℝ to ℝ

 c) The set of all well-orderings of ℕ

 d) The set of all sequences of rational numbers

 Part C: Conceptual Questions (30 points)

5. (15 points) Explain:

 a) Why Cantor believed CH should be true

 b) The relationship between CH and the decimal representation of real numbers

 c) How CH relates to the topology of the real line

6. (15 points) Analyze these attempts to prove/disprove CH:

 a) Trying to construct a set of intermediate cardinality

 b) Using decimal representations

 c) Considering perfect sets

 Extra Credit (10 points)

7. Show that if CH is true, then every uncountable set of real numbers contains a perfect subset.

 Answer Key: Foundations of the Continuum Hypothesis

 Part A: Basic Concepts (30 points)

1. True/False Analysis (15 points)

a) If κ is an infinite cardinal, then κ + κ = κ

TRUE

'''

Proof:

- For infinite κ, can split set into two equal parts

- Each part same size as whole

- Bijection exists between κ and κ + κ

'''

b) There exists a bijection between ℕ and ℚ

TRUE

'''

Proof:

- Use Cantor's pairing function

- Map (p,q) to rational p/q

- Skip non-reduced fractions

- Gives explicit bijection

'''

c) The set of all countable ordinals has cardinality ℵ₁

TRUE

'''

Proof:

- Each countable ordinal well-orders ℵ₀

- Collection must be uncountable (Burali-Forti)

- Must be next cardinal after ℵ₀

'''

2. Cardinal Arithmetic (15 points)

a) ℵ₀ · ℵ₀ = ℵ₀

'''

By properties of infinite cardinals

Equal to max(ℵ₀,ℵ₀) = ℵ₀

'''

b) ℵ₀ + 2^ℵ₀ = 2^ℵ₀

'''

Larger cardinal absorbs smaller

2^ℵ₀ > ℵ₀, so result is 2^ℵ₀

'''

c) (2^ℵ₀)^ℵ₀ = 2^(ℵ₀ · ℵ₀) = 2^ℵ₀

'''

Use laws of cardinal exponentiation

ℵ₀ · ℵ₀ = ℵ₀

Therefore equals 2^ℵ₀

'''

 Part B: Technical Analysis (40 points)

3. Proofs (20 points)

a) CH equivalence:

'''

(→) If no such κ exists, then ℵ₁ ≥ 2^ℵ₀

 But ℵ₁ ≤ 2^ℵ₀ by Cantor

 Therefore ℵ₁ = 2^ℵ₀

(←) If CH true, then ℵ₁ = 2^ℵ₀

 Any κ between would contradict ℵ₁ definition

'''

b) κ + 1 = κ for infinite κ:

'''

Define bijection f:κ→κ+1

For successor ordinals, shift

For limit ordinals, use reserve point

Construct explicit bijection

'''

[Similar complete proofs for c) and d)]

4. Cardinality Analysis (20 points)

a) Finite subsets of ℕ:

'''

Countable union of finite sets

Each finite subset encoded finitely

Total is countable

Therefore ℵ₀

'''

[Similar analyses for b), c), d)]

 Part C: Conceptual Questions (30 points)

5. Historical/Conceptual Analysis (15 points)

a) Cantor's belief:

- Natural extension of counting

- Simplicity principle

- Constructive approach

- Historical context

b) Decimal representation:

- Real numbers as infinite sequences

- Countable digits

- Power set connection

- Diagonal argument relevance

c) Topological connection:

- Perfect set property

- Density considerations

- Completeness role

- Metric space structure

6. Proof Attempts Analysis (15 points)

a) Intermediate set construction:

- Why direct construction fails

- Cardinality barriers

- Absorbing properties

- Independence hints

[Similar analyses for b) and c)]

 Extra Credit (10 points)

7. Perfect Subset Proof

Key steps:

1. Assume CH true

2. Let X be uncountable set of reals

3. Construct perfect subset recursively:

 - Start with any point

 - Add limit points

 - Use CH to ensure size

4. Show result is perfect

5. Verify uncountability

Detailed construction:

'''

Use transfinite recursion

Build tree of intervals

Apply CH at each stage

Perfect set emerges naturally

'''

 Lecture: The Continuum Hypothesis - Gödel's Universe

 1. The Quest for Consistency

After decades of failed attempts to prove or disprove CH, Kurt Gödel made a breakthrough in 1938. Rather than settling CH directly, he showed something profound: If ZF set theory is consistent, then adding both AC and CH doesn't create inconsistency.

 The Strategy

Gödel's approach was revolutionary:

1. Construct a minimal model of set theory

2. Show this model satisfies ZFC

3. Prove CH holds in this model

4. Conclude CH is consistent with ZFC

 2. The Constructible Universe L

 Definition and Construction

L is built in stages, similar to the von Neumann hierarchy V but with a crucial difference: at each stage, we only add "definable" subsets.

The construction proceeds:

'''

L₀ = ∅

L₁ = {∅}

L₂ = definable subsets of L₁

...

Lₐ₊₁ = definable subsets of Lₐ

For limit λ: Lλ = ∪{Lₐ : a < λ}

Finally: L = ∪{Lₐ : a is an ordinal}

'''

 Definability

A set y is definable over structure M if there exists a formula φ(x) in the language of set theory such that:

y = {x ∈ M : M ⊨ φ(x)}

Key point: We only use formulas in the language of set theory, not arbitrary predicates.

 3. Properties of L

 Basic Properties

1. L is transitive:

 - If x ∈ y and y ∈ L, then x ∈ L

2. L contains all ordinals:

 - Every ordinal appears at some stage

3. L is minimal:

 - Smallest transitive model containing all ordinals

 - Satisfies ZFC

 The Axiom of Constructibility (V=L)

The statement "V=L" asserts that every set is constructible.

- Not part of standard ZFC

- Consistent with ZFC (Gödel)

- Very strong assumption

- Simplifies many problems

 4. Absoluteness

 Definition

A property P is absolute between M and N if:

M ⊨ P(x) ↔ N ⊨ P(x)

for all x in M ∩ N.

 Key Absolute Notions

1. Ordinal numbers

2. Finite sets

3. ω and arithmetic

4. Well-orderings

 Non-Absolute Notions

1. Power set operation

2. Uncountability

3. Arbitrary cardinal numbers

 5. Gödel's Proof Strategy

 Main Steps

1. Show L ⊨ ZFC

2. Prove L ⊨ GCH (Generalized Continuum Hypothesis)

3. Therefore L ⊨ CH

 The Key Insight

In L, sets are built minimally:

- Only "necessary" sets exist

- Power sets are as small as possible

- Results in CH being true

 6. The Global Well-Ordering

 Construction

In L, we can define a canonical well-ordering of all sets:

1. Order by level of appearance

2. Within levels, use definability complexity

3. Results in ∆₁ definable well-ordering

 Consequences

1. AC holds in L

2. GCH holds in L

3. Many other consequences:

 - ◊ (diamond principle)

 - □ (square principle)

 - Combinatorial principles

 7. Beyond Consistency

 Limitations

Gödel's result shows:

1. Can't disprove CH in ZFC

2. Can't prove ¬CH from large cardinals

3. Constructible universe is "minimal"

 Open Questions

1. Is V=L true?

2. Should we accept CH?

3. How to choose between alternative set theories?

 8. Looking Ahead

Next lecture will explore:

1. Cohen's forcing technique

2. Independence of CH

3. Boolean-valued models

4. The full independence result

Study Questions:

1. Why is minimality important in Gödel's construction?

2. How does definability restrict the universe?

3. Why does CH hold in L?

4. What makes some properties absolute?

 Homework Assignment 2: Gödel's Constructible Universe

 Part A: Basic Understanding (30 points)

1. (15 points) For each statement about L, determine if true or false. Justify:

 a) L ⊨ V=L

 b) Every ordinal in V is in L

 c) If x,y ∈ L then x ∩ y ∈ L

2. (15 points) Explain why:

 a) L is transitive

 b) L satisfies Replacement

 c) L is absolute for Δ₀ formulas

 Part B: Technical Analysis (40 points)

3. (20 points) Prove:

 a) If M ⊨ ZF and M is transitive, then ωM = ω

 b) The relation "x ∈ Ly" is Δ₁ definable

 c) L satisfies AC

 d) L ⊨ "Every uncountable cardinal is regular"

4. (20 points) Show that the following are absolute between L and V:

 a) "x is an ordinal"

 b) "f is a function from a to b"

 c) "R well-orders X"

 d) "κ is a cardinal"

 Part C: Conceptual Questions (30 points)

5. (15 points) Explain:

 a) Why Gödel's construction preserves ZFC axioms

 b) The role of definability in L

 c) Why L is minimal

6. (15 points) Analyze:

 a) The relationship between V=L and CH

 b) Why some properties must be non-absolute

 c) The philosophical implications of L

 Extra Credit (10 points)

7. Prove that if 0 does not exist, then V and L have the same cardinals.

 Answer Key: Gödel's Constructible Universe

 Part A: Basic Understanding (30 points)

1. True/False Analysis (15 points)

a) L ⊨ V=L

TRUE

'''

- By construction of L

- Every set in L is constructible

- L satisfies "every set is constructible"

'''

b) Every ordinal in V is in L

TRUE

'''

- Show by transfinite induction

- Each ordinal appears at its own level

- L contains all ordinals

'''

c) x,y ∈ L implies x ∩ y ∈ L

TRUE

'''

- Inter`
    },
    {
      id: "section-5",
      title: "Section 5",
      content: `section definable from x,y

- L closed under definable operations

- Appears at next level after x,y

'''

2. Explanations (15 points)

a) L transitive:

'''

- Show by induction on levels

- Each Lₐ transitive

- Union preserves transitivity

'''

b) Replacement in L:

'''

- Given definable function f

- Image appears at bounded level

- Use Replacement in V

'''

c) Δ₀ absoluteness:

'''

- Bounded quantifiers only

- L has all relevant witnesses

- Truth value preserved

'''

 Part B: Technical Analysis (40 points)

3. Proofs (20 points)

a) ωM = ω:

'''

- M transitive implies ∈M = ∈ ∩ M²

- Natural numbers absolute

- Therefore same ω

'''

b) "x ∈ Ly" is Δ₁:

'''

- Write explicit definition

- Use constructible hierarchy

- Show both Σ₁ and Π₁

'''

[Similar complete proofs for c) and d)]

4. Absoluteness Proofs (20 points)

a) "x is ordinal":

'''

- Δ₀ definition

- Uses only ∈

- Transitive closure preserved

'''

[Similar proofs for b), c), d)]

 Part C: Conceptual Questions (30 points)

5. Explanations (15 points)

a) ZFC preservation:

- Extensionality: by construction

- Foundation: inherited from V

- Replacement: by definability

- Power Set: restricted version

- Others similar

b) Definability role:

- Controls set formation

- Ensures minimality

- Preserves structure

- Allows well-ordering

c) Minimality of L:

- Only necessary sets

- Definable closure

- Minimal model

- Uniqueness properties

6. Analysis (15 points)

a) V=L and CH:

- V=L implies GCH

- Therefore implies CH

- Canonical well-ordering

- Power set control

[Similar analyses for b) and c)]

 Extra Credit (10 points)

7. 0 and Cardinals

Key steps:

1. Without 0, L-cardinals are real cardinals

2. Show cofinalities preserved

3. Use covering lemma

4. Conclude equality of cardinals

Detailed proof:

'''

- Use Jensen's covering lemma

- Show no new cardinals in V

- Use minimality of L

- Conclude cardinals same

'''

Additional insights:

- Role of large cardinals

- Covering properties

- Silver's theorem

- Relative constructibility

 Lecture: The Continuum Hypothesis - Cohen's Forcing

 1. The Revolutionary Insight

In 1963, Paul Cohen introduced forcing, a technique that would complete the CH story by showing it independent of ZFC. His key insight: we can systematically "add" new sets to a model of set theory while preserving desirable properties.

 The Basic Idea

Rather than working with minimal models like Gödel, Cohen showed how to:

1. Start with any model M of ZFC

2. "Force" the existence of new sets

3. Create larger model N ⊇ M

4. Control what is true in N

 2. Generic Sets and Forcing Conditions

 Partial Orders

A forcing notion is a partial order P = (P, ≤) where:

- p ≤ q means p is "stronger" than q

- p and q are "conditions"

- Conditions give partial information about generic set

Example: Adding a real number

'''

P = {finite partial functions from ω to {0,1}}

p ≤ q if p extends q

Each p approximates characteristic function

'''

 Generic Filters

A filter G ⊆ P is generic over M if:

1. Upward closed: p ∈ G, p ≤ q implies q ∈ G

2. Compatible elements: p,q ∈ G implies ∃r ≤ p,q: r ∈ G

3. Meets every dense D ⊆ P that's in M

Key fact: Generic filters exist (but not in M)

 3. The Forcing Relation ⊩

 Definition

p ⊩ φ means "p forces φ"

- p decides φ will be true in generic extension

- Definition by induction on complexity of φ

- Key tool for controlling truth in extension

 Basic Properties

1. Monotonicity:

 - If p ⊩ φ and q ≤ p then q ⊩ φ

2. Consistency:

 - Not both p ⊩ φ and p ⊩ ¬φ

3. Completeness:

 - For any p, φ exists q ≤ p deciding φ

 4. The Generic Extension M[G]

 Construction

Given generic G, build M[G]:

1. Start with names τ ∈ M

2. Interpret names using G

3. Take all sets definable from G

 Key Properties

1. M[G] ⊨ ZFC

2. G ∈ M[G] but G ∉ M

3. M and M[G] have same ordinals

4. Many properties preserved from M

 5. Cohen's Independence Proof

 Strategy

To show ¬CH consistent with ZFC:

1. Start with model M ⊨ ZFC

2. Add ℵ₂ many new reals

3. Preserve cardinals

4. Result: 2^ℵ₀ ≥ ℵ₂ in M[G]

 The Forcing Notion

P = {finite partial functions from ℵ₂ × ω to {0,1}}

- Each function approximates many reals

- Independence ensures new reals

- Size control preserves cardinals

 6. Technical Details

 Cardinal Preservation

Key lemma: P is ℵ₂-c.c. (chain condition)

- Any antichain has size < ℵ₂

- Therefore cardinals ≥ ℵ₂ preserved

- ℵ₁ preserved by countable closure

 Real Number Analysis

1. Each α < ℵ₂ gives new real rα

2. Different α give different reals

3. Old reals countable in M[G]

4. Therefore 2^ℵ₀ ≥ ℵ₂

 7. The Full Independence

 Combining Results

1. Gödel: Con(ZFC) → Con(ZFC + CH)

2. Cohen: Con(ZFC) → Con(ZFC + ¬CH)

3. Therefore CH independent of ZFC

 Implications

1. No solution purely in ZFC

2. Need new axioms or principles

3. Questions about "true" nature of infinity

 8. Looking Ahead

Next lecture explores:

1. Large cardinal axioms

2. Modern perspectives on CH

3. Alternative set theories

4. Future directions

Study Questions:

1. Why can't generic filters exist in ground model?

2. How does forcing preserve ZFC axioms?

3. Why does Cohen forcing preserve ℵ₁?

4. What makes forcing such a powerful technique?

 Homework Assignment 3: Cohen's Forcing

 Part A: Basic Concepts (30 points)

1. (15 points) For each statement about forcing, determine if true or false. Justify:

 a) Every condition can be extended to a generic filter

 b) Generic extensions preserve all cardinals

 c) p ⊩ φ implies φ true in all generic extensions containing p

2. (15 points) For Cohen forcing to add one real:

 a) Give three incompatible conditions

 b) Write a dense set

 c) Show the forcing is non-atomic

 Part B: Technical Analysis (40 points)

3. (20 points) Prove:

 a) Generic filters meet every dense set

 b) Forcing relation monotone

 c) Cohen forcing countably closed

 d) Two-step iteration equivalent to one-step

4. (20 points) Show that:

 a) Adding ℵ₁ Cohen reals preserves cardinals

 b) The new reals are independent

 c) Ground model reals countable in extension

 d) CH fails in extension

 Part C: Conceptual Questions (30 points)

5. (15 points) Explain:

 a) Why forcing preserves ZFC

 b) Role of density in forcing

 c) Why generics can't exist in ground model

6. (15 points) Compare:

 a) Cohen vs Gödel's methods

 b) Different ways to force ¬CH

 c) Absoluteness vs forcing

 Extra Credit (10 points)

7. Show that if κ is regular in M and P satisfies κ-c.c., then κ remains regular in M[G].

 Answer Key: Cohen's Forcing

 Part A: Basic Concepts (30 points)

1. True/False Analysis (15 points)

a) Every condition extends to generic:

FALSE

'''

- Generics must meet all dense sets

- Some conditions incompatible with some dense sets

- Example: inconsistent requirements

'''

b) Generic extensions preserve all cardinals:

FALSE

'''

- Depends on forcing notion

- Cohen forcing preserves specific cardinals

- Collapsing forcing changes cardinals

'''

c) p ⊩ φ implies φ true in all generic extensions with p:

TRUE

'''

- By definition of forcing relation

- Monotonicity of forcing

- Truth lemma

'''

2. Cohen Forcing Analysis (15 points)

a) Incompatible conditions:

'''

p₁ = {(0,0)}

p₂ = {(0,1)}

p₃ = {(1,0),(0,1)}

Incompatible as assign different values

'''

b) Dense set:

'''

D = {p : 0 ∈ dom(p)}

Show any condition extends to element of D

'''

c) Non-atomic:

'''

Split any condition two ways

Extend domain differently

Show incompatible extensions exist

'''

 Part B: Technical Analysis (40 points)

3. Key Proofs (20 points)

a) Generic meets dense sets:

'''

Let D dense, G generic

Use definition of generic

Show D must be met

Use compatibility

'''

b) Forcing relation monotone:

'''

Prove by induction on formulas

Base case: atomic formulas

Inductive step: logical operations

Use definition of forcing

'''

[Similar complete proofs for c) and d)]

4. Cohen Forcing Analysis (20 points)

a) Cardinal preservation:

'''

Show countable closure

Use chain condition

Apply preservation theorem

'''

[Similar analyses for b), c), d)]

 Part C: Conceptual Questions (30 points)

5. Explanations (15 points)

a) ZFC preservation:

- Power set by names

- Replacement by definability

- Other axioms similar

- Use forcing relation

b) Density role:

- Ensures enough information

- Forces required properties

- Controls extension

- Provides witnesses

c) No generics in ground:

- Would give all dense sets

- Contradiction with enumeration

- Uses Forcing Theorem

- Essential for new information

6. Comparisons (15 points)

a) Cohen vs Gödel:

- Different directions

- Complementary methods

- Technical complexity

- Philosophical implications

[Similar analyses for b) and c)]

 Extra Credit (10 points)

7. Regular Cardinal Preservation

Key steps:

1. Assume κ regular in M

2. Take potential cofinal sequence in M[G]

3. Use κ-c.c. to find shorter sequence

4. Contradiction with regularity

Detailed proof:

'''

- Let f: α → κ in M[G], α < κ

- Find nice names for f

- Use chain condition

- Show f not cofinal

'''

Additional insights:

- Role of chain condition

- Name analysis

- Preservation principles

- Cardinal characteristics

 Lecture: The Continuum Hypothesis - Modern Perspectives and Large Cardinals

 1. Beyond Independence

After Cohen's proof, mathematicians faced a profound question: If CH can't be settled in ZFC, what next? Three main approaches emerged:

1. Large Cardinal Axioms

2. Forcing Axioms

3. Inner Model Theory

Each offers different insights into the nature of the continuum problem.

 2. Large Cardinals

 The Hierarchy

Large cardinals form a natural hierarchy:

1. Inaccessible cardinals

2. Measurable cardinals

3. Woodin cardinals

4. Supercompact cardinals

5. Huge cardinals

Each stronger than the previous, each unprovable in ZFC.

 Key Properties

For cardinal κ:

1. Inaccessible:

 - Regular

 - Closed under power set

 - "Small" large cardinal

2. Measurable:

 - Admits non-trivial κ-complete ultrafilter

 - Much stronger

 - Incompatible with V=L

3. Woodin:

 - Technical definition involving elementary embeddings

 - Critical for determinacy

 - Natural stopping point

 3. Large Cardinals and CH

 Limitations

Theorem (Lévy-Solovay): Large cardinals can't settle CH

- If κ is large cardinal

- Forcing preserves κ

- Can force CH or ¬CH

 Positive Results

1. Large cardinals → Projective Determinacy

2. PD → regularity properties

3. Some impact on higher continuum function

 4. Forcing Axioms

 Martin's Axiom (MA)

Statement: For κ < 2^ℵ₀, any ccc partial order P and collection of κ dense sets has filter meeting all sets.

Properties:

1. Consistent with CH

2. Consistent with ¬CH

3. Natural generalization of Baire category

 Proper Forcing Axiom (PFA)

Stronger than MA:

1. Implies 2^ℵ₀ = ℵ₂

2. Settles many independent statements

3. Viewed as natural candidate for new axiom

 Martin's Maximum (MM)

Even stronger:

1. Maximal consistent forcing axiom

2. Implies PFA

3. Has strong consequences

 5. Inner Model Theory

 The Program

Goal: Build canonical inner models for large cardinals

1. Extend L to accommodate large cardinals

2. Preserve good properties of L

3. Hope for definite answer to CH

 Current State

1. Success up to Woodin cardinals

2. Technical obstacles beyond

3. Active research area

 6. Alternative Set Theories

 New Foundations (NF)

Quine's approach:

1. Different axiomatization

2. Type theory based

3. CH has different meaning

 Category Theory

Categorical foundation:

1. Sets as special categories

2. Different perspective on infinity

3. Alternative to ZFC

 7. Modern Perspectives

 Mathematical Naturalism

View that mathematical truth should be:

1. Intrinsically motivated

2. Part of coherent framework

3. Useful in practice

 Multiple Universes

Different valid set theories:

1. Multiverse view

2. Many legitimate universes

3. CH true in some, false in others

 Definite Position

Some argue CH has definite answer:

1. Need right axioms

2. Ultimate theory will settle it

3. Current axioms incomplete

 8. Future Directions

 Open Questions

1. Ultimate fate of CH

2. Role of new axioms

3. Nature of infinity

 Active Research

1. Inner model theory

2. Set-theoretic geology

3. Generic absoluteness

Study Questions:

1. Why can't large cardinals settle CH?

2. What makes forcing axioms natural?

3. Is there a "right" answer to CH?

4. How should we choose new axioms?

 Homework Assignment 4: Modern Perspectives on CH

 Part A: Large Cardinals (30 points)

1. (15 points) For each statement, determine if true or false. Justify:

 a) Every measurable cardinal is inaccessible

 b) Large cardinals can prove Con(ZFC)

 c) CH can hold above a supercompact cardinal

2. (15 points) Compare and contrast:

 a) Different types of large cardinals

 b) Forcing axioms vs large cardinals

 c) Inner model theory vs forcing

 Part B: Technical Analysis (40 points)

3. (20 points) Prove:

 a) MA(ℵ₁) + ¬CH is consistent

 b) PFA implies 2^ℵ₀ = ℵ₂

 c) Measurable cardinals are Mahlo

 d) Forcing axioms imply certain combinatorial principles

4. (20 points) Analyze these arguments for/against CH:

 a) Maximality principles

 b) Generic absoluteness

 c) Category-theoretic perspectives

 d) Inner model theory

 Part C: Philosophical Questions (30 points)

5. (15 points) Discuss:

 a) Mathematical naturalism and CH

 b) Multiple universe perspective

 c) Role of new axioms

6. (15 points) Evaluate:

 a) Different approaches to settling CH

 b) Criteria for accepting new axioms

 c) Future of set theory

 Extra Credit (10 points)

7. Research and explain how determinacy axioms relate to the continuum problem.

 Answer Key: Modern Perspectives on CH

 Part A: Large Cardinals (30 points)

1. True/False Analysis (15 points)

a) Every measurable cardinal inaccessible:

TRUE

'''

- Show closure under power set

- Use ultrafilter properties

- Prove regularity

'''

b) Large cardinals prove Con(ZFC):

TRUE

'''

- By Gödel's Second Incompleteness

- Stronger consistency strength

- Transcend ZFC

'''

c) CH above supercompact:

TRUE

'''

- Use Lévy-Solovay Theorem

- Forcing preserves supercompactness

- Local nature of CH

'''

2. Comparisons (15 points)

a) Large cardinal types:

'''

- Consistency strength hierarchy

- Different characterizations

- Historical development

- Technical requirements

'''

[Similar analyses for b) and c)]

 Part B: Technical Analysis (40 points)

3. Proofs (20 points)

a) MA(ℵ₁) + ¬CH consistency:

'''

- Start with CH model

- Iterate ccc forcing

- Preserve MA(ℵ₁)

- Add many reals

'''

b) PFA implies 2^ℵ₀ = ℵ₂:

'''

- Use proper forcing

- Show ℵ₂ lower bound

- Show ℵ₃ impossible

- Combine results

'''

[Similar proofs for c) and d)]

4. Argument Analysis (20 points)

a) Maximality principles:

'''

- Universe should be rich

- Maximum possible sets

- Forcing closure

- Philosophical basis

'''

[Similar analyses for b), c), d)]

 Part C: Philosophical Questions (30 points)

5. Discussion Topics (15 points)

a) Mathematical naturalism:

- Intrinsic motivation

- Mathematical practice

- Historical development

- Coherence requirements

b) Multiple universes:

- Different valid models

- Role of forcing

- Truth relativity

- Philosophical implications

c) New axioms:

- Selection criteria

- Evidence types

- Practical consequences

- Theoretical framework

6. Evaluations (15 points)

a) CH approaches:

- Large cardinals

- Forcing axioms

- Inner models

- Alternative theories

- Relative merits

[Similar evaluations for b) and c)]

 Extra Credit (10 points)

7. Determinacy and Continuum

Key points:

1. Projective Determinacy:

 - From large cardinals

 - Regular properties

 - Definable sets

2. Connection to CH:

 - Regularity properties

 - Perfect set property

 - Definable counterexamples

3. Technical aspects:

 - Woodin cardinals

 - Iteration theory

 - Generic absoluteness

4. Philosophical significance:

 - Natural theory

 - Intrinsic justification

 - Mathematical consequences

Detailed analysis:

'''

- Role of games

- Definability theory

- Large cardinal connection

- Set-theoretic geology

'''

Additional insights:

- Historical development

- Technical requirements

- Future prospects

- Philosophical implications

 Lecture: Axiom of Choice and Related Concepts

 1. The Many Faces of Choice

The Axiom of Choice (AC) is perhaps the most controversial yet widely used axiom of set theory. To understand its significance, let's start with a simple example.

Imagine you have three boxes containing colored balls:

Box 1: {red, blue, green}

Box 2: {yellow, purple}

Box 3: {orange, black, white}

If asked to pick one ball from each box, you could easily do so: perhaps choose red from Box 1, yellow from Box 2, and orange from Box 3. This selection process seems trivial - and indeed, for finite collections, it is.

But now imagine infinitely many boxes, each containing some colored balls. Can you still choose one ball from each box? Your intuition might suggest yes, but how would you describe your selection process? This is where AC becomes crucial.

 The Formal Statement

The Axiom of Choice states that for any collection of non-empty sets {Xᵢ : i ∈ I}, there exists a function f (called a choice function) such that f(i) ∈ Xᵢ for all i ∈ I.

Let's unpack this:

1. We have some index set I (could be infinite)

2. For each index i in I, we have a non-empty set Xᵢ

3. The function f makes one choice from each set

4. The choices are made simultaneously

 Why It's Non-Trivial

Consider this seemingly simple example: Let's try to choose a representative element from each non-empty subset of the real numbers. Even for this single case:

1. There are uncountably many such subsets

2. Many subsets lack any "natural" choice (like least element)

3. We can't write down an explicit rule that works for all subsets

 2. Equivalent Formulations

What makes AC fascinating is that it appears in many equivalent forms, each seemingly unrelated to the others. Let's examine these carefully.

 Zorn's Lemma

Suppose you have a partially ordered set (P, ≤) where every chain (linearly ordered subset) has an upper bound. Then P contains at least one maximal element.

To understand this, consider building a tower:

1. Start with any element

2. Keep adding larger elements

3. Continue as long as possible

4. Zorn says this process must terminate

Example: Consider the partially ordered set of subspaces of an infinite-dimensional vector space V, ordered by inclusion. Zorn's Lemma guarantees the existence of maximal proper subspaces.

 The Well-Ordering Principle

This states that every set can be well-ordered - that is, given a total order where every non-empty subset has a least element.

For finite sets, this is trivial. For ℕ, we use the natural ordering. But for ℝ? This gets tricky:

1. The usual ordering isn't a well-ordering

2. No explicit well-ordering of ℝ has ever been written down

3. AC guarantees one exists, but can't tell us what it is

 The Multiplicative Principle

Consider this practical question: You're buying an outfit and have infinitely many choices for each item - shirts, pants, shoes, etc. Can you be sure there's at least one complete outfit possible? This is essentially what the multiplicative principle addresses.

Formally, it states that the Cartesian product of any collection of non-empty sets is non-empty. For finite collections, this is obvious - just pick one element from each set. But for infinite collections, it's equivalent to the Axiom of Choice.

Example: Consider selecting a decimal expansion for every real number between 0 and 1:

- For 1/2, we could choose 0.5000...

- For 1/3, we could choose 0.3333...

- But for numbers like π - 3, multiple expansions exist (like 0.14159... and 0.14158999...)

- The multiplicative principle asserts we can consistently choose one expansion for every number

 Tychonoff's Theorem

This fundamental result in topology states that the product of any collection of compact topological spaces is compact. While this might sound technical, it's deeply connected to AC.

Consider an infinite product of closed intervals [0,1] × [0,1] × [0,1] × ...

- Each interval is compact

- Finite products are easily shown compact

- But the infinite case requires AC

- This illustrates how choice principles underlie many "natural" mathematical results

 3. Consequences of Choice

The power of AC becomes apparent when we examine its consequences - some beautiful, some counterintuitive, and some downright paradoxical.

 Constructive Results

Let's start with a fundamental result in linear algebra: Every vector space has a basis.

For finite-dimensional spaces, we can construct a basis algorithmically:

1. Start with any nonzero vector v₁

2. If it doesn't span the space, add independent v₂

3. Continue until we have a basis

But for infinite-dimensional spaces like C[0,1] (continuous functions):

1. We can't construct a basis explicitly

2. AC guarantees one exists

3. We can prove properties of this basis without knowing what it is

Similar situations arise in field theory. Consider the algebraic closure of a field F:

- For ℚ, we can construct specific elements needed

- For arbitrary fields, AC provides existence

- This lets us use algebraic closures without constructing them

 Non-Constructive Results

Now we enter more surprising territory. Consider the Banach-Tarski paradox:

Theorem: A solid ball in 3-dimensional space can be cut into finitely many pieces and reassembled to form two identical copies of the original ball.

This seems to violate conservation of volume! The key points:

1. The "pieces" are non-measurable sets

2. Their construction requires AC

3. They cannot be physically realized

4. Yet mathematically, the theorem is true

Let's see why this isn't actually paradoxical:

- Physical space isn't exactly ℝ³

- Real objects aren't perfect mathematical solids

- The "cutting" involved isn't physically possible

- The paradox reveals limitations of our intuition about infinity

 4. Choice-Like Principles

Not all mathematical arguments require full AC. Often, weaker principles suffice.

 Countable Choice (AC_ω)

This restricts AC to countable collections of sets. It's sufficient for much of analysis:

Example: Proving sequential compactness implies compactness in metric spaces:

1. Given an open cover, we must find a finite subcover

2. If no finite subcover exists, construct a sequence with no convergent subsequence

3. This construction uses countable choice, but not full AC

Why is countable choice more acceptable?

1. The choices can be made one at a time

2. We can imagine performing them sequentially

3. No "simultaneous" infinite choice required

 Dependent Choice (DC)

This principle handles situations where each choice depends on previous ones:

If R is a relation on X such that ∀x∃y(xRy), then there exists a sequence (xₙ) with xₙRxₙ₊₁.

Example: The Baire Category Theorem

1. Given countably many dense open sets

2. We construct a sequence of nested intervals

3. Each choice depends on previous ones

4. DC ensures we can make all required choices

 The Boolean Prime Ideal Theorem (BPIT)

While less famous than AC, BPIT occupies a fascinating middle ground in the hierarchy of choice principles. It states that every Boolean algebra has a prime ideal.

To understand this, let's build up gradually:

1. First, consider a finite Boolean algebra, like the power set of {a,b}:

 '''

 ∅

 {a} {b}

 {a,b}

 '''

 Here, finding prime ideals is straightforward - just follow the elements up.

2. Now consider infinite Boolean algebras:

 - The power set of ℕ

 - The algebra of measurable sets modulo null sets

 - The Lindenbaum algebra of a first-order theory

BPIT guarantees prime ideals exist in all these cases, which has profound implications:

- Stone's representation theorem becomes available

- Compactness theorem for propositional logic follows

- Many topological results depend on it

Yet BPIT is strictly weaker than AC. This means:

1. Any theorem proved using BPIT is "more constructive" than one requiring full AC

2. Models of set theory exist where BPIT holds but AC fails

3. Many important results in algebra and topology need only BPIT, not full AC

 5. Models Without Choice

To truly understand AC, we must see what mathematics looks like without it. This isn't mere curiosity - it helps identify where AC is truly necessary.

 Solovay's Model

In 1970, Robert Solovay constructed a remarkable model of set theory where:

1. Every set of reals is Lebesgue measurable

2. The axiom of dependent choice holds

3. AC fails

The construction proceeds in stages:

1. Start with L, Gödel's constructible universe

2. Add a Lévy collapse of an inaccessible cardinal

3. Take the submodel of hereditarily ordinal definable sets

In this model:

- The Banach-Tarski paradox fails

- All sets have the perfect set property

- Every function ℝ → ℝ is continuous on a co-meager set

This shows that many "pathological" consequences of AC aren't inevitable - they genuinely depend on choice.

 Symmetric Models

These provide a systematic way to build models where AC fails in controlled ways. The basic idea:

1. Start with a ground model M satisfying ZFC

2. Add generic objects (like in forcing)

3. But don't take all M[G] - only the "symmetric" part

Example: The Basic Fraenkel Model

- Add countably many independent atoms

- Take sets preserved by permutations

- Result: A model with an infinite set having no countable subset

This shows:

- AC is needed even for apparently simple statements

- Different failures of AC lead to different strange consequences

- Some "obvious" properties of infinite sets actually require choice

 6. Choice in Mathematics

Let's examine where AC appears in everyday mathematics, often invisibly.

 Essential Uses

Consider the Hahn-Banach Theorem in functional analysis:

Every bounded linear functional on a subspace extends to the whole space.

The proof requires AC in three distinct ways:

1. Extending from one dimension at a time (countable choice)

2. Handling uncountable dimensional spaces (full AC)

3. Ensuring maximal extensions exist (Zorn's Lemma)

Or consider basic algebra:

'''

Theorem: Every ring with unity has a maximal ideal.

Proof sketch:

1. Consider the collection of proper ideals

2. Order by inclusion

3. Verify chains have upper bounds

4. Apply Zorn's Lemma

5. Conclude maximal ideal exists

'''

This proof pattern appears throughout algebra:

- Existence of algebraic closures

- Maximal submodules

- Transcendence bases

 Hidden Uses

Many "obvious" statements secretly use AC:

1. "Every surjective function has a right inverse"

 - Seems clear: just map each y to some x that maps to it

 - But making infinitely many choices simultaneously

 - Equivalent to AC!

2. "Every vector space has a dimension"

 - Need to choose basis vectors

 - No canonical way to do so

 - AC provides existence

3. "In a metric space, every sequence has a monotone subsequence"

 - Making infinitely many dependent choices

 - Requires at least DC

 - Often used without comment

 7. Controversial Aspects

The controversy surrounding AC has deep philosophical and mathematical roots. Let's explore why mathematicians have debated its acceptance for over a century.

 The Constructivist Critique

Constructive mathematics demands that we not merely prove existence, but provide explicit constructions. From this viewpoint, AC has several problems:

1. Consider this simple example:

 "There exists a subset of ℝ × ℝ intersecting each line exactly once."

 AC proves this exists, but:

 - No one has ever described such a set

 - No one can describe its properties

 - It's purely "existential"

2. The constructivist position argues:

 '''

 "To assert existence without providing a method

 of construction is to make an empty claim. 

 Mathematics should deal with definite, 

 constructible objects."

 '''

3. Even non-constructivists might worry:

 - What does it mean to "have" a set we can't describe?

 - Are we just manipulating meaningless symbols?

 - Where is the mathematical content?

 The Paradoxical Consequences

The Banach-Tarski paradox isn't alone. AC leads to many counterintuitive results:

1. Vitali Sets:

 - Using AC, construct a non-measurable set of reals

 - Translation-invariant measure impossible

 - Challenges our intuition about "size"

2. Well-Ordering of ℝ:

 '''

 - AC implies ℝ can be well-ordered

 - This ordering must have length ω₁

 - Yet cannot be described in any way

 - Every initial segment must be countable

 '''

3. Hausdorff Paradox:

 - Sphere can be divided into three pieces

 - Two are congruent to each other

 - Third is congruent to their union

 - Violates basic intuitions about size

 Modern View

Today's mathematicians generally take a pragmatic approach:

1. Working Acceptance:

 - AC simplifies many proofs

 - Results depending on it are valid mathematics

 - But we note AC use when significant

2. Careful Tracking:

 '''

 When proving theorem T:

 - Can we avoid AC?

 - If not, what form do we need?

 - Is AC necessary or just convenient?

 '''

3. Context Matters:

 - In set theory: Explore alternatives

 - In analysis: Use countable choice freely

 - In algebra: Zorn's Lemma standard

 - In topology: Various forms as needed

 8. Current Research

Modern research examines choice principles from multiple perspectives.

 Choiceless Mathematics

This active area asks: What can we do without choice?

1. Replacement Principles:

 Example: Instead of arbitrary choice functions, use:

 '''

 - Definable choice functions

 - Selection principles based on order

 - Local choice principles

 '''

2. Alternative Foundations:

 - Constructive type theory

 - Categorical foundations

 - Intuitionistic set theory

3. Practical Impact:

 '''

 In computational mathematics:

 - Explicit constructions required

 - AC unavailable in proof assistants

 - Need choice-free alternatives

 '''

 Relative Consistency

Understanding relationships between choice principles:

1. Hierarchy of Choice Forms:

 '''

 Weakest to Strongest:

 - Countable Choice

 - Dependent Choice

 - BPIT

 - AC for Well-Orderable Sets

 - Full AC

 '''

2. Independence Results:

 Recent work shows:

 - Many forms strictly weaker than AC

 - Complex relationships between forms

 - Some forms independent of others

3. Forcing and Models:

 '''

 Modern techniques allow:

 - Fine control over choice principles

 - Selective weakening of AC

 - Study of intermediate principles

 '''

 Future Directions

Current research focuses on:

1. Minimal Choice Principles:

 - What's necessary for specific theorems?

 - Can we weaken requirements?

 - Alternative axiomatizations?

2. Applications in Mathematics:

 '''

 - Choice-free measure theory

 - Constructive analysis

 - Computational algebra

 '''

3. Set-theoretic Geology:

 - How choice principles interact with forcing

 - Relationship to large cardinals

 - Generic absoluteness questions

 Conclusion

The Axiom of Choice remains a fascinating principle:

- Mathematically powerful

- Philosophically challenging

- Practically essential

Understanding its role helps us:

1. Appreciate mathematical foundations

2. Recognize implicit assumptions

3. Choose appropriate frameworks

Most importantly, AC reminds us that even seemingly obvious principles can have deep and surprising consequences in mathematics.

Study Questions:

1. Why isn't AC obviously true or false?

2. What makes some forms of AC more acceptable than others?

3. How essential is AC in modern mathematics?

4. What alternatives exist for avoiding AC?

 Homework Assignment: Axiom of Choice and Related Concepts

 Part A: Basic Understanding (30 points)

1. (15 points) For each of the following statements, determine whether it requires the Axiom of Choice. If it does, explain why. If it doesn't, provide a proof without using AC.

 a) "Every infinite set has a countable subset."

 b) "If X is any set, there exists a function f: P(X) → X such that f(A) ∈ A for all non-empty A ⊆ X."

 c) "The union of countably many countable sets is countable."

2. (15 points) Consider these constructions:

 a) Let {Aᵢ : i ∈ ℕ} be a countable collection of finite sets. Prove that their union is countable without using AC.

 b) Let {Vᵢ : i ∈ I} be an arbitrary collection of vector spaces. Prove that either they all have the same dimension or AC is necessary to compare their dimensions.

 c) Show that if X is infinite, then X can be written as a disjoint union of two sets of the same cardinality. Does your proof use AC?

 Part B: Technical Analysis (40 points)

3. (20 points) Prove the following:

 a) If every family of pairwise disjoint non-empty sets has a choice function, then AC holds.

 b) The following are equivalent:

 - AC

 - Every surjective function has a right inverse

 - Every vector space has a basis

 c) Without using AC, prove that if f: ℝ → ℝ is increasing and g: ℝ → ℝ is its inverse, then g is increasing.

 d) Show that the statement "every field has an algebraic closure" implies AC over ZF.

4. (20 points) Analyze the role of choice in these situations:

 a) Prove that a metric space is compact if and only if every sequence has a convergent subsequence. Identify exactly where choice is used.

 b) Consider the statement: "Every connected graph has a spanning tree." What form of choice (if any) is needed for:

 - Finite graphs

 - Countably infinite graphs

 - Uncountably infinite graphs

 c) Explain why proving the existence of a transcendence basis for any field extension requires AC.

 Part C: Philosophical and Modern Aspects (30 points)

5. (15 points) Consider the Banach-Tarski paradox:

 a) Explain precisely where AC is used in the proof.

 b) Why doesn't this paradox occur in ℝ² ?

 c) What does this tell us about our intuitions regarding volume and measure?

6. (15 points) Analyze these statements in models without choice:

 a) "Every infinite set has a countable subset" can fail.

 b) "Every field has a maximal ideal" might be false.

 c) "ℝ × ℝ can be well-ordered" could be true while AC fails.

 Extra Credit (10 points)

7. Let κ be an infinite cardinal. Show that the following are equivalent:

 - κ × κ = κ

 - For every partition of κ into κ parts, at least one part has cardinality κ

 - κ is regular and k < κ implies 2ᵏ < κ

 Answer Key: Axiom of Choice and Related Concepts

 Answer Key: Axiom of Choice and Related Concepts

 Part A: Basic Understanding (30 points)

 1. Required Use of Axiom of Choice (15 points)

a) "Every infinite set has a countable subset."

- Does not require AC

- Proof without AC: Let X be infinite. By definition, there exists an injection f: ℕ → X

- The range of f is a countable subset of X

- This construction is explicit and doesn't require any choices

b) "If X is any set, there exists a function f: P(X) → X such that f(A) ∈ A for all non-empty A ⊆ X."

- Requires AC

- This is actually equivalent to AC

- The function f is precisely a choice function on P(X)\{∅}

- No construction possible without AC when X is infinite

c) "The union of countably many countable sets is countable."

- Requires AC for the general case

- AC needed to simultaneously choose countings for all the sets

- For specific cases (e.g., all sets are finite or explicitly given), AC not needed

 2. Constructions Analysis (15 points)

a) Union of countable collection of finite sets

- Proof without AC:

 1. Let {Aᵢ : i ∈ ℕ} be the collection

 2. Each Aᵢ is finite, so has a natural enumeration

 3. Define f(i,j) = jth element of Aᵢ if j ≤ |Aᵢ|, undefined otherwise

 4. Use standard pairing function to show countability

 5. No AC needed as finite sets have canonical orderings

b) Vector space dimensions

- For arbitrary collection, AC necessary to compare dimensions

- Proof:

 1. Without AC, cannot simultaneously choose bases for uncountably many spaces

 2. Cannot compare dimensions without bases

 3. For finite collection or explicitly given bases, AC not needed

c) Splitting infinite set X

- Proof requiring AC:

 1. Choose a well-ordering < of X (requires AC)

 2. Define A = {x ∈ X : rank(x) is even}

 3. Define B = {x ∈ X : rank(x) is odd}

 4. A ∪ B = X, A ∩ B = ∅, and |A| = |B| = |X|

- No known proof without AC

 Part B: Technical Analysis (40 points)

 3. Proofs (20 points)

a) Choice function equivalence

- Proof:

 1. Given AC, we can choose elements from any collection of non-empty sets

 2. Given choice function property, for any collection {Aᵢ}, define f(i) = choice function applied to Aᵢ

 3. This gives a choice function for original collection

 4. Therefore statements are equivalent

b) Equivalent statements

- Proof of equivalence:

 1. AC ⇒ Every surjective function has right inverse:

 - For f: X → Y surjective

 - For each y ∈ Y, f⁻¹(y) non-empty

 - Use AC to choose element from each f⁻¹(y)

 - This defines right inverse

 2. Right inverse ⇒ Vector space basis:

 - Use transfinite induction on linearly independent sets

 - Right inverse of quotient map gives new independent vector

 3. Vector space basis ⇒ AC:

 - For any collection of non-empty sets

 - Form vector space with these sets as basis

 - Any basis gives choice function

c) Increasing inverse

- Proof without AC:

 1. Let x₁ < x₂

 2. If g(x₁) ≥ g(x₂)

 3. Then f(g(x₁)) ≥ f(g(x₂)) as f increasing

 4. But x₁ = f(g(x₁)) < x₂ = f(g(x₂))

 5. Contradiction

d) Algebraic closure and AC

- Proof outline:

 1. Show algebraic closure gives maximal ideals

 2. Maximal ideals give choice for quotient fields

 3. This yields AC

 4. Choice Analysis (20 points)

a) Metric space compactness

- AC used in:

 1. Selecting subsequence indices

 2. Constructing limit point

- For specific sequences, may not need AC

- General case requires countable choice

b) Spanning tree existence

- Finite graphs: No AC needed, use finite algorithms

- Countably infinite: Countable choice sufficient

- Uncountably infinite: Full AC needed for arbitrary graphs

c) Transcendence basis

- AC needed to:

 1. Choose elements maintaining algebraic independence

 2. Extend to maximal independent set

 3. No canonical way to make choices

 Part C: Philosophical and Modern Aspects (30 points)

 5. Banach-Tarski Paradox (15 points)

a) AC usage in proof

- Used to:

 1. Choose rotations generating free group

 2. Select representatives from orbits

 3. Construct paradoxical decomposition

b) Why not in ℝ²

- Only SO(3) contains free subgroup

- SO(2) is abelian

- No paradoxical decomposition possible

c) Volume implications

- Shows:

 1. Non-measurable sets exist

 2. Translation-invariant measure impossible on all sets

 3. Geometric intuition breaks down

 6. Models Without Choice (15 points)

a) "Every infinite set has countable subset" failure

- Can fail in:

 1. Symmetric models

 2. When no well-ordering exists

 3. For amorphous sets

b) Maximal ideal failure

- Related to:

 1. Ultra filter existence

 2. Prime ideal theorem

 3. Weaker than full AC

c) Well-ordering ℝ × ℝ

- Possible in some models where AC fails

- Shows strict hierarchy of choice principles

- Related to comparability of cardinals

 7. Extra Credit (10 points)

Proof of cardinal equivalence:

1. κ × κ = κ ⇒ partition property:

 - Given partition, use bijection to analyze parts

 - One part must have size κ by pigeonhole

2. Partition property ⇒ regularity and power set condition:

 - Use partition to show regularity

 - Power set condition follows from partition property

3. Regularity and power set ⇒ κ × κ = κ:

 - Use regularity for cofinality

 - Power set condition prevents smaller products from reaching κ

Course 4 Proof Techniques

 * Direct proof

 * Proof by contradiction

 * Mathematical induction

 * Structural induction

Lecture: Direct Proof - The Foundation of Mathematical Reasoning

Mathematical proof lies at the heart of rigorous mathematical thinking. While mathematicians employ several different proof techniques, direct proof stands as the most fundamental and straightforward approach. In this lecture, we'll explore what makes a proof valid, how to construct direct proofs, and how to avoid common pitfalls in mathematical reasoning.

What exactly is a mathematical proof? At its core, a proof is a sequence of logical steps that demonstrates the truth of a mathematical statement with absolute certainty. The key word here is "demonstrates" - it's not enough to show that something seems true or works in a few cases. A proper proof must establish that the statement is necessarily true in all cases where it applies.

Let's begin with a simple example to illustrate what we mean by direct proof. Suppose we want to prove that the sum of any three consecutive integers is always divisible by three. Rather than just checking this works for 1,2,3 (which sum to 6) and 4,5,6 (which sum to 15), we need to prove it works for any consecutive integers.

Here's how we might write this proof:

Let n be any integer. Then the three consecutive integers starting with n are n, n+1, and n+2. Their sum is n + (n+1) + (n+2) = 3n + 3 = 3(n+1). Since n+1 is an integer (because n is an integer), this sum is divisible by 3 by the definition of divisibility.

Notice several key features of this proof:

1. We started with an arbitrary integer n, making our result general

2. Each step followed logically from the previous steps

3. We explained why each step was valid

4. We reached our desired conclusion through clear reasoning

The power of direct proof lies in its straightforwardness - we begin with what we know and proceed step by step until we reach our goal. However, this apparent simplicity can be deceptive. Constructing a valid proof requires careful attention to detail and precise logical thinking.

Let's examine a more sophisticated example. Suppose we want to prove that if n is an even integer, then n² is even. First, let's be precise about what we mean by "even" - a number is even if it can be expressed as 2k for some integer k. Now for the proof:

Suppose n is an even integer. By definition, this means there exists some integer k such that n = 2k. Therefore, n² = (2k)² = 4k² = 2(2k²). Since k is an integer, 2k² is also an integer, so n² = 2(2k²) shows that n² is even by definition.

This proof illustrates several important principles. First, we started by clearly stating our assumption (n is even) and what that means in precise mathematical terms. Second, each step followed from the previous ones using basic properties of algebra. Finally, we showed explicitly why our conclusion (n² is even) followed from our calculations.

However, not all proofs in mathematics deal with numbers and algebra. Consider this geometric example: Prove that the diagonals of a rectangle are equal in length.

Let ABCD be a rectangle, and let AC and BD be its diagonals. We can prove these diagonals are equal as follows:

In rectangle ABCD, all angles are 90 degrees by definition of a rectangle. Therefore, triangles ABC and CDA are right triangles. In rectangle ABCD, opposite sides are equal, so AB = DC and BC = AD. These triangles share a diagonal (AC in one case, BD in the other). By the Pythagorean theorem applied to each triangle:

AC² = AB² + BC²

BD² = BC² + AB²

Since the right sides of these equations are identical (addition is commutative), AC² = BD². Since these lengths are positive, AC = BD.

This proof demonstrates how direct proof can work with geometric concepts. We used known properties of rectangles, the Pythagorean theorem, and basic algebra to reach our conclusion.

One crucial aspect of direct proof is knowing when to use which tools. In the diagonal example, we could have used coordinates or vector methods, but the approach using the Pythagorean theorem was more elegant and straightforward. This illustrates an important principle: while there may be many ways to prove a statement, some approaches are clearer or more insightful than others.

Let's consider one more example that combines several ideas. Prove that if a and b are odd integers, then their product ab is odd.

First, recall that an odd integer can be written as 2k + 1 for some integer k. Since a is odd, there exists an integer m such that a = 2m + 1. Similarly, since b is odd, there exists an integer n such that b = 2n + 1.

Now, ab = (2m + 1)(2n + 1)

 = 4mn + 2m + 2n + 1

 = 2(2mn + m + n) + 1

Since m and n are integers, 2mn + m + n is also an integer. Therefore, ab has the form 2k + 1 where k = 2mn + m + n is an integer, making ab odd by definition.

This proof shows how we can combine algebraic manipulation with logical reasoning to reach our conclusion. We used the definition of odd numbers, expanded an algebraic expression, and showed that the result matched the pattern for odd numbers.

When constructing direct proofs, several common mistakes should be avoided:

1. Circular reasoning: Never use what you're trying to prove as part of your proof. For example, if trying to prove x = y, don't assume they're equal at the start.

2. Unproven claims: Every significant step needs justification. For instance, don't just state "clearly x < y" without explaining why it's clear.

3. Imprecise language: Mathematical writing requires precision. Instead of saying "a number around 5," specify exactly what you mean.

4. Gaps in logic: Make sure each step truly follows from the previous ones. Don't skip steps, even if they seem obvious.

As you practice writing proofs, remember that clarity is crucial. A valid proof that no one can understand isn't very useful. Write your proofs so that another student in your class could follow them. Include enough detail to be convincing but not so much that the main ideas get lost in the details.

Direct proof serves as the foundation for more advanced proof techniques we'll study later, such as proof by contradiction and mathematical induction. Mastering direct proof will make these more sophisticated methods easier to understand and apply.

In our next class, we'll work through more examples and practice constructing direct proofs for various types of mathematical statements. For now, try working through the homework problems, paying special attention to making your reasoning clear and explicit at each step.

Homework Assignment: Direct Proof

Part A: Basic Concepts (30 points)

1. (15 points) For each of the following statements, write a complete direct proof. Show all steps clearly and justify each claim.

a) If n is an odd integer, then n³ is odd.

b) The sum of any two rational numbers is rational.

c) If a and b are consecutive integers, then a + b is odd.

2. (15 points) For each statement below, identify any unstated assumptions and missing steps in the "proof" provided. Then write a correct proof.

a) "Statement: If n² is even, then n is even.

Proof: Since n² is even, n² = 2k. Therefore n = √(2k), so n is even."

b) "Statement: The sum of any three consecutive multiples of 3 is divisible by 9.

Proof: Let the numbers be 3k, 3k+3, and 3k+6. Their sum is 9k+9 which is divisible by 9."

c) "Statement: For any real number x, if x² = 4 then x = 2.

Proof: Square both sides of x = 2 to get x² = 4."

Part B: Intermediate Proofs (40 points)

3. (20 points) Prove each of the following statements:

a) For any real numbers a and b, if a + b and a - b are both even integers, then a and b are both integers.

b) The sum of the squares of any two odd integers is even but not divisible by 4.

c) If n is a positive integer, then n³ + 2n is divisible by 3.

d) In a rectangle, the sum of the squares of the diagonals equals the sum of the squares of all four sides.

4. (20 points) For each of the following pairs of real numbers a and b, prove that at least one of them must be greater than or equal to the arithmetic mean (a + b)/2:

a) Any two different real numbers

b) Any two positive real numbers

c) The numbers a and 1/a where a > 0

d) Two numbers whose product is negative

Part C: Advanced Problems (30 points)

5. (15 points) Let f(x) = x² + ax + b where a and b are real numbers.

a) Prove that if f(0) and f(1) are both positive, then f(x) must have a minimum value.

b) Prove that if f(x) = 0 has exactly one solution, then a² = 4b.

c) Prove that f(x) cannot take both positive and negative values if a² < 4b.

6. (15 points) Geometry and Number Theory:

a) Prove that in any triangle, the square of any side is less than the sum of squares of the other two sides plus twice their product.

b) Prove that between any two rational numbers there is an irrational number.

c) Prove that if the square of an integer is divisible by 3, then the integer itself must be divisible by 3.

Extra Credit (10 points)

7. Let n be a positive integer. Prove that if n² + 1 is prime, then n = 2ᵏ for some non-negative integer k.

Notes:

- Full credit requires complete, clear proofs with all steps justified

- Partial credit will be given for correct reasoning with minor gaps

- No credit for answers without proper justification

- Due next class session

Answer Key: Direct Proof

Part A: Basic Concepts (30 points)

1. Basic Proofs (15 points)

a) If n is an odd integer, then n³ is odd.

Proof:

Since n is odd, there exists an integer k such that n = 2k + 1.

Therefore, n³ = (2k + 1)³

 = (2k + 1)(2k + 1)(2k + 1)

 = (4k² + 4k + 1)(2k + 1)

 = 8k³ + 12k² + 6k + 2k + 3

 = 8k³ + 12k² + 8k + 1

 = 2(4k³ + 6k² + 4k) + 1

Let m = 4k³ + 6k² + 4k. Since k is an integer, m is an integer.

Therefore n³ = 2m + 1 for some integer m, making n³ odd by definition.

b) The sum of any two rational numbers is rational.

Proof:

Let x and y be rational numbers. By definition of rational numbers, there exist integers a, b, c, d with b ≠ 0 and d ≠ 0 such that x = a/b and y = c/d.

Then x + y = a/b + c/d

 = (ad + bc)/(bd)

Since a, b, c, d are integers and b, d ≠ 0:

- ad + bc is an integer (products and sums of integers)

- bd ≠ 0 (product of non-zero integers)

- bd is an integer

Therefore x + y is expressed as a ratio of integers with non-zero denominator, making it rational by definition.

c) If a and b are consecutive integers, then a + b is odd.

Proof:

Since a and b are consecutive integers, b = a + 1.

Therefore a + b = a + (a + 1) = 2a + 1

Since a is an integer, 2a is even, making 2a + 1 odd by definition.

Therefore a + b is odd.

2. Proof Analysis and Correction (15 points)

a) The original "proof" has several flaws:

- Assumes square root of even number exists as integer

- Doesn't justify why √(2k) must be even

- Omits crucial algebra steps

Correct proof:

Let n be an integer such that n² is even.

Then n² = 2k for some integer k.

Suppose n were odd.

Then n = 2j + 1 for some integer j.

Therefore n² = (2j + 1)² = 4j² + 4j + 1 = 2(2j² + 2j) + 1

This shows n² is odd, contradicting our assumption.

Therefore n must be even.

Yes, I'll complete the proofs for 2b) and 2c) that were marked as "similar":

2b) "Statement: The sum of any three consecutive multiples of 3 is divisible by 9.

Proof: Let the numbers be 3k, 3k+3, and 3k+6. Their sum is 9k+9 which is divisible by 9."

This "proof" has several flaws:

- Doesn't justify why these are consecutive multiples of 3

- Doesn't explain why 9k+9 is divisible by 9

- Omits connecting steps

Correct proof:

Let n be any integer. Then three consecutive multiples of 3 starting with 3n are:

3n, 3(n+1), and 3(n+2)

Their sum is:

3n + 3(n+1) + 3(n+2)

= 3n + 3n + 3 + 3n + 6

= 9n + 9

= 9(n + 1)

Since n is an integer, (n + 1) is an integer.

Therefore the sum equals 9 times an integer, making it divisible by 9.

2c) "Statement: For any real number x, if x² = 4 then x = 2.

Proof: Square both sides of x = 2 to get x² = 4."

This "proof" has several major flaws:

- Assumes what it's trying to prove (circular reasoning)

- Only shows one direction

- Ignores the possibility that x = -2

- Reasons backwards from conclusion to hypothesis

Correct proof:

Let x be a real number where x² = 4.

Then x² - 4 = 0

(x+2)(x-2) = 0

By the zero product property, either x+2 = 0 or x-2 = 0

Therefore x = -2 or x = 2

Thus our original statement was incorrect: if x² = 4, then x could be either 2 or -2.

A correct statement would be: "For any real number x, if x² = 4 then x = 2 or x = -2."

Part B: Intermediate Proofs (40 points)

3. Advanced Statements (20 points)

a) For any real numbers a and b, if a + b and a - b are both even integers, then a and b are both integers.

Proof:

Let s = a + b and d = a - b be even integers.

Then there exist integers m and n such that:

s = a + b = 2m

d = a - b = 2n

Solving this system of equations:

Adding the equations:

2a = 2m + 2n

a = m + n

Subtracting the equations:

2b = 2m - 2n

b = m - n

Since m and n are integers, both a = m + n and b = m - n are integers.

b) The sum of squares of any two odd integers is even but not divisible by 4.

Proof:

Let x and y be odd integers.

Then there exist integers m and n such that:

x = 2m + 1

y = 2n + 1

Consider x² + y²:

x² + y² = (2m + 1)² + (2n + 1)²

 = 4m² + 4m + 1 + 4n² + 4n + 1

 = 4(m² + m + n² + n) + 2

 = 2(2m² + 2m + 2n² + 2n + 1)

Let k = 2m² + 2m + 2n² + 2n + 1

Then x² + y² = 2k, showing it's even.

If it were divisible by 4, then k would be even.

But k = 2(m² + m + n² + n) + 1 is odd.

Therefore x² + y² is even but not divisible by 4.

c) If n is a positive integer, then n³ + 2n is divisible by 3.

Proof:

We will show n³ + 2n ≡ 0 (mod 3)

Any integer n has remainder 0, 1, or 2 when divided by 3.

Case 1: If n ≡ 0 (mod 3), then n = 3k for some integer k

 n³ + 2n = 27k³ + 6k ≡ 0 (mod 3)

Case 2: If n ≡ 1 (mod 3), then n = 3k + 1

 n³ + 2n = (3k + 1)³ + 2(3k + 1)

 = 27k³ + 27k² + 9k + 1 + 6k + 2

 = 3(9k³ + 9k² + 5k + 1) ≡ 0 (mod 3)

Case 3: If n ≡ 2 (mod 3), then n = 3k + 2

 n³ + 2n = (3k + 2)³ + 2(3k + 2)

 = 27k³ + 54k² + 36k + 8 + 6k + 4

 = 3(9k³ + 18k² + 14k + 4) ≡ 0 (mod 3)

Therefore n³ + 2n is divisible by 3 for all positive integers n.

d) In a rectangle, the sum of squares of diagonals equals sum of squares of all sides.

Proof:

Let ABCD be a rectangle with length l and width w.

Let d be the length of either diagonal.

By the Pythagorean theorem:

d² = l² + w²

The rectangle has two diagonals, each of length d.

And it has two sides of length l and two of length w.

Therefore:

Sum of squares of diagonals = 2d²

Sum of squares of sides = 2l² + 2w²

From the Pythagorean theorem:

2d² = 2(l² + w²) = 2l² + 2w²

Therefore the sums are equal.

4. Arithmetic Mean Comparisons (20 points)

a) Any two different real numbers

Proof:

Let a and b be different real numbers and suppose neither is ≥ (a+b)/2.

Then a < (a+b)/2 and b < (a+b)/2.

Adding these inequalities:

a + b < (a+b)/2 + (a+b)/2 = a + b

This is a contradiction.

Therefore, at least one of a or b must be ≥ (a+b)/2.

b) Any two positive real numbers 

Proof:

Let a and b be positive real numbers.

From part (a), we know at least one is ≥ (a+b)/2.

The arithmetic mean is positive since both numbers are positive.

Therefore, at least one number must be ≥ (a+b)/2.

c) The numbers a and 1/a where a > 0

Proof:

Let's compare a and 1/a with their arithmetic mean (a + 1/a)/2.

Consider a - (a + 1/a)/2 = (2a - a - 1/a)/2 = (a - 1/a)/2

When a > 1: a > 1/a, so a > (a + 1/a)/2

When a < 1: 1/a > a, so 1/a > (a + 1/a)/2

When a = 1: both equal the mean

Therefore, at least one of a or 1/a ≥ (a + 1/a)/2.

d) Two numbers whose product is negative

Proof:

Let a and b be numbers where ab < 0.

Then one number is positive and one is negative.

Let a be positive and b negative.

Then a > 0 > b

Therefore a > (a+b)/2

So a is greater than the arithmetic mean.

Part C: Advanced Problems (30 points)

5. Quadratic Function Analysis (15 points)

a) f(x) minimum value proof:

Proof:

Since f(x) = x² + ax + b is quadratic, its graph is a parabola.

The coefficient of x² is positive, so the parabola opens upward.

Therefore, f(x) must have a minimum value at x = -a/2.

The minimum exists since the function is continuous and opens upward.

b) f(x) = 0 has exactly one solution implies a² = 4b:

Proof:

For a quadratic equation, having exactly one solution means:

The discriminant must be zero: a² - 4b = 0

Therefore a² = 4b

c) f(x) cannot take both positive and negative values if a² < 4b:

Proof:

The discriminant a² - 4b < 0 implies no real roots.

Since the coefficient of x² is positive, the parabola opens upward.

With no real roots and opening upward, f(x) must always be positive.

Therefore f(x) cannot take both positive and negative values.

6. Geometry and Number Theory (15 points)

a) Triangle inequality for squares:

Proof:

Let a, b, c be the sides of a triangle.

By the law of cosines: c² = a² + b² - 2ab cos(C)

Since C is an angle in a triangle, 0° < C < 180°

Therefore -1 < cos(C) < 1

Thus -2ab < -2ab cos(C) < 2ab

Adding a² + b² to all parts:

a² + b² - 2ab < c² < a² + b² + 2ab

Therefore c² < a² + b² + 2ab

b) Irrational between rationals:

Proof:

Let r₁ and r₂ be rational numbers with r₁ < r₂.

Let x = r₁ + (r₂ - r₁)√2/2

Clearly r₁ < x < r₂

If x were rational, then √2 would be rational (by algebra).

Since √2 is irrational, x must be irrational.

Therefore x is an irrational number between r₁ and r₂.

c) Square divisible by 3 implies number divisible by 3:

Proof:

Let n be an integer where n² is divisible by 3.

Suppose n is not divisible by 3.

Then n = 3k ± 1 for some integer k.

Therefore n² = 9k² ± 6k + 1

Therefore n² ≡ 1 (mod 3)

This contradicts n² being divisible by 3.

Thus n must be divisible by 3.

Extra Credit (10 points)

7. If n² + 1 is prime, then n = 2ᵏ

Proof:

Let n be a positive integer where n² + 1 is prime.

If n is odd, n = 2k + 1 for some k ≥ 0

Then n² + 1 = 4k² + 4k + 2

= 2(2k² + 2k + 1)

This would make n² + 1 composite unless k = 0

If k = 0, then n = 1, and n² + 1 = 2

Since 2 isn't of the form n² + 1, n must be even.

Let n = 2m. Then if m is not a power of 2:

m = q·r where q,r > 1

Then n² + 1 = 4m² + 1 = 4(q·r)² + 1

This would be composite.

Therefore m must be a power of 2.

Thus n = 2ᵏ for some non-negative integer k.

4. Arithmetic Mean Comparisons (20 points)

a) Any two different real numbers

Proof:

Let a and b be different real numbers and suppose neither is ≥ (a+b)/2.

Then a < (a+b)/2 and b < (a+b)/2.

Adding these inequalities:

a + b < (a+b)/2 + (a+b)/2 = a + b

This is a contradiction.

Therefore, at least one of a or b must be ≥ (a+b)/2.

b) Any two positive real numbers 

Proof:

Let a and b be positive real numbers.

From part (a), we know at least one is ≥ (a+b)/2.

The arithmetic mean is positive since both numbers are positive.

Therefore, at least one number must be ≥ (a+b)/2.

c) The numbers a and 1/a where a > 0

Proof:

Let's compare a and 1/a with their arithmetic mean (a + 1/a)/2.

Consider a - (a + 1/a)/2 = (2a - a - 1/a)/2 = (a - 1/a)/2

When a > 1: a > 1/a, so a > (a + 1/a)/2

When a < 1: 1/a > a, so 1/a > (a + 1/a)/2

When a = 1: both equal the mean

Therefore, at least one of a or 1/a ≥ (a + 1/a)/2.

d) Two numbers whose product is negative

Proof:

Let a and b be numbers where ab < 0.

Then one number is positive and one is negative.

Let a be positive and b negative.

Then a > 0 > b

Therefore a > (a+b)/2

So a is greater than the arithmetic mean.

Part C: Advanced Problems (30 points)

5. Quadratic Function Analysis (15 points)

a) f(x) minimum value proof:

Proof:

Since f(x) = x² + ax + b is quadratic, its graph is a parabola.

The coefficient of x² is positive, so the parabola opens upward.

Therefore, f(x) must have a minimum value at x = -a/2.

The minimum exists since the function is continuous and opens upward.

b) f(x) = 0 has exactly one solution implies a² = 4b:

Proof:

For a quadratic equation, having exactly one solution means:

The discriminant must be zero: a² - 4b = 0

Therefore a² = 4b

c) f(x) cannot take both positive and negative values if a² < 4b:

Proof:

The discriminant a² - 4b < 0 implies no real roots.

Since the coefficient of x² is positive, the parabola opens upward.

With no real roots and opening upward, f(x) must always be positive.

Therefore f(x) cannot take both positive and negative values.

6. Geometry and Number Theory (15 points)

a) Triangle inequality for squares:

Proof:

Let a, b, c be the sides of a triangle.

By the law of cosines: c² = a² + b² - 2ab cos(C)

Since C is an angle in a triangle, 0° < C < 180°

Therefore -1 < cos(C) < 1

Thus -2ab < -2ab cos(C) < 2ab

Adding a² + b² to all parts:

a² + b² - 2ab < c² < a² + b² + 2ab

Therefore c² < a² + b² + 2ab

b) Irrational between rationals:

Proof:

Let r₁ and r₂ be rational numbers with r₁ < r₂.

Let x = r₁ + (r₂ - r₁)√2/2

Clearly r₁ < x < r₂

If x were rational, then √2 would be rational (by algebra).

Since √2 is irrational, x must be irrational.

Therefore x is an irrational number between r₁ and r₂.

c) Square divisible by 3 implies number divisible by 3:

Proof:

Let n be an integer where n² is divisible by 3.

Suppose n is not divisible by 3.

Then n = 3k ± 1 for some integer k.

Therefore n² = 9k² ± 6k + 1

Therefore n² ≡ 1 (mod 3)

This contradicts n² being divisible by 3.

Thus n must be divisible by 3.

Extra Credit (10 points)

7. If n² + 1 is prime, then n = 2ᵏ

Proof:

Let n be a positive integer where n² + 1 is prime.

If n is odd, n = 2k + 1 for some k ≥ 0

Then n² + 1 = 4k² + 4k + 2

= 2(2k² + 2k + 1)

This would make n² + 1 composite unless k = 0

If k = 0, then n = 1, and n² + 1 = 2

Since 2 isn't of the form n² + 1, n must be even.

Let n = 2m. Then if m is not a power of 2:

m = q·r where q,r > 1

Then n² + 1 = 4m² + 1 = 4(q·r)² + 1

This would be composite.

Therefore m must be a power of 2.

Thus n = 2ᵏ for some non-negative integer k.

Lecture: Proof by Contradiction - When Direct Proof Fails

Sometimes the most elegant way to prove something true is to show that it cannot possibly be false. This method, known as proof by contradiction (or reductio ad absurdum), has been a cornerstone of mathematical reasoning since ancient times.

1. The Basic Principle

In a proof by contradiction, we:

1. Start by assuming our statement is false

2. Follow logical steps from this assumption 

3. Arrive at a contradiction (something we know is impossible)

4. Conclude our original statement must have been true

The logical structure looks like this:

- Want to prove P

- Assume ¬P

- Show ¬P → (Q ∧ ¬Q) for some statement Q

- Conclude P must be true

The power of this method lies in its ability to convert abstract statements into concrete impossibilities.

2. Classic Example: The Irrationality of √2

Let's examine perhaps the most famous proof by contradiction:

Theorem: √2 is irrational.

Proof:

Assume, for contradiction, that √2 is rational.

Then √2 = a/b where a and b are integers with no common factors.

Square both sides: 2 = a²/b²

Multiply both sides by b²: 2b² = a²

Therefore a² is even (as it's 2 times something).

Since a² is even, a must be even (as odd × odd is odd).

So a = 2k for some integer k.

Substitute: 2b² = 4k²

Therefore b² = 2k²

By the same argument, b must be even.

But this contradicts our assumption that a and b have no common factors.

Therefore √2 cannot be rational.

3. Why It Works

The logical foundation of proof by contradiction rests on the law of excluded middle: any proposition must be either true or false - there's no third option. Therefore, if we can show "false" leads to a contradiction, "true" is the only remaining possibility.

This might seem like a roundabout way of proving things, but sometimes it's the clearest or only viable approach. Consider proving "there are infinitely many primes":

Theorem: There are infinitely many prime numbers.

Proof:

Assume, for contradiction, there are finitely many primes.

Let p₁, p₂, ..., pₙ be all the primes.

Consider N = (p₁ × p₂ × ... × pₙ) + 1

N is either prime or has a prime factor.

But N is not divisible by any pᵢ (dividing N by pᵢ leaves remainder 1).

Therefore N is either prime or has a prime factor greater than pₙ.

Either way contradicts our assumption.

Therefore there must be infinitely many primes.

4. Common Patterns

Several patterns appear frequently in contradiction proofs:

a) Uniqueness proofs:

- Assume two distinct objects with the property exist

- Show they must be the same

- Contradiction proves uniqueness

b) Non-existence proofs:

- Assume object exists

- Derive impossible properties

- Contradiction proves non-existence

c) Infinity proofs:

- Assume set is finite

- Construct element outside set

- Contradiction proves infinity

5. Relationship to Contrapositive

The contrapositive states that (P → Q) is equivalent to (¬Q → ¬P). Many proofs by contradiction can be rewritten as direct proofs of the contrapositive. Consider:

Theorem: If n² is odd, then n is odd.

Contradiction proof:

Assume n² is odd but n is even.

Then n = 2k for some integer k.

Therefore n² = 4k² = 2(2k²).

This makes n² even, contradiction.

Contrapositive proof:

If n is even, then n = 2k for some integer k.

Therefore n² = 4k² = 2(2k²).

This makes n² even.

Therefore if n² is odd, n cannot be even (i.e., n is odd).

Both approaches are valid, but sometimes one is clearer than the other.

6. Advanced Examples

Let's examine some more sophisticated applications:

Theorem: Between any two distinct real numbers there is a rational number.

Proof:

Let a < b be real numbers.

Assume no rational number exists between them.

Since b-a > 0, there exists n ∈ ℕ such that 1/n < (b-a).

Consider the sequence: ⌊na⌋/n, ⌊na+1⌋/n, ..., ⌊nb⌋/n

These are rational numbers.

By our assumption, they must all be ≤ a or ≥ b.

But |⌊nx⌋/n - x| < 1/n for any x.

Therefore ⌊na⌋/n < a+1/n and ⌊nb⌋/n > b-1/n

This creates a contradiction when 1/n < (b-a).

7. Common Mistakes to Avoid

a) Contradicting the wrong thing:

Make sure your contradiction relates to your assumption, not some auxiliary statement.

b) Circular reasoning:

Don't use what you're trying to prove as part of deriving the contradiction.

c) False contradictions:

Ensure what you claim is contradictory really is impossible.

d) Unnecessary complexity:

Sometimes a direct proof would be simpler - don't force contradiction.

8. When to Use Contradiction

Proof by contradiction is especially useful when:

1. Proving something doesn't exist

2. Proving something is infinite

3. Proving uniqueness

4. Working with rational/irrational numbers

5. When direct proof seems to require considering too many cases

However, when a direct proof is possible and reasonably straightforward, it's often preferable as it can provide more insight into why something is true.

 Homework Assignment: Proof by Contradiction

Part A: Basic Understanding (30 points)

1. (15 points) For each statement below, write a proof by contradiction.

a) If n is an integer and n² is even, then n is even.

b) The sum of a rational number and an irrational number is irrational.

c) There is no largest prime number less than 100.

2. (15 points) For each "proof" below, identify any errors and write a correct proof by contradiction:

a) "Proof that √3 is irrational:

Assume √3 = a/b where a,b are integers.

Then 3 = a²/b².

This is impossible because 3 is prime.

Therefore √3 is irrational."

b) "Proof that log₂(3) is irrational:

Assume log₂(3) is rational.

Then log₂(3) = p/q for some integers p,q.

Therefore 2^(p/q) = 3

This is impossible because 3 is odd.

Therefore log₂(3) is irrational."

c) "Proof that there is no largest integer:

Assume n is the largest integer.

Then n+1 > n.

This contradicts n being largest.

Therefore there is no largest integer."

Part B: Intermediate Proofs (40 points)

3. (20 points) Prove each statement by contradiction:

a) For any real numbers a and b, if a is rational and ab is rational, then either b is rational or a = 0.

b) There are no positive integers x and y satisfying x² = 2y² + 1.

c) Between any two real numbers there is an irrational number.

d) The equation x³ + x + 1 = 0 has no rational solutions.

4. (20 points) Prove by contradiction:

a) For any sets A and B, if A ⊆ B and B ⊆ A, then A = B.

b) There do not exist positive integers x, y, and z satisfying x² + y² = 3z².

c) If x is irrational, then x² is either irrational or a non-perfect square rational number.

d) There are infinitely many prime numbers of the form 4k + 3.

Part C: Advanced Applications (30 points)

5. (15 points) In each case, determine whether proof by contradiction is the best approach. If it is, provide the proof. If not, explain why and provide a better approach:

a) The product of a nonzero rational number and an irrational number is irrational.

b) If a and b are real numbers and a < b, then (a + b)/2 > a.

c) Every nonempty finite set of real numbers has a maximum element.

6. (15 points) Number Theory Applications:

a) Prove that if n is a positive integer and n! + 1 is prime, then n = 3.

b) Prove that there are infinitely many positive integers that cannot be expressed as the sum of three squares.

c) Prove that there do not exist positive integers x and y satisfying 4x² - y² = 2.

Extra Credit (10 points)

7. Prove that there are infinitely many prime numbers p where p+2 is also prime. (These are called twin primes.)

Note: For full credit, all proofs must be complete and clearly written, with each step properly justified. Partial credit will be given for good reasoning with minor gaps.

 Answer Key: Proof by Contradiction

Part A: Basic Understanding (30 points)

1. Basic Proofs (15 points)

a) If n is an integer and n² is even, then n is even.

Proof:

Assume for contradiction that n is odd.

Then n = 2k + 1 for some integer k.

Therefore n² = (2k + 1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1

This shows n² is odd, contradicting our assumption that n² is even.

Therefore n must be even.

b) The sum of a rational number and an irrational number is irrational.

Proof:

Let r be rational and x be irrational.

Assume for contradiction that r + x is rational.

Call this sum s, so r + x = s where s is rational.

Then x = s - r

Since s and r are rational, their difference is rational.

This means x is rational, contradicting our assumption.

Therefore r + x must be irrational.

c) There is no largest prime number less than 100.

Proof:

Assume for contradiction that p is the largest prime less than 100.

Consider the set of primes {2, 3, 5, ..., p}.

Let N = p! + 1

Note that 2 ≤ p < 100, so N > p and N < 100! + 1

N is not divisible by any prime ≤ p (dividing by any such prime leaves remainder 1)

Therefore N is either prime or has a prime factor larger than p but less than 100.

Both cases contradict p being the largest prime less than 100.

Therefore no such largest prime exists.

2. Error Analysis and Correction (15 points)

a) Original proof of √3 irrational is incomplete. Correct proof:

Assume for contradiction that √3 = a/b where a,b are integers in lowest terms.

Then 3 = a²/b²

Therefore 3b² = a²

This means a² is divisible by 3

Therefore a is divisible by 3 (since if 3|a², then 3|a)

Let a = 3k for some integer k

Then 3b² = 9k²

Therefore b² = 3k²

By the same argument, b is divisible by 3

This contradicts a/b being in lowest terms.

Therefore √3 is irrational.

b) Original proof of log₂(3) irrational has invalid reasoning. Correct proof:

Assume for contradiction that log₂(3) = p/q where p,q are integers.

Then 2^(p/q) = 3

Therefore 2^p = 3^q

The left side is even (for p > 0)

The right side is odd

This is a contradiction.

Therefore log₂(3) is irrational.

c) Original proof is essentially correct but needs more rigor:

Assume for contradiction that n is the largest integer.

Then n+1 is also an integer (by closure of integers under addition)

And n+1 > n (by properties of real numbers)

This contradicts n being the largest integer.

Therefore no largest integer exists.

Part B: Intermediate Proofs (40 points)

3. Main Proofs (20 points)

a) If a is rational and ab is rational, then either b is rational or a = 0.

Proof:

Assume for contradiction that:

- a is rational and ab is rational

- b is irrational

- a ≠ 0

Since a ≠ 0 and is rational, write a = p/q where p,q ≠ 0 are integers.

Since ab is rational, write ab = m/n where m,n ≠ 0 are integers.

Then: ab = (p/q)b = m/n

Therefore b = (mq)/(pn)

Since p,q,m,n are integers and p,n ≠ 0, (mq)/(pn) is rational.

This means b is rational, contradicting our assumption.

Therefore either b must be rational or a must be 0.

b) There are no positive integers x and y satisfying x² = 2y² + 1.

Proof:

Assume for contradiction that such positive integers x,y exist.

Then x² - 2y² = 1

This means x² is odd, so x is odd.

Let x = 2k + 1 for some integer k.

Then (2k + 1)² = 2y² + 1

4k² + 4k + 1 = 2y² + 1

4k² + 4k = 2y²

2k(2k + 2) = 2y²

k(2k + 2) = y²

Therefore y² is even, so y is even.

Let y = 2m for some integer m.

Then k(2k + 2) = 4m²

k(k + 1) = 2m²

The left side k(k + 1) is the product of consecutive integers, so one must be even.

This means 2m² is divisible by 2 twice.

But this means y must be even twice, leading back to the same condition.

This process continues infinitely, contradicting y being a positive integer.

Therefore no such x and y exist.

c) Between any two real numbers there is an irrational number.

Proof:

Let a < b be real numbers.

Assume for contradiction that there are no irrational numbers between a and b.

Let r = √2 × (a + b)/2

If r were rational, then:

(r - a)/(b - a) would be rational (as it's a ratio of rational expressions)

But this ratio equals (√2 - 1)/2, which is irrational

Therefore r must be irrational

If a < r < b, we're done

If not, then r ≤ a or r ≥ b

But |r - (a + b)/2| = |√2 - 1| × |b - a|/2 < |b - a|

This contradicts r being outside [a,b]

Therefore there must be an irrational number between a and b.

d) The equation x³ + x + 1 = 0 has no rational solutions.

Proof:

Assume for contradiction that x = p/q is a solution, where p,q are coprime integers.

Then (p/q)³ + (p/q) + 1 = 0

Multiply by q³: p³ + q²p + q³ = 0

Therefore q³ = -(p³ + q²p)

So q³ = -p(p² + q²)

This means p divides q³

Since p and q are coprime, p must divide 1

So p = ±1

Substituting back:

If p = 1: 1 + 1 + 1 = 3 ≠ 0

If p = -1: -1 - 1 + 1 = -1 ≠ 0

Therefore no rational solution exists.

4. Additional Proofs (20 points)

a) For any sets A and B, if A ⊆ B and B ⊆ A, then A = B.

Proof:

Assume for contradiction that A ≠ B despite A ⊆ B and B ⊆ A.

Then there must exist an element x such that either:

(1) x ∈ A but x ∉ B, or

(2) x ∈ B but x ∉ A

If case (1): Since A ⊆ B, all elements of A must be in B

This contradicts x ∈ A but x ∉ B

If case (2): Since B ⊆ A, all elements of B must be in A

This contradicts x ∈ B but x ∉ A

Since both possible cases lead to contradiction, A = B must be true.

b) There do not exist positive integers x, y, and z satisfying x² + y² = 3z².

Proof:

Assume for contradiction such integers exist.

Without loss of generality, assume x, y, z are in lowest terms.

x² + y² = 3z²

If any prime p divides both x and y:

- It would divide the left side twice

- Therefore would have to divide z twice

- This contradicts lowest terms assumption

So x and y are coprime

Consider this equation modulo 3:

x² + y² ≡ 0 (mod 3)

But squares modulo 3 can only be 0 or 1:

0² ≡ 0 (mod 3)

1² ≡ 1 (mod 3)

2² ≡ 1 (mod 3)

Therefore the sum of two squares mod 3 can only be 0, 1, or 2

The only way to get 0 is if both x and y are divisible by 3

This contradicts x and y being coprime.

Therefore no such solution exists.

c) If x is irrational, then x² is either irrational or a non-perfect square rational number.

Proof:

Let x be irrational.

Assume for contradiction that x² = n² for some integer n.

Then x = ±n

This means x is rational (or -x is rational)

This contradicts x being irrational

Therefore x² cannot be a perfect square rational number

Now assume x² is rational but not a perfect square

This doesn't lead to contradiction, so this case is possible

Therefore x² must be either irrational or a non-perfect square rational.

d) There are infinitely many prime numbers of the form 4k + 3.

Proof:

Assume for contradiction there are finitely many such primes: p₁, p₂, ..., pₙ

Let N = 4(p₁p₂...pₙ) - 1

Note that N is of the form 4k + 3

N is either prime or has a prime factor

This prime factor must be of form 4k + 1 or 4k + 3

It cannot be of form 4k + 1 because:

- Products of numbers of form 4k + 1 are of form 4k + 1

- N ≡ 3 (mod 4)

But N is not divisible by any pᵢ (leaves remainder -1)

Therefore N or its prime factor is a new prime of form 4k + 3

This contradicts our list being complete

Therefore infinitely many such primes exist.

Part C: Advanced Applications (30 points)

5. Proof Strategy Analysis (15 points)

a) The product of a nonzero rational number and an irrational number is irrational.

Proof by contradiction is appropriate here:

Proof:

Let r ≠ 0 be rational and x be irrational.

Assume for contradiction that rx is rational.

Then x = rx/r (since r ≠ 0)

Since r ≠ 0, rx/r is a ratio of rationals

Therefore x would be rational

This contradicts x being irrational

Therefore rx must be irrational.

b) If a and b are real numbers and a < b, then (a + b)/2 > a.

Here, direct proof would be better as it's more straightforward:

Direct proof:

Given a < b

Add a to both sides: 2a < a + b

Divide both sides by 2: a < (a + b)/2

Therefore (a + b)/2 > a

c) Every nonempty finite set of real numbers has a maximum element.

Direct proof by induction would be more natural, but here's why contradiction also works:

Proof by contradiction:

Let S be a nonempty finite set of real numbers.

Assume S has no maximum element.

Let x₁ ∈ S (exists as S is nonempty)

Then there exists x₂ ∈ S with x₂ > x₁

And x₃ ∈ S with x₃ > x₂

This process continues indefinitely

This creates an infinite sequence of distinct elements in S

This contradicts S being finite

Therefore S must have a maximum element.

6. Number Theory Applications (15 points)

a) If n is a positive integer and n! + 1 is prime, then n = 3.

Proof:

Assume for contradiction that n ≠ 3 and n! + 1 is prime.

If n = 1: 1! + 1 = 2

If n = 2: 2! + 1 = 3

If n = 4: 4! + 1 = 25 = 5²

If n ≥ 5: n! + 1 is divisible by both 2 and 3:

- n! is divisible by both 2 and 3

- Therefore n! + 1 ≡ 1 (mod 2) and ≡ 1 (mod 3)

- n! + 1 > 5 and composite

This contradicts n! + 1 being prime unless n = 3.

Therefore n must equal 3.

b) There are infinitely many positive integers that cannot be expressed as the sum of three squares.

Proof:

Consider numbers of form 8k + 7.

Assume for contradiction some such number can be written as sum of three squares:

8k + 7 = x² + y² + z²

Modulo 8, squares can only be 0, 1, or 4

The sum of three such numbers modulo 8 can only be 0, 1, 2, 3, 4, 5, or 6

This contradicts our number being ≡ 7 (mod 8)

Since there are infinitely many numbers of form 8k + 7,

There are infinitely many numbers not expressible as sum of three squares.

c) There do not exist positive integers x and y satisfying 4x² - y² = 2.

Proof:

Assume for contradiction such x,y exist.

Then y² = 4x² - 2

y² ≡ -2 (mod 4)

But squares modulo 4 can only be 0 or 1

This is a contradiction.

Therefore no such x,y exist.

Extra Credit (10 points)

7. Twin Primes

This is a famous unsolved problem - the Twin Prime Conjecture remains unproven. However, we can prove a weaker statement:

Proof that there are infinitely many n where either n or n+2 is prime:

Let's assume for contradiction there is a largest such n.

Let p₁, ..., pₖ be all the primes up to this largest value.

Consider N = (p₁ × ... × pₖ × 30)! + 31

and M = N + 2

Note that N ≡ 1 (mod p) for all primes p ≤ 30

Either N or M must have a prime factor > 30

This prime factor forms a larger value of n

Contradicting our assumption

Therefore no largest such n exists.

Note: This doesn't prove the Twin Prime Conjecture, only a weaker result. Full credit should be given for explaining why this is an open problem and providing this or a similar partial result.

Lecture: Proof by Mathematical Induction 

After exploring how contradiction can help us prove statements indirectly, we turn to another powerful technique that allows us to establish properties that hold for all natural numbers. Mathematical induction provides a systematic way to prove statements about an infinite sequence of cases by checking a base case and showing that the truth propagates forward.

1. The Core Principle

Consider trying to prove that a property holds for all natural numbers. It might seem impossible to verify infinitely many cases, but induction gives us a clever workaround. The principle states that if:

1) We can prove the property holds for a starting value (usually 0 or 1)

2) We can prove that whenever it holds for some number k, it must also hold for k+1

Then the property must hold for all natural numbers from our starting value onward.

Think of it like climbing an infinite ladder. If you can reach the first rung, and you know that from any rung you can always reach the next one, then you can climb as high as you want.

2. A Simple First Example

Let's prove that for all natural numbers n ≥ 1, the sum of the first n natural numbers is n(n+1)/2.

In other words, we want to prove: 1 + 2 + 3 + ... + n = n(n+1)/2

Base Case (n = 1):

When n = 1, the left side is simply 1

The right side is 1(1+1)/2 = 1

Therefore the formula holds for n = 1

Inductive Step:

Assume the formula holds for some k ≥ 1 (Inductive Hypothesis)

That is: 1 + 2 + ... + k = k(k+1)/2

We need to prove it holds for k+1:

1 + 2 + ... + k + (k+1)

= [k(k+1)/2] + (k+1) (using inductive hypothesis)

= [k(k+1) + 2(k+1)]/2

= (k² + k + 2k + 2)/2

= (k² + 3k + 2)/2

= (k+1)(k+2)/2

= (k+1)((k+1)+1)/2

This is exactly the formula we want for n = k+1

Therefore, by mathematical induction, the formula holds for all n ≥ 1.

3. Understanding the Logic

Why does induction work? Consider what we've shown:

- We know the statement is true for n = 1

- We know that if it's true for n = k, then it's true for n = k+1

- Therefore:

 - It's true for n = 1

 - So it must be true for n = 2

 - So it must be true for n = 3

 - And so on, indefinitely

The power of induction lies in this chain of implications that extends infinitely far.

4. A More Complex Example

Let's prove that for all n ≥ 1, 7ⁿ - 4ⁿ is divisible by 3.

Base Case (n = 1):

7¹ - 4¹ = 7 - 4 = 3

This is clearly divisible by 3

Inductive Step:

Assume 7ᵏ - 4ᵏ is divisible by 3 for some k ≥ 1

That is, 7ᵏ - 4ᵏ = 3m for some integer m

Consider 7ᵏ⁺¹ - 4ᵏ⁺¹:

7ᵏ⁺¹ - 4ᵏ⁺¹ = 7·7ᵏ - 4·4ᵏ

= 7·7ᵏ - 4·4ᵏ + 4·7ᵏ - 4·7ᵏ (adding and subtracting 4·7ᵏ)

= 7ᵏ(7-4) + 4(7ᵏ - 4ᵏ)

= 3·7ᵏ + 4(3m) (using inductive hypothesis)

= 3(7ᵏ + 4m)

Since 7ᵏ + 4m is an integer, this shows 7ᵏ⁺¹ - 4ᵏ⁺¹ is divisible by 3.

Therefore, by induction, 7ⁿ - 4ⁿ is divisible by 3 for all n ≥ 1.

5. Strong Induction

Sometimes we need a more powerful form of induction where our inductive hypothesis assumes the property holds for all values up to k, not just for k itself. This is called strong induction.

Example: Let's prove that every integer greater than 1 can be factored as a product of primes.

Base Case (n = 2):

2 is already prime, so this is true.

Inductive Step:

Assume that every integer from 2 to k can be factored as a product of primes.

Consider k+1.

If k+1 is prime, we're done.

If k+1 is composite, then k+1 = ab where 1 < a,b < k+1

By our inductive hypothesis, a and b can each be factored as products of primes

Therefore k+1 can be factored as a product of primes.

Therefore, by strong induction, every integer greater than 1 can be factored as a product of primes.

6. Common Mistakes to Avoid

a) Incomplete Base Case:

When proving P(n) for n ≥ 0, don't forget to check n = 0

Example: n² ≥ n might be your inductive step, but fails for n = 0

b) Weak Inductive Hypothesis:

Don't assume less than you're proving

Example: When proving an equality, don't just assume ≤ in your inductive hypothesis

c) Backwards Reasoning:

Make sure you're proving P(k) → P(k+1), not the reverse

Example: Don't start with what you want and work backwards unless you ensure all steps are reversible

7. Choosing the Right Base Case

Sometimes we need to start our induction at a value other than 1. Consider proving that for n ≥ 4, 2ⁿ > n².

The statement is false for n = 1,2,3:

When n = 1: 2¹ = 2, 1² = 1 (true but not part of claim)

When n = 2: 2² = 4, 2² = 4 (true but not part of claim)

When n = 3: 2³ = 8, 3² = 9 (false)

Base Case (n = 4):

2⁴ = 16 > 16 = 4²

Inductive Step:

Assume 2ᵏ > k² for some k ≥ 4

Consider k+1:

2ᵏ⁺¹ = 2·2ᵏ > 2k²

Need to show: 2k² > (k+1)²

2k² = 2k² > k² + 2k + 1 = (k+1)²

This is true for k ≥ 4

Therefore, by induction, 2ⁿ > n² for all n ≥ 4.

8. Applications Beyond Numbers

Induction isn't limited to numerical properties. It can be used to prove statements about any well-ordered set - that is, any set where each non-empty subset has a least element.

Example: Prove that any finite binary tree with n leaves has n-1 internal nodes.

Base Case (n = 1):

A tree with 1 leaf has 0 internal nodes: 1-1 = 0

Inductive Step:

Consider a tree with k+1 leaves

It must have been formed by joining two smaller trees

Let one have i leaves and the other have j leaves where i+j = k+1

By inductive hypothesis, they have i-1 and j-1 internal nodes respectively

The new tree adds one more internal node (the root)

Total internal nodes = (i-1) + (j-1) + 1 = i + j - 1 = k

Therefore, by induction, the formula holds for all n ≥ 1.

9. Looking Ahead

In our next`
    },
    {
      id: "section-6",
      title: "Section 6",
      content: `section, we'll explore structural induction, which extends these ideas to prove properties about recursively defined structures like lists, trees, and formal languages. The core principle remains the same - prove a base case and show that truth propagates through the structure - but the "steps" become more abstract.

Homework Assignment: Mathematical Induction

Part A: Basic Understanding (30 points)

1. (15 points) Prove each of the following using mathematical induction:

a) For all n ≥ 1: 1² + 2² + ... + n² = n(n+1)(2n+1)/6

b) For all n ≥ 1: 1·1! + 2·2! + ... + n·n! = (n+1)! - 1

c) For all n ≥ 0: 3 divides 4ⁿ - 1

2. (15 points) For each "proof" below, identify any errors and write a correct proof:

a) "Proof that n < 2ⁿ for all n ≥ 0:

Base case: 0 < 2⁰ = 1

Assume k < 2ᵏ

Then k+1 < 2ᵏ + 1 < 2ᵏ⁺¹

Therefore true for all n."

b) "Proof that all horses are the same color:

Base case: one horse is the same color as itself

Assume n horses are the same color

Add a new horse, it must be same color as others

Therefore true for n+1 horses"

c) "Proof that 2ⁿ ≥ n² for all n:

Base case: When n = 2, 2² = 4 ≥ 4 = 2²

Assume true for k

Then 2ᵏ⁺¹ = 2·2ᵏ ≥ 2k² > (k+1)²

Therefore true for k+1"

Part B: Technical Analysis (40 points)

3. (20 points) Prove each of the following:

a) For all n ≥ 1, 11ⁿ - 6ⁿ is divisible by 5

b) For all n ≥ 1, the sum of the first n odd numbers is n²

c) For all n ≥ 3, a convex polygon with n sides can be divided into n-2 triangles by drawing non-intersecting diagonals

d) For all n ≥ 0, (1 + x)ⁿ ≥ 1 + nx when x > -1

4. (20 points) Use strong induction to prove:

a) Every positive integer can be written as a sum of distinct powers of 2

b) In any set of n integers, there are two that have the same remainder when divided by n

c) A 2ⁿ × 2ⁿ board with any one square removed can be tiled by L-shaped pieces covering three squares each

d) Every positive integer greater than 11 can be written as a sum of 6s and 9s

Part C: Applications (30 points)

5. (15 points) For each statement, determine whether induction is an appropriate proof technique. If it is, outline the proof strategy. If not, explain why and suggest an alternative approach:

a) The product of any n consecutive integers is divisible by n!

b) Between any two rational numbers there is another rational number

c) A tree with n vertices has n-1 edges

6. (15 points) Prove by induction:

a) In any valid arrangement of parentheses (like "((())())" but not ")("), the number of left parentheses equals the number of right parentheses

b) Any binary tree with n leaves has 2n-1 total nodes

c) The nth Fibonacci number is less than 2ⁿ for n > 3

Extra Credit (10 points)

7. Use mathematical induction to prove that for any finite set with n elements, the number of subsets is 2ⁿ. Then use this to prove that for any infinite set A, |P(A)| > |A| where P(A) is the power set of A.

 Answer Key: Mathematical Induction

Part A: Basic Understanding (30 points)

1. Basic Proofs (15 points)

a) Prove: 1² + 2² + ... + n² = n(n+1)(2n+1)/6

Proof:

Base case (n = 1):

Left side = 1² = 1

Right side = 1(2)(3)/6 = 1

Inductive step:

Assume true for k: 1² + 2² + ... + k² = k(k+1)(2k+1)/6

For k+1:

Left side = k(k+1)(2k+1)/6 + (k+1)²

= [k(k+1)(2k+1) + 6(k+1)²]/6

= [2k³ + 3k² + k + 6k² + 12k + 6]/6

= [2k³ + 9k² + 13k + 6]/6

= (k+1)(k+2)(2k+3)/6

This matches our formula with n = k+1.

Therefore by induction, formula holds for all n ≥ 1.

b) Prove: 1·1! + 2·2! + ... + n·n! = (n+1)! - 1

Proof:

Base case (n = 1):

Left side = 1·1! = 1

Right side = 2! - 1 = 1

Inductive step:

Assume true for k: 1·1! + 2·2! + ... + k·k! = (k+1)! - 1

For k+1:

Left side = [(k+1)! - 1] + (k+1)(k+1)!

= (k+1)! - 1 + (k+1)(k+1)!

= (k+1)! - 1 + (k+2)(k+1)! - (k+1)!

= (k+2)! - 1

This matches our formula with n = k+1.

Therefore true for all n ≥ 1.

c) Prove: 3 divides 4ⁿ - 1 for all n ≥ 0

Proof:

Base case (n = 0):

4⁰ - 1 = 1 - 1 = 0 is divisible by 3

Inductive step:

Assume 4ᵏ - 1 = 3m for some integer m

Consider 4ᵏ⁺¹ - 1:

4ᵏ⁺¹ - 1 = 4·4ᵏ - 1

= 4(3m + 1) - 1

= 12m + 4 - 1

= 12m + 3

= 3(4m + 1)

Therefore divisible by 3.

By induction, true for all n ≥ 0.

2. Error Analysis (15 points)

a) The "proof" that n < 2ⁿ has invalid step:

k+1 < 2ᵏ + 1 doesn't follow from k < 2ᵏ

Correct proof:

Base case (n = 0): 0 < 2⁰ = 1

Inductive step:

Assume k < 2ᵏ for some k ≥ 0

Then k + 1 < 2ᵏ + 1 ≤ 2ᵏ + 2ᵏ = 2ᵏ⁺¹

Therefore k + 1 < 2ᵏ⁺¹

By induction, true for all n ≥ 0.

b) The "horses same color" proof fails because:

- When n = 2, can't use one horse to bridge comparison

- Need to be able to compare all horses simultaneously

- Base case insufficient

This statement is actually false, so no correct proof exists.

c) The "2ⁿ ≥ n²" proof has multiple issues:

- Wrong base case (fails for n = 1)

- Invalid step assuming 2k² > (k+1)²

- Need to start at higher n

Correct proof should start at n = 4:

Base case (n = 4): 2⁴ = 16 > 16 = 4²

Inductive step:

Assume 2ᵏ ≥ k² for some k ≥ 4

Then 2ᵏ⁺¹ = 2·2ᵏ ≥ 2k²

Need to show 2k² > (k+1)²

2k² = 2k² > k² + 2k + 1 = (k+1)² for k ≥ 4

Therefore true for k+1

By induction, true for all n ≥ 4.

Part B: Technical Analysis (40 points)

3. Main Proofs (20 points)

a) Prove: 11ⁿ - 6ⁿ is divisible by 5 for all n ≥ 1

Proof:

Base case (n = 1):

11¹ - 6¹ = 11 - 6 = 5 is divisible by 5

Inductive step:

Assume 11ᵏ - 6ᵏ = 5m for some integer m

Consider 11ᵏ⁺¹ - 6ᵏ⁺¹:

= 11·11ᵏ - 6·6ᵏ

= 11·11ᵏ - 6·6ᵏ + 6·11ᵏ - 6·11ᵏ

= 11ᵏ(11-6) + 6(11ᵏ - 6ᵏ)

= 5·11ᵏ + 6(5m)

= 5(11ᵏ + 6m)

This shows 11ᵏ⁺¹ - 6ᵏ⁺¹ is divisible by 5.

Therefore, by induction, true for all n ≥ 1.

b) Prove: Sum of first n odd numbers is n²

Proof:

Base case (n = 1):

First odd number is 1 = 1² 

Inductive step:

Assume sum of first k odd numbers is k²

The (k+1)th odd number is 2k+1

Sum of first k+1 odd numbers:

= k² + (2k+1)

= k² + 2k + 1

= (k+1)²

Therefore true for k+1

By induction, true for all n ≥ 1.

c) Prove: n-sided convex polygon can be divided into n-2 triangles (n ≥ 3)

Proof:

Base case (n = 3):

A triangle needs 3-2 = 1 triangles (already is one)

Inductive step:

Assume true for all k-sided polygons where 3 ≤ k ≤ n

Consider (n+1)-sided polygon P

Draw diagonal from vertex v₁ to vₙ₋₁

This:

- Creates triangle v₁vₙvₙ₋₁

- Leaves n-sided polygon

- By inductive hypothesis, can divide n-sided part into n-2 triangles

- Total triangles: (n-2) + 1 = (n+1)-2

Therefore true for n+1

By induction, true for all n ≥ 3.

d) Prove: (1 + x)ⁿ ≥ 1 + nx when x > -1

Proof:

Base case (n = 0):

(1 + x)⁰ = 1 ≥ 1 + 0·x = 1

Inductive step:

Assume (1 + x)ᵏ ≥ 1 + kx for some k ≥ 0

Consider (1 + x)ᵏ⁺¹:

= (1 + x)(1 + x)ᵏ

≥ (1 + x)(1 + kx)

= 1 + (k+1)x + kx²

≥ 1 + (k+1)x (since x² > -x when x > -1)

Therefore true for k+1

By induction, true for all n ≥ 0.

4. Strong Induction Proofs (20 points)

a) Prove: Every positive integer can be written as sum of distinct powers of 2

Proof:

Base case (n = 1): 1 = 2⁰

Inductive step:

Assume true for all numbers less than k

Let 2ᵐ be largest power of 2 not exceeding k

Then k - 2ᵐ < k

By inductive hypothesis, k - 2ᵐ can be written as sum of distinct powers of 2

All these powers must be less than 2ᵐ

Therefore k can be written as sum of distinct powers of 2

By strong induction, true for all n ≥ 1.

Part B: Technical Analysis (continued)

4. Strong Induction Proofs (continued)

b) Prove: In any set of n integers, there are two that have the same remainder when divided by n

Proof:

Base case (n = 1): Trivial as all numbers have remainder 0

Inductive step:

Let a₁, ..., aₙ₊₁ be n+1 integers

When divided by n+1, each number gives remainder 0, 1, ..., or n

There are n+1 numbers but only n+1 possible remainders

By pigeonhole principle, two numbers must share same remainder

Therefore by strong induction, true for all n ≥ 1.

c) Prove: A 2ⁿ × 2ⁿ board with any square removed can be tiled by L-pieces

Proof:

Base case (n = 1): 2×2 board with one square removed can be covered by one L-piece

Inductive step:

Assume true for all k < n

Consider 2ⁿ × 2ⁿ board with one square removed

Divide into four 2ⁿ⁻¹ × 2ⁿ⁻¹ quadrants

One quadrant contains removed square

Place L-piece at center covering one square from each other quadrant

Now each quadrant effectively has one square removed

By inductive hypothesis, each can be tiled

Therefore whole board can be tiled

By strong induction, true for all n ≥ 1.

d) Prove: Every integer > 11 can be written as sum of 6s and 9s

Proof:

Base cases: 

Check 12 = 2×6

13 = 9 + 4 impossible

14 = 14 impossible

15 = 9 + 6

16 = 16 impossible

17 = 17 impossible

18 = 3×6

19 = 19 impossible

20 = 2×6 + 8 impossible

Need to check through n = 43 to establish pattern

Then show n+6 always possible if n possible

Therefore by strong induction, true for all n > 43.

Part C: Applications (30 points)

5. Proof Strategy Analysis (15 points)

a) "Product of n consecutive integers divisible by n!"

Induction is appropriate here:

Base case (n = 1): Single integer is divisible by 1!

Inductive step:

Assume true for k

For k+1 consecutive integers:

- Previous k numbers give multiple of k!

- New number contributes factor k+1

- Therefore product divisible by (k+1)!

b) "Between any two rationals there is another rational"

Induction NOT appropriate because:

- No natural ordering parameter

- Statement about continuous structure

- Better approach: direct construction (average)

c) "Tree with n vertices has n-1 edges"

Induction appropriate:

Base case (n = 1): Single vertex has 0 edges

Inductive step:

Adding vertex requires one new edge

If Tₖ has k-1 edges, Tₖ₊₁ has k edges

6. Advanced Applications (15 points)

a) Prove: Valid parentheses have equal numbers of left and right

Proof:

Base case (n = 0): Empty string has 0 of each

Inductive step:

Assume true for all shorter valid strings

Any valid string S can be written as:

- Either (A) where A is valid

- Or AB where A,B are valid

In both cases, inductive hypothesis gives result

Therefore by structural induction, true for all valid strings.

b) Prove: Binary tree with n leaves has 2n-1 total nodes

Proof:

Base case (n = 1): Single leaf is one node

Inductive step:

Assume true for all trees with < n leaves

Any n-leaf tree splits into:

- Left subtree with k leaves

- Right subtree with n-k leaves

By hypothesis:

Left has 2k-1 nodes

Right has 2(n-k)-1 nodes

Total: 2k-1 + 2(n-k)-1 + 1 = 2n-1

By strong induction, true for all n ≥ 1.

c) Prove: nth Fibonacci number < 2ⁿ for n > 3

Proof:

Base cases:

F(4) = 3 < 16 = 2⁴

F(5) = 5 < 32 = 2⁵

Inductive step:

Assume true for all k where 3 < k ≤ n

Then Fₙ₊₁ = Fₙ + Fₙ₋₁ < 2ⁿ + 2ⁿ⁻¹ < 2ⁿ⁺¹

Therefore by induction, true for all n > 3.

Extra Credit (10 points)

7. Subset counting and infinite sets:

First prove |P(n)| = 2ⁿ by induction:

Base case (n = 0): Empty set has one subset

Inductive step:

Adding element x to n-element set:

- Each old subset S creates new subset S∪{x}

- Therefore doubles number of subsets

- If |P(n)| = 2ⁿ then |P(n+1)| = 2ⁿ⁺¹

For infinite set A:

- Can construct injection f: A → P(A) by f(a) = {a}

- By Cantor's argument, no bijection possible:

 - Given g: A → P(A), consider S = {a ∈ A | a ∉ g(a)}

 - S ∈ P(A) but S ≠ g(a) for any a

- Therefore |P(A)| > |A|

Lecture: Structural Induction - Reasoning About Recursive Structures

After exploring mathematical induction over natural numbers, we now turn to a powerful generalization that allows us to prove properties about recursively defined structures like lists, trees, expressions, and formal languages. Structural induction lets us verify properties by following the recursive structure of our definitions.

1. The Core Idea

Just as mathematical induction works by showing that a property propagates from one number to the next, structural induction works by showing that a property propagates through the construction rules of a recursive definition. The key insight is that any instance of a recursively defined structure must have been built up from base cases using construction rules - so if our property holds for base cases and is preserved by construction, it must hold universally.

Let's start with a simple example: binary trees. A binary tree is defined recursively as either:

- An empty tree (base case), or

- A node containing a value and two binary trees (left and right subtrees)

To prove a property P holds for all binary trees, we need to show:

1. P holds for the empty tree

2. If P holds for subtrees T₁ and T₂, then P holds for any tree built from them

2. A First Example

Let's prove that the number of leaves in a binary tree is one more than the number of nodes with exactly one child.

Base Case:

- Empty tree has one leaf (the empty node) and no single-child nodes

- 1 = 0 + 1, so property holds

Inductive Step:

Assume property holds for any subtrees T₁ and T₂

Let T be a tree with root R and subtrees T₁, T₂

Let L(T) be number of leaves and S(T) be number of single-child nodes

Case 1: Both subtrees empty

- T has one leaf (R) and no single-child nodes

- 1 = 0 + 1, so property holds

Case 2: One subtree (say T₁) non-empty

- R is a single-child node

- L(T) = L(T₁)

- S(T) = S(T₁) + 1

- By inductive hypothesis: L(T₁) = S(T₁) + 1

- Therefore L(T) = S(T) + 1

Case 3: Both subtrees non-empty

- R has two children

- L(T) = L(T₁) + L(T₂)

- S(T) = S(T₁) + S(T₂)

- By inductive hypothesis:

 - L(T₁) = S(T₁) + 1

 - L(T₂) = S(T₂) + 1

- Therefore L(T) = S(T) + 1

By structural induction, property holds for all binary trees.

3. Recursive Data Types

Structural induction works on any recursively defined type. Here's a simple definition of arithmetic expressions:

'''

Expr ::= Number

 | Variable

 | (Expr + Expr)

 | (Expr * Expr)

'''

Let's prove that any arithmetic expression built this way has equal numbers of left and right parentheses.

Base Cases:

- Number: has 0 left and 0 right parentheses

- Variable: has 0 left and 0 right parentheses

Inductive Step:

Assume property holds for expressions E₁ and E₂

For (E₁ + E₂):

- Left parens = Left(E₁) + Left(E₂) + 1

- Right parens = Right(E₁) + Right(E₂) + 1

- By hypothesis: Left(E₁) = Right(E₁) and Left(E₂) = Right(E₂)

- Therefore totals are equal

Same argument works for (E₁ * E₂)

By structural induction, property holds for all expressions.

4. Lists and Sequences

Consider lists defined recursively as:

- Empty list [], or

- Element x followed by list L, written x:L

A common pattern in structural induction on lists is:

1. Prove property for empty list

2. Assume property holds for list L and show it holds for x:L

Example: Prove that reversing a list twice gives the original list.

Base Case:

reverse(reverse([])) = reverse([]) = []

Inductive Step:

Assume reverse(reverse(L)) = L for some list L

Consider list x:L

reverse(reverse(x:L))

= reverse(append(reverse(L), [x])) [by definition of reverse]

= reverse([x]) append reverse(reverse(L)) [by property of reverse]

= [x] append L [by inductive hypothesis]

= x:L

Therefore by structural induction, reverse(reverse(L)) = L for all lists L.

5. Context and Substitution

Some proofs require us to reason about structures with "holes" that can be filled. For example, in logic we might define formulas:

'''

Formula ::= Variable

 | (Formula ∧ Formula)

 | (Formula ∨ Formula)

 | ¬Formula

'''

A context is a formula with a hole, written C[]. We can prove properties about what happens when we fill that hole.

Example: Prove that double negation elimination preserves truth value in any context.

Base Case:

- Context is just the hole []

- ¬¬P ⟺ P directly by definition

Inductive Step:

Assume property holds for contexts C₁[], C₂[]

For C[] = (C₁[] ∧ C₂[]):

- (C₁[¬¬P] ∧ C₂[¬¬P]) ⟺ (C₁[P] ∧ C₂[P]) [by hypothesis]

Similar for ∨ and ¬

Therefore by structural induction, double negation elimination preserves truth in any context.

6. Grammar Rules and Languages

Structural induction is particularly useful for proving properties of formal languages defined by grammars. The construction follows the production rules.

Example: Consider balanced parentheses defined by:

'''

B ::= ε (empty string)

 | (B) (wrapped)

 | B B (concatenated)

'''

Let's prove every string in B has equal numbers of left and right parentheses.

Base Case:

ε has 0 of each

Inductive Step:

Assume property holds for strings S, T in B

For (S):

- Adds one left and one right to balanced string

- Therefore balanced

For ST:

- Concatenates two balanced strings

- Sum of balanced counts is balanced

By structural induction, property holds for all strings in B.

7. Common Patterns and Pitfalls

Key patterns in structural induction:

a) Multiple Base Cases

- Need to check all minimal structures

- Missing a base case invalidates proof

b) Multiple Constructors

- Need to handle all ways to build larger structures

- Each constructor gets its own case in inductive step

c) Nested Induction

- Sometimes need mathematical induction within structural

- Keep track of which induction is being used where

Common mistakes:

a) Weak Inductive Hypothesis

- Assuming less than what you're proving

- Need full property for substructures

b) Missing Cases

- Forgetting some way to construct structures

- Need exhaustive coverage

c) Circular Reasoning

- Using what you're proving in the proof

- Keep track of what's known vs. assumed

8. Applications

Structural induction appears throughout computer science:

a) Program Verification

- Proving properties of recursive functions

- Verifying data structure invariants

- Checking type safety

b) Compiler Design

- Proving correctness of transformations

- Verifying optimization rules

- Type checking algorithms

c) Protocol Verification

- Proving properties of recursive protocols

- Verifying security properties

- Checking message formats

9. Looking Ahead

Having covered direct proof, contradiction, mathematical induction, and structural induction, we have a solid foundation for rigorous mathematical reasoning. These techniques will be essential as we explore more advanced topics in logic and formal systems.

 Homework Assignment: Structural Induction

Part A: Basic Understanding (30 points)

1. (15 points) Use structural induction to prove each property:

a) The height of a binary tree is always less than the number of nodes

b) For any arithmetic expression E built from numbers and + operators, the value of E equals the sum of all numbers in E

c) In a binary tree, the number of nodes is equal to the sum of the degrees of all nodes (where a node's degree is its number of children)

2. (15 points) For each "proof" below, identify any errors and provide a correct proof:

a) "Proof that every binary tree has an odd number of nodes:

Base case: Empty tree has 0 nodes (odd)

For tree with root and subtrees T₁, T₂:

Total nodes = nodes(T₁) + nodes(T₂) + 1

By hypothesis these are all odd

Sum of odds plus 1 is odd

Therefore true for all trees"

b) "Proof that height(reverse(L)) = height(L) for all binary trees:

Base case: Empty tree has height 0

Assume true for subtrees T₁, T₂

Therefore true for tree with these subtrees"

c) "Proof that all lists can be sorted:

Base case: Empty list is sorted

Assume we can sort list L

Then we can sort x:L by inserting x

Therefore all lists can be sorted"

Part B: Advanced Applications (40 points)

3. (20 points) For each recursively defined structure, prove the stated property:

a) For the grammar of balanced parentheses:

'''

B ::= ε | (B) | BB

'''

Prove that any string in B has even length

b) For binary trees with integer values:

Show that the sum of values at depth d is at most 2^d times the root's value

c) For the arithmetic expressions:

'''

E ::= num | E + E | E * E

'''

Prove that evaluating E without parentheses gives the same result regardless of order

d) For lists of numbers:

Prove that reversing a sorted list preserves sortedness

4. (20 points) Use structural induction to prove:

a) In any binary search tree, the inorder traversal produces elements in sorted order

b) For regular expressions built from letters using only concatenation and star:

'''

R ::= a | RR | R*

'''

Prove that if a string w is matched by R, then all substrings of w are also matched by R*

c) For lambda calculus terms:

'''

T ::= x | λx.T | T T

'''

Prove that the number of λ's equals the number of bound variables

d) For propositional formulas built from variables using ∧,∨,¬:

Prove that any formula containing n variables has at most 2ⁿ different truth values

[Continuing Homework Assignment...]

Part C: Complex Structures (30 points)

5. (15 points) Consider the following recursive data type for representing XML-like documents:

'''

Doc ::= Text(string)

 | Element(name, [Doc]) // Element with name and list of sub-documents

 | Sequence([Doc]) // Sequential documents

'''

Prove each of the following properties:

a) The number of Text nodes equals the number of actual text strings in the rendered document

b) For any Doc d, depth(d) = 1 + maximum depth of its children (with depth(Text) = 0)

c) When you "flatten" a document (combine sequential texts, remove empty sequences), the content remains the same

6. (15 points) Consider a simple imperative programming language defined as:

'''

Stmt ::= Skip

 | Assign(var, expr)

 | If(cond, Stmt, Stmt)

 | While(cond, Stmt)

 | Sequence([Stmt])

'''

Prove:

a) Every properly terminating program has an execution path that takes exactly n steps, where n equals the "weight" of the program (Skip=1, Assign=1, If=weight(chosen_branch)+1, While=weight(body)*iterations+1)

b) The number of possible execution paths is finite if and only if the program contains no While statements

c) For any program P, the variables modified by P are exactly those appearing on the left side of Assign statements reachable in the control flow graph

Extra Credit (10 points)

7. Consider a Lisp-like language with the following abstract syntax:

'''

Expr ::= Number(n)

 | Symbol(s)

 | List([Expr])

'''

And define a substitution operation subst(new, old, expr) that replaces all occurrences of old with new in expr.

Prove that for any expressions e1, e2, e3:

subst(e1, e2, subst(e2, e3, expr)) = subst(e1, e3, expr)

when e2 does not appear in e3 or e1.

 Answer Key: Structural Induction

Part A: Basic Understanding (30 points)

1. Basic Properties (15 points)

a) Height less than number of nodes:

Proof:

Base case: Empty tree has height -1 and 0 nodes: -1 < 0

Inductive step:

Assume property holds for subtrees T₁, T₂

For tree T with these subtrees:

height(T) = 1 + max(height(T₁), height(T₂))

nodes(T) = 1 + nodes(T₁) + nodes(T₂)

By hypothesis:

height(T₁) < nodes(T₁)

height(T₂) < nodes(T₂)

Therefore:

height(T) = 1 + max(height(T₁), height(T₂))

< 1 + max(nodes(T₁), nodes(T₂))

< 1 + nodes(T₁) + nodes(T₂)

= nodes(T)

By structural induction, property holds for all trees.

b) Expression value equals sum of numbers:

Proof:

Base case: For number n, value is n and sum of numbers is n

Inductive step:

Assume property holds for expressions E₁, E₂

For E₁ + E₂:

value(E₁ + E₂) = value(E₁) + value(E₂)

= sum(numbers(E₁)) + sum(numbers(E₂)) [by hypothesis]

= sum(numbers(E₁ + E₂))

By structural induction, property holds for all expressions.

c) Sum of degrees equals number of nodes minus 1:

Proof:

Base case: Empty tree has 0 nodes and 0 total degree

 Single node has 1 node and 0 degree: 1 = 0 + 1

Inductive step:

Assume property holds for subtrees T₁, T₂

For tree T with root R and these subtrees:

Let d₁ = total degree in T₁

Let d₂ = total degree in T₂

Let n₁, n₂ = nodes in T₁, T₂

By hypothesis:

n₁ = d₁ + 1

n₂ = d₂ + 1

For new tree:

- Root adds degree = number of non-empty subtrees

- Total nodes = 1 + n₁ + n₂

- Total degree = d₁ + d₂ + degree(root)

- Equation holds because each child contributes exactly one to total degree

2. Error Analysis (15 points)

a) The "odd nodes" proof fails because:

- Base case is wrong (0 is even)

- Sum of odds isn't necessarily odd

- Needs to account for different cases of empty/non-empty subtrees

A property like this actually can't be proven because it's false:

Counterexample: A tree with two leaves has 3 nodes

b) The height/reverse proof fails because:

- Doesn't explain how reverse is defined

- Missing explicit inductive hypothesis

- No actual proof for inductive step

- Doesn't handle all cases

Correct proof would need:

- Clear definition of tree reverse operation

- Base case for empty tree

- Proper handling of single-child nodes

- Complete inductive step showing height preservation

c) The "all lists sortable" proof has issues:

- Doesn't specify what "sorted" means

- Doesn't prove insertion maintains sortedness

- Inductive hypothesis too weak

- Missing details about comparison/ordering

Correct proof:

Base case: Empty list is sorted (vacuously)

Inductive step:

Assume any list of length n can be sorted

Given list x:L of length n+1:

- By hypothesis, L can be sorted into L'

- Can insert x into L' maintaining order (prove this!)

- Result is sorted list of length n+1

Therefore by structural induction, all finite lists can be sorted.

3. Advanced Properties (20 points)

a) Balanced parentheses have even length:

Proof:

Base case: ε has length 0 (even)

Inductive step:

1) For (B): 

 - Adds two characters to B

 - If B has even length n

 - Then (B) has length n+2 (even)

2) For B₁B₂:

 - If B₁, B₂ have even lengths n₁, n₂

 - Then B₁B₂ has length n₁+n₂ (even)

Therefore by structural induction, all strings in B have even length.

b) Sum at depth d ≤ 2^d × root:

Proof:

Base case (d=0): Root value = 1 × root value

Inductive step:

Assume true for depth k

At depth k+1:

- Each node at depth k contributes up to 2 children

- Value of each child ≤ parent's value

- Therefore sum at depth k+1 ≤ 2 × sum at depth k

- ≤ 2 × (2^k × root) = 2^(k+1) × root

By structural induction, true for all depths.

 Answer Key: Structural Induction (continued)

c) Expression evaluation order irrelevant:

Proof:

Base case: Single number evaluates uniquely

Inductive step:

Case 1: E = E₁ + E₂

- By hypothesis, E₁ and E₂ evaluate uniquely to v₁, v₂

- Addition is associative and commutative

- Therefore E₁ + E₂ evaluates uniquely to v₁ + v₂

Case 2: E = E₁ * E₂

- Similar argument using associativity and commutativity of multiplication

- Note: Need to prove both + and * cases because they interact

Therefore by structural induction, any expression evaluates uniquely regardless of order.

d) Reversed sorted list remains sorted:

Proof:

Base case: Empty list and single-element list are trivially sorted in both directions

Inductive step:

Assume true for all lists of length < n

Let L be sorted list of length n

L = L₁ ++ [x] where L₁ is sorted and x is maximum element

By hypothesis, reverse(L₁) is sorted in descending order

x is less than all elements in reverse(L₁)

Therefore x:reverse(L₁) = reverse(L) is sorted in descending order

4. Binary Search Trees and More (20 points)

a) Inorder traversal of BST produces sorted sequence:

Proof:

Base case: Empty tree and single node are trivially sorted

Inductive step:

Assume property holds for subtrees T₁, T₂

For tree with root r and subtrees T₁, T₂:

- BST property ensures all elements in T₁ < r < all elements in T₂

- By hypothesis, inorder(T₁) and inorder(T₂) are sorted

- inorder(T) = inorder(T₁) ++ [r] ++ inorder(T₂)

- Concatenation of sorted sequences with proper ordering is sorted

b) R* matches all substrings if R matches string:

Proof:

Base case: For single letter a, only substrings are ε and a

Both matched by a*

Inductive step:

Case 1: R = R₁R₂

- If w matched by R₁R₂, splits into w = w₁w₂ where Rᵢ matches wᵢ

- By hypothesis, R₁* matches all substrings of w₁

- R₂* matches all substrings of w₂

- (R₁R₂)* matches all substrings of w₁w₂

Case 2: R = R₁*

Similar but uses fact that star operation is idempotent

c) Lambda terms bound variables equal lambda count:

Proof:

Base case: Variable has 0 of each

Inductive step:

Case 1: λx.T

- By hypothesis T has equal counts

- New λ adds one of each

Case 2: T₁ T₂

- By hypothesis each Tᵢ has equal counts

- Sum preserves equality

d) Formula truth values bounded by 2ⁿ:

Proof:

Base case: Variable has 2 possible values

Inductive step:

For φ with n variables:

- ¬φ has same number of possible values as φ

- φ₁ ∧ φ₂ has at most product of their possible values

- But total still bounded by 2ⁿ since variables shared

5. XML Document Properties (15 points)

a) Text nodes count:

Proof:

Base case: Text(s) has one text node and one string

Inductive step:

Case 1: Element(name, docs)

- Sum of text nodes in docs equals sum of strings

- No new text nodes added

Case 2: Sequence(docs)

- Similar to Element case

- Simple sum preservation

b) Depth calculation:

Proof:

Base case: depth(Text(s)) = 0

Inductive step:

Case 1: Element(name, docs)

- depth = 1 + max depth of docs

- Follows directly from definition

Case 2: Sequence(docs)

- depth = max depth of docs

- No nesting level added

c) Flattening preserves content:

Proof:

Base case: Text(s) flattens to itself

Inductive step:

Case 1: Element(name, docs)

- By hypothesis, flattening docs preserves content

- Element wrapper preserves structure

- Therefore content preserved

Case 2: Sequence(docs)

'''

flatten(Sequence([d1, d2, ..., dn])) =

 case d1 of

 Text(s1), d2 = Text(s2) → Sequence([Text(s1 + s2)] ++ rest)

 Empty → flatten(rest)

 _ → d1 ++ flatten(rest)

'''

Prove each case preserves content by induction on sequence length.

6. Programming Language Properties (15 points)

a) Execution steps equals weight:

Proof:

Base cases:

- Skip: 1 step = weight 1

- Assign: 1 step = weight 1

Inductive step:

Case 1: If(c, s1, s2)

- One step for condition

- By hypothesis, chosen branch takes weight(si) steps

- Total = 1 + weight(chosen_branch) = weight(If)

Case 2: While(c, s)

- Each iteration: 1 step for condition + weight(s) steps

- Total = iterations * (1 + weight(s)) = weight(While)

Case 3: Sequence

- Sum of weights = sum of steps by hypothesis

b) Finite paths iff no While:

Proof: (⇒)

By contradiction: if program has While, can construct infinite path if condition remains true

(⇐)

Without While, can prove finite paths by structural induction:

- Skip, Assign: single path

- If: union of branch paths

- Sequence: Cartesian product of statement paths

c) Modified variables:

Proof:

Base cases:

- Skip: modifies nothing

- Assign(v,e): modifies exactly {v}

Inductive step:

Case 1: If(c,s1,s2)

- Modified vars = union of branch modifications

- Reachable assigns exactly those in reachable branch

Case 2: While(c,s)

- Modified vars = vars modified in any iteration

- = vars modified in body if ever executed

Case 3: Sequence

- Union of modified vars in each statement

- Reachability preserved through sequence

Extra Credit (10 points)

7. Substitution properties:

Proof:

Base case 1: expr = Number(n)

- No substitution occurs

- Both sides equal original expression

Base case 2: expr = Symbol(s)

Case 2.1: s = e2

- Left: subst(e1,e2,e2) = e1

- Right: subst(e1,e3,e2) = e2 (since e2 ≠ e3)

Case 2.2: s = e3

- Left: subst(e1,e2,e3) = e3 (since e2 ≠ e3)

- Right: subst(e1,e3,e3) = e1

Case 2.3: s ≠ e2 and s ≠ e3

- No substitution occurs

- Both sides equal original symbol

Inductive step: expr = List(exprs)

- By hypothesis, property holds for each subexpression

- Substitution distributes over list elements

- Operations commute element-wise

- Therefore equal results

Key insight: The restriction that e2 doesn't appear in e3 or e1 prevents interference between substitutions, making them independent and commutative.

This completes the homework solutions, demonstrating various applications of structural induction to prove properties about recursively defined structures, from simple data structures to programming language semantics.

The key patterns we've seen include:

1. Clear base cases for minimal structures

2. Careful handling of all constructors

3. Strong enough inductive hypotheses

4. Proper use of the recursive definitions

5. Attention to well-formedness conditions

- Proof Techniques

 * Direct proof

 * Proof by contradiction

 * Mathematical induction

 * Structural induction`
    }
  ]
};

// Book 2 Content - Formal Languages and Computation
export const bookContent2: BookContent = {
  title: "Formal Languages and Computation",
  author: "Logic Department",
  sections: [
    {
      id: "formal-language-theory",
      title: "Formal Language Theory",
      content: `Formal Languages and Computation

Mathematical Logic Track - Part 2

Topics covered:

- Formal Language Theory
 * Regular languages
 * Context-free languages
 * Context-sensitive languages
 * Recursively enumerable languages
 * Chomsky hierarchy

- Automata Theory
 * Finite automata
 * Pushdown automata
 * Turing machines

- Lambda Calculus
 * Untyped lambda calculus
 * Typed lambda calculus
 * Church-Rosser theorem
 * Relationship to computation

Course 1: Formal Language Theory

Lecture 1: Regular Languages

1. Introduction to Regular Languages

Imagine you're tasked with writing a program to verify email addresses. How would you determine if a string like "user@domain.com" is a valid email address? Or consider checking if a string matches a specific pattern, like finding all dates in the format "MM/DD/YYYY" within a document. These are exactly the kinds of problems that regular languages help us solve.

Regular languages are one of the simplest yet most practical classes of formal languages. They provide us with a mathematical framework for describing patterns that can be recognized using a finite amount of memory. This property makes them particularly useful in real-world applications like pattern matching, lexical analysis, and text processing.

To understand regular languages, let's start with a simple example. Consider the pattern "any string of a's and b's that ends with 'abb'". This seemingly straightforward description actually defines a regular language - it's a precise way of describing an infinite set of strings that follow this pattern, such as "abb", "aabb", "babb", "aaabb", and so on.

2. Building Our Foundation

Before diving deeper into regular languages, we need to establish some fundamental concepts. Think of these as the alphabet and grammar rules of our mathematical language.

The Alphabet (Σ)

Just as English has its 26 letters, our languages work with their own alphabets. We denote an alphabet with Σ (sigma), and it's simply a finite set of symbols. For example:

- Binary alphabet: Σ = {0, 1}
- Simple text alphabet: Σ = {a, b, c}
- ASCII characters could form a larger alphabet

A crucial point here is that the alphabet must be finite - we can't have an infinite number of different symbols.

Strings: Building with Our Alphabet

Using our alphabet, we can create strings by combining symbols, just like we form words using letters. For example, if our alphabet is Σ = {a, b}, we can create strings like:

- "a"
- "ab"
- "baba"
- "abb"

We also have a special string called the empty string, denoted by ε (epsilon), which contains no symbols. Think of it like an empty word - it's still a string, just one with zero length.

Languages: Collections of Strings

A language is simply a set of strings. It could be:

- Finite: {a, ab, abb}
- Infinite: "all strings that start with 'a'"
- Even empty: {} (the empty language, containing no strings)

3. Regular Expressions: A Pattern Language

Regular expressions are perhaps the most intuitive way to describe regular languages. They're so practical that virtually every modern programming language includes support for them. Let's build them up step by step.

The Basic Building Blocks

1. Single symbols from our alphabet
 - If Σ = {a, b}, then "a" is a regular expression matching just the string "a"

2. Empty string (ε) and empty language (∅)
 - ε matches just the empty string
 - ∅ matches nothing

Combining Patterns: The Three Fundamental Operations

1. Union (|): "This OR That"
 Suppose you want to match either "cat" or "dog". In regular expression notation:
 - cat|dog
 This matches exactly two strings: "cat" and "dog"

2. Concatenation (·): "This THEN That"
 To match "good" followed by "bye":
 - good·bye (often written simply as goodbye)
 This matches exactly one string: "goodbye"

3. Kleene Star (*): "Zero or More Repetitions"
 To match any number of "ha"s:
 - (ha)*
 This matches: "", "ha", "haha", "hahaha", and so on

Let's look at a practical example. The regular expression (a|b)*abb matches "any string of a's and b's ending in abb". Let's break down how this works:

- (a|b) means "either a or b"
- (a|b)* means "any sequence of a's and b's" (including none)
- abb is our required ending
- Putting it all together: "any sequence of a's and b's, followed by abb"

4. Finite Automata: The Machines Behind the Patterns

While regular expressions give us a way to write down patterns, finite automata provide a mechanical way to recognize these patterns. Think of a finite automaton as a simple machine that reads a string symbol by symbol and decides whether to accept or reject it.

Deterministic Finite Automata (DFA)

Let's build a DFA to recognize strings ending in 'abb'. Here's how it works:

1. The machine starts in its initial state (let's call it q₀)
2. For each symbol it reads, it moves to a new state based on fixed rules
3. After reading the entire string, if the machine is in an "accepting" state, it accepts the string

Here's how we could read the string "babb":
- Start in state q₀
- Read 'b': stay in q₀
- Read 'a': move to q₁
- Read 'b': move to q₂
- Read 'b': move to q₃ (accepting state)
- String is accepted!

Nondeterministic Finite Automata (NFA)

NFAs are like DFAs with superpowers - they can be in multiple states at once and can make moves without reading any symbol (ε-moves). While this might seem more powerful, a fundamental theorem tells us that NFAs and DFAs recognize exactly the same languages.

5. The Power and Limitations of Regular Languages

Regular languages have some remarkable properties that make them especially useful in practice.

Closure Properties

Regular languages are closed under many operations, meaning if we perform these operations on regular languages, we get regular languages back. It's like arithmetic with numbers - adding two integers always gives you an integer.

For example:
- If L₁ and L₂ are regular languages, then L₁ ∪ L₂ (their union) is regular
- If L is regular, then L* (Kleene star) is regular
- If L is regular, then LR (reverse) is regular

The Pumping Lemma: Understanding Limitations

Not every pattern we might want to recognize is a regular language. The pumping lemma helps us prove this. Here's an intuitive way to think about it:

Imagine a DFA reading a very long string. Since it has finite memory (states), it must eventually start repeating states. This means that certain parts of the input can be "pumped" - repeated any number of times - while still producing a valid string.

For example, the language {aⁿbⁿ | n ≥ 0} (equal numbers of a's and b's) is not regular because it would require infinite memory to count and compare the numbers of a's and b's.

6. Applications in the Real World

Regular languages aren't just theoretical constructs - they're used everywhere in computer science:

1. Pattern Matching
 - Finding email addresses in text
 - Validating phone numbers
 - Searching for specific patterns in files

2. Lexical Analysis
 - Breaking source code into tokens
 - Identifying keywords, identifiers, and literals

3. Input Validation
 - Checking if user input matches required formats
 - Validating data before processing

Consider this practical example: validating an email address. The pattern:

[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}

This regular expression captures the essential structure of email addresses while allowing for the variety we see in practice.

7. Looking Ahead

Regular languages form the foundation of our study of formal languages. They're the simplest class in the Chomsky hierarchy, yet they're powerful enough to solve many practical problems. As we move forward to context-free languages and beyond, we'll see how adding power to our language classes allows us to describe increasingly complex patterns - but always at a cost in terms of computational resources needed to recognize them.

Understanding regular languages isn't just about learning the theory - it's about developing an intuition for what patterns can and cannot be recognized with finite memory, and how to effectively use tools like regular expressions in practical programming tasks.`
    },
    {
      id: "context-free-languages", 
      title: "Context-free Languages",
      content: `Lecture 2: Context-free Languages

1. Introduction to Context-free Languages

Context-free languages represent the next level up in the Chomsky hierarchy from regular languages. While regular languages can be recognized by finite automata with no memory, context-free languages require a stack - a form of memory that operates on a "last in, first out" basis.

Why Context-free Languages Matter

Consider trying to match parentheses in a programming language. You need to ensure that every opening parenthesis has a corresponding closing parenthesis, and that they're properly nested. This is impossible with regular languages but natural for context-free languages.

Examples of context-free languages:
- Balanced parentheses: {(), (()), ((())), ...}
- Arithmetic expressions with proper operator precedence
- Most programming language syntax

2. Context-free Grammars

A context-free grammar (CFG) consists of:
- A set of terminal symbols (the alphabet)
- A set of nonterminal symbols (variables)
- A set of production rules
- A start symbol

Example grammar for balanced parentheses:
S → ε
S → (S)
S → SS

3. Pushdown Automata

Context-free languages are recognized by pushdown automata (PDAs). A PDA is like a finite automaton with an additional stack memory. The stack allows the automaton to "remember" information from earlier in the input.

Key operations:
- Push symbols onto the stack
- Pop symbols from the stack
- Peek at the top of the stack

4. Parsing and Parse Trees

When a string is generated by a grammar, we can represent this generation process as a parse tree. This tree shows how the string was derived from the start symbol through a series of rule applications.

Parse trees are fundamental to:
- Compiler design
- Natural language processing
- XML and JSON parsing

5. Limitations of Context-free Languages

Not all languages are context-free. The classic example is:
{aⁿbⁿcⁿ | n ≥ 0}

This language requires comparing three separate counts, which exceeds the power of a single stack.

6. Applications

Context-free languages are essential in:
- Programming language design
- Compiler construction
- Markup language processing
- Natural language parsing

Homework Assignment 2: Context-free Languages

Part A: Grammar Design (30 points)

1. (15 points) Design context-free grammars for the following languages:

a) All strings over {a, b} with equal numbers of a's and b's
b) All strings of the form {aⁱbʲaⁱ | i, j ≥ 0}
c) All well-formed arithmetic expressions using +, *, (, ) and variables

2. (15 points) For each grammar in question 1, provide:
a) A derivation for one example string
b) The corresponding parse tree

Part B: Pushdown Automata (35 points)

3. (20 points) Construct PDAs for the following languages:
a) {wcwᴿ | w ∈ {a,b}*}
b) {aⁱbʲ | i ≥ j ≥ 0}

4. (15 points) Convert one of your CFGs from Part A to an equivalent PDA using the standard construction algorithm.

Part C: Proofs and Analysis (35 points)

5. (20 points) Prove that the language L = {aⁱbʲcᵏ | i = j or j = k} is context-free by constructing a CFG.

6. (15 points) Use the pumping lemma for context-free languages to prove that {aⁿbⁿcⁿ | n ≥ 0} is not context-free.

Answer Key: Context-free Languages Homework

Part A: Grammar Design (30 points)

Question 1 (15 points)

a) Equal numbers of a's and b's (5pts)
S → ε | aSb | bSa | SS

b) Strings of form {aⁱbʲaⁱ} (5pts)
S → aSa | B
B → bB | ε

c) Arithmetic expressions (5pts)
E → E + T | T
T → T * F | F
F → (E) | var

Question 2 (15 points)

For grammar (a) with string "aabb":
Derivation: S ⇒ SS ⇒ aSbS ⇒ aaSbbS ⇒ aabbs ⇒ aabb

[Parse tree diagram would be shown here]

Part B: Pushdown Automata (35 points)

[Detailed PDA constructions with state diagrams]

Part C: Proofs and Analysis (35 points)

Question 5 (20 points)

Grammar for L = {aⁱbʲcᵏ | i = j or j = k}:

S → S₁ | S₂
S₁ → aS₁c | B
B → bBc | ε
S₂ → aC | bS₂c
C → bC | ε

Question 6 (15 points)

Proof using pumping lemma:
Assume L is context-free with pumping length p.
Consider s = aᵖbᵖcᵖ...
[Complete proof follows]

Grading Rubric:
- Grammar correctness: 50%
- PDA construction: 30%
- Proof techniques: 20%`
    },
    {
      id: "automata-theory",
      title: "Automata Theory", 
      content: `Course 2: Automata Theory

Lecture 1: Finite Automata

1. Introduction to Finite Automata

Finite automata are the simplest computational models we study. They consist of:
- A finite set of states
- An input alphabet
- A transition function
- An initial state
- A set of accepting states

Think of a finite automaton as a simple machine that reads input symbols one by one, changes its internal state based on what it reads, and finally accepts or rejects the input based on its final state.

2. Deterministic vs. Nondeterministic Automata

Deterministic Finite Automata (DFA)
- Exactly one transition for each state-symbol pair
- Easy to implement and simulate
- Corresponds directly to regular expressions

Nondeterministic Finite Automata (NFA)
- Multiple possible transitions for each state-symbol pair
- Can include ε-transitions (moves without consuming input)
- Often more intuitive to design
- Can be converted to equivalent DFA

3. The Subset Construction Algorithm

Every NFA can be converted to an equivalent DFA using the subset construction algorithm:

1. Each state in the DFA corresponds to a set of states in the NFA
2. The initial state is the ε-closure of the NFA's initial state
3. Transitions are computed by finding which NFA states are reachable
4. A DFA state is accepting if it contains any accepting NFA state

4. Minimization of DFAs

Every DFA can be minimized to have the fewest possible states while recognizing the same language.

The minimization algorithm:
1. Remove unreachable states
2. Remove dead states (if desired)
3. Identify and merge equivalent states using the table-filling algorithm

Two states are equivalent if:
- They're both accepting or both non-accepting
- For every input symbol, they transition to equivalent states

5. Applications of Finite Automata

Finite automata are used in:
- Lexical analyzers in compilers
- Pattern matching algorithms
- Protocol design and verification
- Digital circuit design
- Text processing tools

Lecture 2: Pushdown Automata

1. Introduction to Pushdown Automata

Pushdown automata extend finite automata with a stack, enabling recognition of context-free languages. The stack provides unlimited memory, but with restricted access - you can only read and write at the top.

Components of a PDA:
- Finite control (like a finite automaton)
- Input alphabet
- Stack alphabet
- Stack (initially containing a special bottom-of-stack symbol)
- Transition function that can push/pop stack symbols

2. PDA Transitions

A PDA transition has the form:
(current_state, input_symbol, stack_top) → (new_state, stack_operation)

The stack operation can be:
- Push a symbol
- Pop a symbol
- Replace the top symbol

3. Acceptance by PDAs

There are two equivalent modes of acceptance:
- Acceptance by final state: Accept if the PDA reaches an accepting state
- Acceptance by empty stack: Accept if the stack becomes empty

Both modes are equivalent in power - any language accepted by one mode can be accepted by the other.

4. Converting CFGs to PDAs

Every context-free grammar can be converted to an equivalent PDA:

1. Create a single state
2. Push the start symbol onto the stack
3. For each production A → α, add a transition that pops A and pushes α
4. For each terminal symbol a, add a transition that pops a when reading a

5. Deterministic vs. Nondeterministic PDAs

Unlike finite automata, deterministic PDAs (DPDAs) are less powerful than nondeterministic PDAs:
- DPDAs recognize deterministic context-free languages
- NPDAs recognize all context-free languages
- The class of deterministic context-free languages is properly contained in the context-free languages

Lecture 3: Turing Machines

1. Introduction to Turing Machines

Turing machines represent the most powerful computational model in our hierarchy. They consist of:
- Finite control
- Infinite tape divided into cells
- Read/write head that can move left or right
- Ability to read, write, and move in a single step

Unlike previous models, Turing machines can modify their input and have unlimited memory.

2. Turing Machine Configurations

A configuration specifies:
- The current state
- The contents of the tape
- The position of the head

A computation is a sequence of configurations, where each follows from the previous by a single transition.

3. Acceptance and Recognition

A Turing machine can:
- Accept: Reach an accepting state
- Reject: Reach a rejecting state
- Loop: Run forever without reaching a final state

The language recognized by a Turing machine consists of all strings it accepts.

4. The Church-Turing Thesis

The Church-Turing thesis states that Turing machines capture the notion of "effectively computable" functions. This thesis cannot be proven mathematically, but it's supported by:
- No computational model has been found that's more powerful than Turing machines
- Many different models (lambda calculus, recursive functions, etc.) turn out to be equivalent to Turing machines

5. Decidability and the Halting Problem

A language is decidable if there exists a Turing machine that always halts and correctly accepts or rejects every string.

The Halting Problem asks: Given a Turing machine M and input w, does M halt on w?

Theorem: The Halting Problem is undecidable.

Proof (by diagonalization):
1. Assume there exists a Turing machine H that solves the halting problem
2. Use H to construct a machine D that leads to a contradiction
3. Therefore, no such machine H can exist

6. Complexity Classes

Turing machines help us classify computational problems:

P: Problems solvable by a deterministic Turing machine in polynomial time
NP: Problems solvable by a nondeterministic Turing machine in polynomial time (or verifiable in polynomial time)
PSPACE: Problems solvable using polynomial space
EXPTIME: Problems solvable in exponential time

The relationships between these classes (particularly whether P = NP) remain among the most important open questions in theoretical computer science.

7. Variants of Turing Machines

Many variants have been proposed:
- Multi-tape Turing machines
- Nondeterministic Turing machines
- Turing machines with two-way infinite tapes
- Random access machines

Remarkably, all these variants recognize the same class of languages, providing strong evidence for the Church-Turing thesis.

Applications and Implications

Turing machines are not just theoretical constructs:
- They provide the mathematical foundation for modern computer science
- They help us understand the fundamental limits of computation
- They're essential for analyzing algorithm complexity
- They inform the design of programming languages and compilers

The study of automata theory gives us deep insights into what can and cannot be computed, and at what cost in terms of time and space resources.`
    }
  ]
};

// All books array for easy management
export const allBooks: BookContent[] = [bookContent, bookContent2];

// Function to get full document content as a string
export function getFullDocumentContent(bookIndex: number = 0): string {
  const book = allBooks[bookIndex];
  return book.sections.map(section => `${section.title}\n\n${section.content}`).join('\n\n');
}