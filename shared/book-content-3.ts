import { BookContent } from './book-content';

// Book 3 Content - Advanced Logical Systems
export const bookContent: BookContent = {
  title: "Mathematical Logic - Book 3",
  subtitle: "Advanced Logical Systems",
  author: "Zhi Systems",
  sections: [
    {
      id: "modal-logic",
      title: "Modal Logic",
      content: `
        <h2>Modal Logic Systems</h2>
        
        <p>Modal logic extends classical propositional and predicate logic by introducing operators that express modality - concepts like necessity, possibility, knowledge, belief, time, and obligation.</p>
        
        <h3>Basic Modal Operators</h3>
        <p>The fundamental modal operators are:</p>
        <ul>
          <li><strong>□ (Box)</strong> - Necessity operator: □φ means "φ is necessarily true"</li>
          <li><strong>◇ (Diamond)</strong> - Possibility operator: ◇φ means "φ is possibly true"</li>
        </ul>
        
        <h3>Modal Logic K</h3>
        <p>The basic modal logic K is defined by the following axiom schema:</p>
        <p><strong>K:</strong> □(φ → ψ) → (□φ → □ψ)</p>
        
        <h3>Common Modal Systems</h3>
        <ul>
          <li><strong>T:</strong> K + □φ → φ (reflexivity)</li>
          <li><strong>S4:</strong> T + □φ → □□φ (transitivity)</li>
          <li><strong>S5:</strong> S4 + ◇φ → □◇φ (symmetry)</li>
        </ul>
        
        <h3>Applications</h3>
        <p>Modal logic has numerous applications in:</p>
        <ul>
          <li>Philosophy (metaphysical necessity)</li>
          <li>Computer science (program verification)</li>
          <li>Artificial intelligence (knowledge representation)</li>
          <li>Linguistics (modal constructions in natural language)</li>
        </ul>
      `
    },
    {
      id: "temporal-logic",
      title: "Temporal Logic",
      content: `
        <h2>Temporal Logic Systems</h2>
        
        <p>Temporal logic allows reasoning about propositions qualified in terms of time. It provides a formal framework for describing and reasoning about temporal relationships.</p>
        
        <h3>Linear Temporal Logic (LTL)</h3>
        <p>LTL extends propositional logic with temporal operators:</p>
        <ul>
          <li><strong>X (Next)</strong> - Xφ: φ is true in the next state</li>
          <li><strong>F (Eventually)</strong> - Fφ: φ will be true at some future state</li>
          <li><strong>G (Globally)</strong> - Gφ: φ is true in all future states</li>
          <li><strong>U (Until)</strong> - φUψ: φ is true until ψ becomes true</li>
        </ul>
        
        <h3>Branching Time Logic</h3>
        <p>Computation Tree Logic (CTL) and CTL* handle branching time structures:</p>
        <ul>
          <li><strong>Path quantifiers:</strong> A (for all paths), E (exists a path)</li>
          <li><strong>Combined operators:</strong> AF, EF, AG, EG, AU, EU</li>
        </ul>
        
        <h3>Model Checking</h3>
        <p>Temporal logic is fundamental to model checking, where we verify that a system model satisfies temporal properties:</p>
        <ul>
          <li>Safety properties: "bad things never happen"</li>
          <li>Liveness properties: "good things eventually happen"</li>
          <li>Fairness properties: "processes get fair access to resources"</li>
        </ul>
        
        <h3>Applications in Computer Science</h3>
        <ul>
          <li>Hardware verification</li>
          <li>Software model checking</li>
          <li>Protocol verification</li>
          <li>Real-time systems</li>
        </ul>
      `
    },
    {
      id: "higher-order-logic",
      title: "Higher-Order Logic",
      content: `
        <h2>Higher-Order Logic</h2>
        
        <p>Higher-order logic extends first-order logic by allowing quantification over predicates, functions, and sets, not just individuals.</p>
        
        <h3>Second-Order Logic</h3>
        <p>Second-order logic (SOL) allows quantification over sets and relations:</p>
        <ul>
          <li><strong>Second-order variables:</strong> X, Y, Z (for sets/relations)</li>
          <li><strong>Quantification:</strong> ∀X φ(X), ∃X φ(X)</li>
          <li><strong>Comprehension:</strong> {x : φ(x)} for set formation</li>
        </ul>
        
        <h3>Expressive Power</h3>
        <p>Second-order logic can express concepts impossible in first-order logic:</p>
        <ul>
          <li>Finite sets and cardinality</li>
          <li>Well-ordering and mathematical induction</li>
          <li>Continuity and topological concepts</li>
          <li>Complete characterization of natural numbers</li>
        </ul>
        
        <h3>Completeness and Decidability</h3>
        <p>Higher-order logic faces fundamental limitations:</p>
        <ul>
          <li><strong>Incompleteness:</strong> No complete proof system exists</li>
          <li><strong>Undecidability:</strong> Validity is undecidable</li>
          <li><strong>Non-compactness:</strong> Fails the compactness theorem</li>
        </ul>
        
        <h3>Type Theory</h3>
        <p>Simple type theory provides a foundation for higher-order logic:</p>
        <ul>
          <li>Base types: individuals (ι), truth values (o)</li>
          <li>Function types: (α → β) for functions from type α to type β</li>
          <li>Church's simple theory of types</li>
        </ul>
        
        <h3>Applications</h3>
        <ul>
          <li>Mathematical foundations</li>
          <li>Automated theorem proving</li>
          <li>Formal methods in computer science</li>
          <li>Natural language semantics</li>
        </ul>
      `
    },
    {
      id: "non-classical-logic",
      title: "Non-Classical Logic",
      content: `
        <h2>Non-Classical Logic Systems</h2>
        
        <p>Non-classical logics challenge or modify the principles of classical logic to handle reasoning in contexts where classical assumptions fail.</p>
        
        <h3>Many-Valued Logic</h3>
        <p>Extends beyond the binary true/false values:</p>
        <ul>
          <li><strong>Three-valued logic:</strong> True, False, Unknown/Undefined</li>
          <li><strong>Fuzzy logic:</strong> Truth values in [0,1] interval</li>
          <li><strong>Łukasiewicz logic:</strong> Finite or infinite-valued systems</li>
        </ul>
        
        <h3>Intuitionistic Logic</h3>
        <p>Rejects the law of excluded middle (A ∨ ¬A):</p>
        <ul>
          <li>Constructive interpretation of existence</li>
          <li>Correspondence with lambda calculus (Curry-Howard)</li>
          <li>Rejection of proof by contradiction for existence</li>
          <li>Applications in constructive mathematics</li>
        </ul>
        
        <h3>Relevance Logic</h3>
        <p>Requires logical connections between premises and conclusions:</p>
        <ul>
          <li>Rejects paradoxes of material implication</li>
          <li>Variable sharing principle</li>
          <li>Entailment logic of Anderson and Belnap</li>
        </ul>
        
        <h3>Paraconsistent Logic</h3>
        <p>Allows reasoning in the presence of contradictions:</p>
        <ul>
          <li>Principle of explosion rejected: ¬(A ∧ ¬A → B)</li>
          <li>Dialetheism: true contradictions may exist</li>
          <li>Applications in belief revision and database systems</li>
        </ul>
        
        <h3>Quantum Logic</h3>
        <p>Logic of quantum mechanical propositions:</p>
        <ul>
          <li>Non-distributive lattice structure</li>
          <li>Orthocomplementation instead of classical negation</li>
          <li>Failure of Boolean algebra</li>
          <li>Birkhoff-von Neumann quantum logic</li>
        </ul>
      `
    },
    {
      id: "proof-theory",
      title: "Advanced Proof Theory",
      content: `
        <h2>Advanced Proof Theory</h2>
        
        <p>Proof theory studies the structure and properties of mathematical proofs as formal objects, providing insights into the foundations of mathematics.</p>
        
        <h3>Sequent Calculus</h3>
        <p>Gentzen's sequent calculus provides a symmetric presentation of logic:</p>
        <ul>
          <li><strong>Sequents:</strong> Γ ⊢ Δ (antecedent proves succedent)</li>
          <li><strong>Structural rules:</strong> weakening, contraction, exchange</li>
          <li><strong>Cut elimination:</strong> removing intermediate steps</li>
        </ul>
        
        <h3>Natural Deduction</h3>
        <p>Focuses on the natural reasoning patterns:</p>
        <ul>
          <li>Introduction and elimination rules for each connective</li>
          <li>Normalization and strong normalization</li>
          <li>Correspondence with typed lambda calculus</li>
        </ul>
        
        <h3>Ordinal Analysis</h3>
        <p>Measures the proof-theoretic strength of formal systems:</p>
        <ul>
          <li>Proof-theoretic ordinals</li>
          <li>Ordinal analysis of arithmetic and set theory</li>
          <li>Gentzen's consistency proof for Peano arithmetic</li>
        </ul>
        
        <h3>Linear Logic</h3>
        <p>Girard's resource-conscious logic:</p>
        <ul>
          <li>Multiplicative and additive connectives</li>
          <li>Exponential modalities (! and ?)</li>
          <li>Cut elimination and coherence spaces</li>
          <li>Applications to concurrency and computation</li>
        </ul>
        
        <h3>Reverse Mathematics</h3>
        <p>Determining the logical strength needed for mathematical theorems:</p>
        <ul>
          <li>Big Five subsystems of second-order arithmetic</li>
          <li>WKL₀, ACA₀, ATR₀, Π¹₁-CA₀, Π¹₂-CA₀</li>
          <li>Equivalence between theorems and axiom systems</li>
        </ul>
      `
    },
    {
      id: "computational-logic",
      title: "Computational Logic",
      content: `
        <h2>Computational Logic Applications</h2>
        
        <p>Computational logic bridges formal logic and computer science, providing tools for automated reasoning and program verification.</p>
        
        <h3>Automated Theorem Proving</h3>
        <p>Mechanical methods for proving mathematical theorems:</p>
        <ul>
          <li><strong>Resolution method:</strong> Based on the resolution principle</li>
          <li><strong>Tableau methods:</strong> Semantic trees and systematic search</li>
          <li><strong>Connection methods:</strong> Matrix-based proof search</li>
          <li><strong>Superposition calculus:</strong> For first-order logic with equality</li>
        </ul>
        
        <h3>Logic Programming</h3>
        <p>Programming paradigm based on formal logic:</p>
        <ul>
          <li><strong>Prolog:</strong> Horn clauses and SLD resolution</li>
          <li><strong>Constraint logic programming:</strong> CLP(R), CLP(FD)</li>
          <li><strong>Answer set programming:</strong> Stable model semantics</li>
        </ul>
        
        <h3>Model Checking</h3>
        <p>Automatic verification of finite-state systems:</p>
        <ul>
          <li>Temporal logic specifications</li>
          <li>Binary decision diagrams (BDDs)</li>
          <li>Symbolic model checking</li>
          <li>Bounded model checking with SAT solvers</li>
        </ul>
        
        <h3>SAT Solving</h3>
        <p>Efficient algorithms for propositional satisfiability:</p>
        <ul>
          <li>DPLL algorithm and variants</li>
          <li>Conflict-driven clause learning (CDCL)</li>
          <li>Modern SAT solvers: MiniSat, Lingeling, Glucose</li>
          <li>Applications to planning, scheduling, verification</li>
        </ul>
        
        <h3>Description Logic</h3>
        <p>Decidable fragments of first-order logic for knowledge representation:</p>
        <ul>
          <li>ALC: Basic description logic with concepts and roles</li>
          <li>Extensions: number restrictions, nominals, inverse roles</li>
          <li>Tableau algorithms for reasoning</li>
          <li>Web Ontology Language (OWL) and Semantic Web</li>
        </ul>
        
        <h3>Interactive Theorem Provers</h3>
        <p>Systems for mechanized mathematics:</p>
        <ul>
          <li><strong>Coq:</strong> Calculus of constructions and dependent types</li>
          <li><strong>Lean:</strong> Modern dependent type theory</li>
          <li><strong>Isabelle/HOL:</strong> Higher-order logic</li>
          <li><strong>Agda:</strong> Intuitionistic type theory</li>
        </ul>
      `
    }
  ]
};