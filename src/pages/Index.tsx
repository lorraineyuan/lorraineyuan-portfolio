import headshot from "@/assets/headshot-new.jpeg";
import paper1 from "@/assets/paper1-new.jpg";
import paper2 from "@/assets/paper2-new.jpg";
import paper3 from "@/assets/paper3-new.png";
import paper4 from "@/assets/paper4-ev.png";
import project1 from "@/assets/project1-privacy-collab.jpg";
import project2 from "@/assets/project2-transfer-learning.jpg";
import project3 from "@/assets/project3-token-allocation.jpg";
import project4 from "@/assets/project4-ev-charging.jpg";
import { ChevronDown, Mail, MapPin, FileText, Linkedin } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useState } from "react";
import Layout from "@/components/Layout";

export default function Index() {
  const [isAbstractOpen, setIsAbstractOpen] = useState(false);
  const [isPaper2AbstractOpen, setIsPaper2AbstractOpen] = useState(false);
  const [isPaper3AbstractOpen, setIsPaper3AbstractOpen] = useState(false);
  const [isPaper4AbstractOpen, setIsPaper4AbstractOpen] = useState(false);
  const [isFlashTalkOpen, setIsFlashTalkOpen] = useState(false);

  return (
    <Layout>
      {/* Home Section */}
      <section id="home" className="flex items-center justify-center px-4 sm:px-8 md:px-10 py-8 md:py-12 bg-[#FFFEFB]">
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-center md:items-end mb-8">
            <div className="w-44 sm:w-52 md:w-60 flex-shrink-0">
              <img src={headshot} alt="Huaibing Yuan" className="w-full rounded-lg shadow-lg" />
            </div>
            <div className="flex-1 flex flex-col text-center md:text-left">
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                  <div>Huaibing (Lorraine)</div>
                  <div>Yuan</div>

                </h1>
                <p className="text-base text-gray-400 -mt-2 font-typewriter">She/Her/Hers</p>
              </div>
              <div className="mt-6">
                <h2 className="text-base sm:text-lg text-muted-foreground mb-4 font-typewriter">
                  Postdoctoral Fellow
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground font-typewriter">
                  Johnson College of Business
                  <br />
                  Cornell Tech, Cornell University
                </p>
              </div>
            </div>
          </div>

          {/* Contacts row */}
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center md:justify-start gap-x-8 gap-y-3 text-sm sm:text-base text-foreground/80 border-t border-foreground/15 pt-6 font-typewriter">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-foreground/60 flex-shrink-0" />
              <a href="mailto:hy557@cornell.edu" className="hover:text-blue-600 transition-colors break-all">
                hy557@cornell.edu
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Linkedin className="w-4 h-4 text-foreground/60 flex-shrink-0" />
              <a
                href="https://www.linkedin.com/in/huaibing-lorraine-yuan-cornell"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition-colors"
              >
                LinkedIn
              </a>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-foreground/60 flex-shrink-0" />
              <span>Cornell Tech, 2 West Loop Road, New York, NY 10044</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 sm:py-16 md:py-20 px-4 sm:px-8 md:px-10 bg-[#E5E4E0]">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 md:mb-12">About Me</h1>

          <div className="space-y-6 text-lg sm:text-xl leading-relaxed text-foreground mb-12 md:mb-16">
            <p>
              I am Huaibing Yuan, a postdoctoral fellow at{"\u00a0"}
              <a
                href="https://tech.cornell.edu/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-900 hover:underline"
              >
                Cornell Tech
              </a>
              . I obtained my PhD degree in the{" "}
              <a
                href="https://www.johnson.cornell.edu/programs/phd-program/operations-technology-information-management/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-900 hover:underline"
              >
                Operations, Technology, and Information Management (OTIM)
              </a>{" "}
              from SC Johnson College of Business, Cornell University, where I am very fortunate to be advised by{" "}
              <a
                href="https://tech.cornell.edu/people/karan-girotra/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-900 hover:underline"
              >
                Prof. Karan Girotra
              </a>{" "}
              and{" "}
              <a
                href="https://sha.cornell.edu/faculty-research/faculty/eb733/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-900 hover:underline"
              >
                Prof. Elena Belavina
              </a>
              . I was also a doctoral fellow at the{" "}
              <a
                href="https://www.dli.tech.cornell.edu/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-900 hover:underline"
              >
                Digital Life Initiative
              </a>
              .
            </p>
            <p>
              My research interests center on{" "}
              <strong>responsible AI governance</strong>, with a
              particular emphasis on&nbsp;how data-driven technology and generative AI reshape operational systems across
              production networks and organizations.
            </p>
            <p>
              I develop algorithmic tools and analytical models to study how privacy, incentives, and workflow design
               determine whether these technologies improve decision quality and operational performance.
            </p>
            <p>
               In a complementary empirical stream, I apply transformer models to large-scale real-world datasets to evaluate the
                  operational and societal impact of electric vehicles adoption.
            </p>
            <p>
              I will join the University of Florida&rsquo;s Warrington College of Business as an Assistant Professor of
              Information Systems and Operations Management (ISOM) in August 2027.
            </p>
          </div>

          <div className="mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 md:mb-8">Research Interests</h2>
            <div className="space-y-4 text-base sm:text-lg">
              <div>
                <h3 className="font-semibold mb-2">Topics</h3>
                <p className="text-foreground">
                  Privacy-Aware AI, AI Orchestration, Supply Chain Management, Sustainable Transportation
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Methodologies</h3>
                <p className="text-foreground">
                  Data-Driven Optimization, Mechanism Design, Empirical OM, Transformer Model
                </p>
              </div>
            </div>
          </div>

          <div className="mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 md:mb-8">Recent News</h2>
            <div className="space-y-4 text-base sm:text-lg text-foreground">
              <p>
                I will present my latest work on "Governing Agentic AI Workflows" at
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>
                  2026 AI in Business Conference at Ohio State's Max M. Fisher College of Business — <em>October 14–16</em>
                </li>
                <li>
                  2026 INFORMS Annual Meeting, San Francisco
                  <ul className="list-[circle] list-inside space-y-1 ml-5 mt-2 text-base">
                    <li>
                      Nov 2nd, 11:00 AM–12:15 PM, Moscone South-204
                    </li>
                    <li>
                      Nov 3rd, 3:45 PM–4:00 PM, Moscone South-70
                    </li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="py-12 sm:py-16 md:py-20 px-4 sm:px-8 md:px-10 bg-[#FFFEFB]">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 md:mb-12">Research</h1>

          {/* Working Papers Section */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 md:mb-8">Working Papers</h2>

            <div className="space-y-8 md:space-y-10">
              {/* Privacy-Preserving Data-Driven Inventory Management */}
              <div>
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-start mb-4">
                  <img
                    src={paper1}
                    alt="Privacy-Preserving Data-Driven Inventory Management"
                    className="w-full sm:w-80 h-64 sm:h-60 object-cover rounded-2xl shadow-md flex-shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between h-full">
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                        Privacy-Preserving Data-Driven Inventory Management
                      </h2>
                      <p className="text-muted-foreground mb-3 text-base">with Elena Belavina</p>
                      <div className="flex flex-wrap gap-2 mb-2">
                        <span className="inline-flex items-center justify-center bg-primary text-primary-foreground px-3 py-1 rounded text-sm font-extrabold text-center">
                          Major Revision at Management Science
                        </span>
                        <span
                          className="inline-block p-[3px] rounded"
                          style={{
                            background: "var(--gradient-rainbow)",
                          }}
                        >
                          <a
                            href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5219878"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-3 py-1 rounded text-sm font-medium text-foreground bg-white transition-transform hover:scale-105"
                          >
                            SSRN
                          </a>
                        </span>
                      </div>
                    </div>
                    <ul className="list-disc list-inside text-base text-foreground space-y-1">
                      <li>Accepted to NYC Privacy Day at Google</li>
                      <li>Third Place in YinzOR Conference Flash Talk Competition</li>
                    </ul>
                  </div>
                </div>

                <p className="text-lg text-foreground leading-relaxed mb-4">
                  Examines how different ways of using data to make decisions lead to fundamentally different outcomes in
                  difficulty for privacy protection, firm's profit, and customer welfare.
                </p>

                <div className="space-y-3">
                  <Collapsible open={isAbstractOpen} onOpenChange={setIsAbstractOpen}>
                    <CollapsibleTrigger className="flex items-center gap-2 text-lg font-semibold hover:text-sidebar-accent transition-colors">
                      <ChevronDown className={`w-5 h-5 transition-transform ${isAbstractOpen ? "rotate-180" : ""}`} />
                      Abstract
                    </CollapsibleTrigger>
                    <CollapsibleContent className="pt-2">
                      <p className="text-lg text-foreground leading-relaxed">
                        Firms today have access to increasing amounts of customer data that can facilitate better demand
                        prediction and inventory management. However, security researchers have long demonstrated that
                        attackers can exploit these decision pipelines to recover sensitive data by combining data-driven
                        decisions with background information—a fear realized in recent attacks and one that is a
                        deterrent to broader adoption of data-driven decision-making. This study develops and compares
                        privacy-preserving approaches for data-driven inventory management that are robust to such
                        attacks. We propose differential privacy-based adaptations of two leading data-driven inventory
                        management methods—the traditional two-step estimate-then-optimize, and a more contemporary
                        one-step joint estimate-optimize paradigm—and establish theoretical guarantees on their
                        performance. Our analysis characterizes a firm's tradeoff between privacy protection and
                        profitability and compares the three algorithms in terms of the difficulty of privacy
                        preservation, profit losses from privacy, optimal privacy protection levels, and the ensuing
                        customer surplus. Our analysis shows that the one-step paradigm dominates the two-step paradigm by
                        enabling lower-cost privatization of customer data through more targeted noise injection,
                        achieving lower privacy exposure risk, higher profitability, and greater customer surplus. This
                        finding reshapes our understanding of privacy protection—the costs and benefits of privacy
                        preservation are not only driven by the privacy algorithms used but are also fundamentally shaped
                        by the underlying data-driven decision-making paradigm. We also show that a firm that uses our
                        methods and chooses an optimal privacy level will, in fact, increase its demand, profit, and
                        customer surplus (under most conditions)—challenging the notion that privacy protection comes
                        necessarily at a cost. Our numerical analysis reveals that one-step algorithms offer 3 to 6 times
                        stronger privacy protection and around 30% higher profits than the two-step counterpart. Even with
                        high customer preference for privacy, one-step algorithms can boost profits by as much as 40%
                        while maintaining strong privacy protection—an achievement unattainable with the two-step
                        algorithm.
                      </p>
                    </CollapsibleContent>
                  </Collapsible>

                  <Collapsible open={isFlashTalkOpen} onOpenChange={setIsFlashTalkOpen}>
                    <CollapsibleTrigger className="flex items-center gap-2 text-lg font-semibold hover:text-sidebar-accent transition-colors">
                      <ChevronDown className={`w-5 h-5 transition-transform ${isFlashTalkOpen ? "rotate-180" : ""}`} />
                      10-min Flash Talk
                    </CollapsibleTrigger>
                    <CollapsibleContent className="pt-2">
                      <div className="flex justify-center">
                        <div className="aspect-video w-full max-w-3xl">
                          <iframe
                            width="100%"
                            height="100%"
                            src="https://www.youtube.com/embed/JJjOuLfzm5s"
                            title="Flash Talk - Privacy-Preserving Data-Driven Inventory Management"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="rounded-lg"
                          ></iframe>
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </div>
              </div>

              <hr className="border-t border-border/60" />

              {/* Paper 2 */}
              <div>
                <div className="flex flex-col sm:flex-row-reverse gap-4 sm:gap-8 items-start mb-4">
                  <img
                    src={paper2}
                    alt="Governing Agentic AI Workflows"
                    className="w-full sm:w-80 h-64 sm:h-60 object-cover rounded-2xl shadow-md flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                      Governing Agentic AI Workflows: Oversight with Agentic and Assistive Designs
                    </h2>
                    <p className="text-muted-foreground mb-3 text-base">with Elena Belavina and Karan Girotra</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="inline-block bg-background border border-border text-foreground px-3 py-1 rounded text-sm font-typewriter">
                        In Preparation for Submission to Management Science
                      </span>
                      <span className="inline-block bg-background border border-border text-foreground px-3 py-1 rounded text-sm font-typewriter">
                        Draft Available Upon Request
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-lg text-foreground leading-relaxed mb-4">
                  Develops a stochastic model to study how to optimally place human feedback in agentic AI systems with
                  multi-step workflows under a principal-agent framework, balancing uncertainty in AI jagged intelligence
                  and human moral hazard.
                </p>

                <Collapsible open={isPaper2AbstractOpen} onOpenChange={setIsPaper2AbstractOpen}>
                  <CollapsibleTrigger className="flex items-center gap-2 text-lg font-semibold hover:text-sidebar-accent transition-colors">
                    <ChevronDown className={`w-5 h-5 transition-transform ${isPaper2AbstractOpen ? "rotate-180" : ""}`} />
                    Abstract
                  </CollapsibleTrigger>
                  <CollapsibleContent className="pt-2">
                    <p className="text-base text-foreground leading-relaxed">
                      Modern AI models can perform many discrete knowledge-work tasks accurately, yet their performance often deteriorates in multi-step workflows. In such settings, the central governance challenge is not simply whether to keep humans in the loop, but where to position them and how to incentivize their engagement when intermediate verification is costly and difficult to observe. We study optimal checkpoint placement—the frequency of human-AI engagement—in two workflow designs: an <em>agentic design</em>, in which AI executes and a human checks, and an <em>assistive design</em>, in which a human executes and AI checks.
                    </p>
                    <p className="text-base text-foreground leading-relaxed mt-4">
                      We first establish the optimal checkpoint policy when engagement is observable and show that oversight is most valuable for tasks of intermediate difficulty. We then study how firms can implement this policy when checkpoint placement is hidden and AI exhibits jagged intelligence—that is, uneven performance across seemingly similar tasks. Our central result is that workflow design changes how informative final performance is about hidden human engagement. In the assistive design, workers bear more of the consequences of their own mistakes and are therefore better aligned with the firm. However, noise in AI-generated checks can make human engagement difficult to infer and costly to incentivize. In the agentic design, by contrast, exceptionally good outcomes can provide strong evidence of sufficient human oversight, allowing the firm to concentrate rewards on highly informative outcomes. Agentic workflows can therefore be less costly to govern despite weaker alignment between the worker's and the firm's interests.
                    </p>
                    <p className="text-base text-foreground leading-relaxed mt-4">
                      We characterize the optimal incentive contract and workflow design and show how they depend on task difficulty, AI jaggedness, and human risk preferences. Practically, our results imply that firms should choose human–AI workflows not only for their production performance or perceived reliability, but also for how effectively their outcomes reveal and incentivize hidden human engagement.
                    </p>
                  </CollapsibleContent>
                </Collapsible>
              </div>

              <hr className="border-t border-border/60" />

              {/* Paper 3 */}
              <div>
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-start mb-4">
                  <img
                    src={paper3}
                    alt="Data-Driven Decisions in Supply Chains"
                    className="w-full sm:w-80 h-64 sm:h-60 object-cover rounded-2xl shadow-md flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                      Data-Driven Decisions in Supply Chains: Contracts, Algorithms, and Efficiency
                    </h2>
                    <p className="text-muted-foreground mb-3 text-base">
                      with Elena Belavina, Karan Girotra and Xiaoyue Yan
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="inline-block bg-background border border-border text-foreground px-3 py-1 rounded text-sm font-typewriter">
                        In Preparation for Submission to Management Science
                      </span>
                      <span className="inline-block bg-background border border-border text-foreground px-3 py-1 rounded text-sm font-typewriter">
                        Draft Available Upon Request
                      </span>
                    </div>

                  </div>
                </div>
                <p className="text-lg text-foreground leading-relaxed mb-4">
                  Studies how learning algorithm choice interacts with classic coordinating contracts in multi-tier
                  supply chains, showing that algorithmic bias and variance can reverse standard coordination results
                  across prevalent data-driven methods.
                </p>

                <Collapsible open={isPaper3AbstractOpen} onOpenChange={setIsPaper3AbstractOpen}>
                  <CollapsibleTrigger className="flex items-center gap-2 text-lg font-semibold hover:text-sidebar-accent transition-colors">
                    <ChevronDown className={`w-5 h-5 transition-transform ${isPaper3AbstractOpen ? "rotate-180" : ""}`} />
                    Abstract
                  </CollapsibleTrigger>
                  <CollapsibleContent className="pt-2">
                    <p className="text-base text-foreground leading-relaxed">
                      We study the performance of revenue sharing and wholesale price contracts in supply chains where firms make data-driven inventory/pricing decisions. In these supply chains, each tier uses historical and contemporaneous data on demand and demand-relevant covariates to directly arrive at their optimal decisions, as opposed to the traditional paradigm where demand estimates are first exogenously specified, followed by a separate optimization stage. Our analysis shows that when there are several covariates that tend to have positive skew and exhibit high variance, or there is a lot of historical data, wholesale-price contracts tend to unexpectedly yield higher supply chain profits than revenue-sharing contracts—a stark contrast with well-known findings in the supply chain literature.
                    </p>
                  </CollapsibleContent>
                </Collapsible>
              </div>

              <hr className="border-t border-border/60" />

              {/* Paper 4 */}
              <div>
                <div className="flex flex-col sm:flex-row-reverse gap-4 sm:gap-8 items-start mb-4">
                  <img
                    src={paper4}
                    alt="Charging Before Empty"
                    className="w-full sm:w-80 h-64 sm:h-60 object-cover rounded-2xl shadow-md flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                      From Mobility Trajectories to EV Charging Decisions: Understanding EV Charging Behavior via Language-Model Paradigms
                    </h2>
                    <p className="text-muted-foreground mb-3 text-base">with Yu Nu</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="inline-block bg-background border border-border text-foreground px-3 py-1 rounded text-sm font-typewriter">
                        Accepted to NeurIPS ML×OR Workshop
                      </span>
                      <a
                        href="https://openreview.net/forum?id=QiNWmowjma"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 bg-background border border-border text-foreground px-3 py-1 rounded text-sm font-typewriter hover:text-blue-600 transition-colors"
                      >
                        <span>OpenReview</span>
                      </a>
                    </div>

                  </div>
                </div>
                <p className="text-lg text-foreground leading-relaxed mb-4">
                  Collaborates with a large-scale EV data platform to model drivers' charging decisions as a sequence of
                  mobility and charging events using a language-model paradigm, identifying key drivers of range anxiety
                  and the precautionary battery buffers drivers maintain by charging well before batteries are empty.
                </p>

                <Collapsible open={isPaper4AbstractOpen} onOpenChange={setIsPaper4AbstractOpen}>
                  <CollapsibleTrigger className="flex items-center gap-2 text-lg font-semibold hover:text-sidebar-accent transition-colors">
                    <ChevronDown className={`w-5 h-5 transition-transform ${isPaper4AbstractOpen ? "rotate-180" : ""}`} />
                    Abstract
                  </CollapsibleTrigger>
                  <CollapsibleContent className="pt-2">
                    <p className="text-base text-foreground leading-relaxed">
                      Electric-vehicle (EV) charging is a sequential decision problem in which drivers' choices depend on an evolving mobility context that is challenging to observe or specify ex ante. We study whether the pretraining paradigm behind language models can recover this context from mobility trajectories, and how the recovered context shapes charging behavior. Using large-scale vehicle-level trip and charging data, we adapt a pretrained language model to mobility trajectories, extract its learned representations as latent mobility states, and incorporate these states into structural estimation of charging-location preferences. The learned representations improve charging prediction relative to contemporaneous-information and Transformer benchmarks and reveal distinct mobility states characterized by battery level, recent travel, time, and spatial context. More importantly, drivers' revealed preferences vary sharply across these states: distance sensitivity differs by more than threefold, and preferences for workplace, residential, amenity, and charging-dense environments can reverse sign across states. Our findings show how language-model paradigms can recover behaviorally meaningful state representations that enrich OR models of sequential decision making.
                    </p>
                  </CollapsibleContent>
                </Collapsible>
              </div>
            </div>
          </div>

          {/* Ongoing Projects Section — HIDDEN; uncomment to restore
          <div className="mt-16 md:mt-20">
            <h2 className="text-2xl sm:text-3xl font-bold mb-10 md:mb-12">Ongoing Projects</h2>
            <div className="space-y-8 md:space-y-10">
              
              <div>
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-start mb-4">
                  <img
                    src={project1}
                    alt="Privacy-Preserving Collaborative Learning"
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="w-full sm:w-80 h-64 sm:h-60 object-cover rounded-2xl shadow-md flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl sm:text-2xl font-bold mb-2">Privacy-Preserving Collaborative Learning</h3>
                    <p className="text-foreground leading-relaxed">
                      Studies how firms can jointly train predictive models while limiting the leakage of proprietary demand,
                      inventory, or operational data; develops privacy-preserving learning mechanisms that trade off model
                      performance, coordination benefits, and information exposure.
                    </p>
                    <p className="text-sm text-muted-foreground mt-2"><span className="font-semibold">Methodologies:</span> Differential privacy, federated learning, stochastic optimization, game theory.</p>
                  </div>
                </div>
              </div>

              <hr className="border-t border-border/60" />

              
              <div>
                <div className="flex flex-col sm:flex-row-reverse gap-4 sm:gap-8 items-start mb-4">
                  <img
                    src={project2}
                    alt="Transfer Learning for Privacy-Aware Agentic AI"
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="w-full sm:w-80 h-64 sm:h-60 object-cover rounded-2xl shadow-md flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl sm:text-2xl font-bold mb-2">Transfer Learning for Privacy-Aware Agentic AI</h3>
                    <p className="text-foreground leading-relaxed">
                      Studies how agentic AI systems can transfer knowledge across related tasks or users while respecting
                      privacy constraints; characterizes when transfer improves decision quality and when it amplifies
                      privacy risks or model misspecification.
                    </p>
                    <p className="text-sm text-muted-foreground mt-2"><span className="font-semibold">Methodologies:</span> Transfer learning, differential privacy, online learning, statistical learning theory.</p>
                  </div>
                </div>
              </div>

              <hr className="border-t border-border/60" />

              
              <div>
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-start mb-4">
                  <img
                    src={project3}
                    alt="AI Token Allocation in a Production Network"
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="w-full sm:w-80 h-64 sm:h-60 object-cover rounded-2xl shadow-md flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl sm:text-2xl font-bold mb-2">AI Token Allocation in a Production Network</h3>
                    <p className="text-foreground leading-relaxed">
                      Studies how scarce AI inference capacity should be allocated across tasks, stages, and firms in a
                      production network; develops models for prioritizing token budgets when AI assistance affects
                      downstream productivity and bottlenecks.
                    </p>
                    <p className="text-sm text-muted-foreground mt-2"><span className="font-semibold">Methodologies:</span> Network optimization, queueing theory, mechanism design, dynamic resource allocation.</p>
                  </div>
                </div>
              </div>

              <hr className="border-t border-border/60" />

              
              <div>
                <div className="flex flex-col sm:flex-row-reverse gap-4 sm:gap-8 items-start mb-4">
                  <img
                    src={project4}
                    alt="Pricing For EV Chargers Under Congestion"
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="w-full sm:w-80 h-64 sm:h-60 object-cover rounded-2xl shadow-md flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl sm:text-2xl font-bold mb-2">Pricing For EV Chargers Under Congestion</h3>
                    <p className="text-foreground leading-relaxed">
                      Studies dynamic pricing for electric vehicle charging stations when drivers face congestion and
                      heterogeneous charging needs; designs congestion-aware prices that manage station utilization while
                      accounting for driver substitution and timing responses.
                    </p>
                    <p className="text-sm text-muted-foreground mt-2"><span className="font-semibold">Methodologies:</span> Dynamic pricing, queueing theory, stochastic modeling, choice modeling.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          */}
        </div>
      </section>

      {/* Teaching Section */}
      <section id="teaching" className="py-8 sm:py-10 md:py-12 px-4 sm:px-8 md:px-10 bg-[#E5E4E0]">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 md:mb-12">Teaching</h1>

          {/* Subsection 1: Johnson Graduate School of Management, Cornell University */}
          <section className="mb-4 md:mb-6">
            <h2 className="text-xl sm:text-2xl font-bold mb-6 md:mb-8">
              Johnson Graduate School of Management, Cornell University
            </h2>

            <div className="flex flex-col md:flex-row md:items-stretch gap-8 md:gap-12">
              {/* Left column: Instructor + Directed Reading Mentor */}
              <div className="flex-1 flex flex-col justify-between md:gap-10">
                {/* Instructor */}
                <div>
                  <h3 className="text-lg sm:text-xl font-bold mb-3 md:mb-4">Instructor</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 py-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-black mt-[0.4375rem] flex-shrink-0" />
                      <div>
                        <h4 className="text-lg font-bold mb-1">Guest Lecturer, AI and Digital Transformations</h4>
                        <p className="text-muted-foreground text-base mb-1">MBA Elective</p>
                        <p className="text-foreground text-base">Presented on structuring human oversight of multi-step AI agent workflows</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 py-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-black mt-[0.4375rem] flex-shrink-0" />
                      <div>
                        <h4 className="text-lg font-bold mb-1">Co-instructor, Managing Operations</h4>
                        <p className="text-muted-foreground text-base mb-1">MBA Core</p>
                        <p className="text-foreground text-base mb-1">Evaluations:</p>
                        <div className="space-y-0.5 text-foreground text-base">
                          <div>Spring 2023: 4.85/5 (26 respondents)</div>
                          <div>Fall 2022: 4.75/5 (20 respondents)</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Directed Reading Mentor */}
                <div>
                  <h3 className="text-lg sm:text-xl font-bold mb-3 md:mb-4">Directed Reading Mentor</h3>
                  <div className="flex items-start gap-3 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-black mt-[0.4375rem] flex-shrink-0" />
                    <p className="text-foreground text-base">Guided MBA students in translating an academic paper's algorithm into an applied industry showcase.</p>
                  </div>
                </div>
              </div>

              {/* Right column: Teaching Assistant */}
              <div className="flex-1 flex flex-col">
                <h3 className="text-lg sm:text-xl font-bold mb-3 md:mb-4">Teaching Assistant</h3>
                <div className="flex flex-col justify-between flex-1">
                  <div className="flex items-start gap-3 py-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-black mt-[0.4375rem] flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="text-lg font-bold">Business Data Analysis with SQL</h4>
                        <span className="text-muted-foreground text-base whitespace-nowrap">Summer 2024</span>
                      </div>
                      <p className="text-muted-foreground text-base">MBA Elective</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 py-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-black mt-[0.4375rem] flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="text-lg font-bold">Generative AI for Business Transformation</h4>
                        <span className="text-muted-foreground text-base whitespace-nowrap">Spring 2024</span>
                      </div>
                      <p className="text-muted-foreground text-base">eCornell Certificate Program</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 py-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-black mt-[0.4375rem] flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="text-lg font-bold">Managing Operations</h4>
                        <span className="text-muted-foreground text-base whitespace-nowrap">Fall 2023, Spring 2021</span>
                      </div>
                      <p className="text-muted-foreground text-base">EMBA</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 py-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-black mt-[0.4375rem] flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="text-lg font-bold">Operations Management</h4>
                        <span className="text-muted-foreground text-base whitespace-nowrap">Spring 2023</span>
                      </div>
                      <p className="text-muted-foreground text-base">Cornell-Peking MBA</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 py-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-black mt-[0.4375rem] flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="text-lg font-bold">Innovation & New Venture Creation / The Customer Experience</h4>
                        <span className="text-muted-foreground text-base whitespace-nowrap">Fall 2021</span>
                      </div>
                      <p className="text-muted-foreground text-base">MBA Elective</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

        </div>
      </section>

      {/* Service & Awards Section */}
      <section id="service-awards" className="py-8 sm:py-10 md:py-12 px-4 sm:px-8 md:px-10 bg-[#FFFEFB]">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">Service & Awards</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {/* Professional Service */}
            <div className="flex flex-col h-full">
              <h2 className="text-base sm:text-lg md:text-xl font-bold mb-2 md:mb-3">Professional Service</h2>
              <ul className="text-xs sm:text-sm md:text-base list-none flex-1 flex flex-col justify-between">
                <li className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                  <span className="font-medium flex-1">Reviewer for MSOM Annual Conference</span>
                  <span className="text-muted-foreground sm:w-28 sm:text-right">2025</span>
                </li>
                <li className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                  <span className="font-medium flex-1">Doctoral Fellow, Digital Life Initiative, Cornell University</span>
                  <span className="text-muted-foreground sm:w-28 sm:text-right">2024 - 2025</span>
                </li>
                <li className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                  <span className="font-medium flex-1">Co-chair, OTIM PhD Forum, Cornell University</span>
                  <span className="text-muted-foreground sm:w-28 sm:text-right">2022 - 2023</span>
                </li>
                <li className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                  <span className="font-medium flex-1">Session Co-chair, 2022 INFORMS Annual Conference</span>
                  <span className="text-muted-foreground sm:w-28 sm:text-right">2022</span>
                </li>
              </ul>
            </div>

            {/* Honors & Awards */}
            <div>
              <h2 className="text-base sm:text-lg md:text-xl font-bold mb-2 md:mb-3">Honors & Awards</h2>
              <ul className="space-y-1 text-xs sm:text-sm md:text-base list-none">
                <li className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                  <span className="font-medium flex-1">Byron E. Grote Johnson Professional Scholarship, Cornell University</span>
                  <span className="text-muted-foreground sm:w-28 sm:text-right">2021, 2024</span>
                </li>
                <li className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                  <span className="font-medium flex-1">Digital Life Initiative Doctoral Fellowship, Cornell University</span>
                  <span className="text-muted-foreground sm:w-28 sm:text-right">2024</span>
                </li>
                <li className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                  <span className="font-medium flex-1">Cornell University Doctoral Fellowship</span>
                  <span className="text-muted-foreground sm:w-28 sm:text-right">2020 - 2026</span>
                </li>
                <li className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                  <span className="font-medium flex-1">Noel Croucher Graduate Fellowship ($20,000), Cornell University</span>
                  <span className="text-muted-foreground sm:w-28 sm:text-right">2019</span>
                </li>
                <li className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                  <span className="font-medium flex-1">Lester B. Knight Scholarship ($40,000), Cornell University</span>
                  <span className="text-muted-foreground sm:w-28 sm:text-right">2019</span>
                </li>
                <li className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                  <span className="font-medium flex-1">First Class Study Scholarship, Renmin University of China</span>
                  <span className="text-muted-foreground sm:w-28 sm:text-right">2018</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pronouncing My Name Section */}
      <section id="pronouncing-my-name" className="py-8 sm:py-10 md:py-12 px-4 sm:px-8 md:px-10 bg-[#E5E4E0]">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">How to Pronounce My Name</h1>

          {/* Pronouncing My Name */}
          <div className="mb-6 md:mb-8">
            <div className="text-base sm:text-lg space-y-3">
              <p className="text-foreground">
                In Mandarin, my name is <span className="font-bold">Yuán Huáibīng</span> (袁怀冰). Huaibing is a poetic Chinese name. "Huai" means to hold or cherish, and "bing" means ice, which traditionally symbolizes purity and integrity. So the name conveys the idea of keeping a pure and principled heart.
              </p>
              <p className="text-foreground">
                It's pronounced "why-bing" — huai rhymes with "why," followed by bing as in the English word.
              </p>
            </div>
          </div>

          <div className="mb-6 md:mb-8">
            <div className="text-base sm:text-lg space-y-3">
              <p className="text-foreground"></p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
