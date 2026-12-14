import { ProjectSection } from '../ProjectWriting';
import '../uos-sections.css';
import './EvilDesignContent.css';

export default function EvilDesignContent() {
  return (
    <>
      <ProjectSection title="Background" titleId="evil-background" first>
        <p className="uos-sec-prose">
          As generative AI takes part in webpage design, a model has to do more than generate a
          page. It also has to judge whether the result is clear, usable, coherent, and in line
          with a person&apos;s design preferences.
        </p>
        <p className="uos-sec-prose">
          &quot;Good design&quot; is not like code formatting, which can be checked against a single
          standard. A page can run and still have an unclear heading hierarchy, disorganized
          information, or components that do not share a style. A model can check whether a page
          contains specified content. It may not be able to stably compare which of two pages is
          easier to understand, or which is more worthy of trust.
        </p>
        <p className="uos-sec-prose">
          Reinforcement learning and preference optimization can use pairwise comparison as a
          training signal: a rater compares two results for the same task, records which is better,
          and those preferences can later improve an evaluation model or a generation model. Before
          that judgment data can be collected, someone first has to produce enough candidates that
          are reliable and clearly different. Asking designers to make large numbers of pages from
          scratch is costly, slow, and hard to cover different kinds of design problems
          systematically.
        </p>
      </ProjectSection>

      <ProjectSection title="Core goal" titleId="evil-goal">
        <ol className="uos-flow">
          <li>
            <span className="uos-flow-num">01</span>
            <div>
              <p className="uos-flow-title">An internal tool for large-model companies</p>
              <p className="uos-flow-desc">
                This tool is not for consumer users. It is an internal tool at large-model
                companies, used to generate training data.
              </p>
            </div>
          </li>
          <li>
            <span className="uos-flow-num">02</span>
            <div>
              <p className="uos-flow-title">Training a reward model</p>
              <p className="uos-flow-desc">
                The core purpose is to generate clear comparisons of good and bad samples, and use
                them to train a reward model (a judge), in order to address the problem that human
                annotation standards are hard to unify.
              </p>
            </div>
          </li>
        </ol>
        <div className="evil-demo">
        <a
          className="evil-demo-link"
          href="https://evil-design-showcase-su6b.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          View live demo <span aria-hidden="true">↗</span>
        </a>
        </div>
      </ProjectSection>

      <ProjectSection title="Why make it worse" titleId="evil-why">
        <p className="uos-sec-prose">
          This project starts from a normal webpage and, by controllable rules, generates a
          moderately degraded version. That version and the original form a Before / After design
          pair.
        </p>
        <p className="uos-sec-prose">
          Making a page worse here is not a way to produce absurd or unusable pages. It is a way to
          change some design relationships in a chosen direction — for example, weakening the
          heading hierarchy, breaking the spacing rhythm of repeated cards, or lowering the text
          emphasis of a primary button. The page still keeps its main content and interactions, so
          a rater can focus on the design change itself and judge whether those changes affect the
          overall experience.
        </p>
        <p className="uos-sec-prose">
          This approach has a chance to lower the cost of producing candidate samples: each
          comparison page does not have to be designed from scratch. It cannot replace human
          evaluation, and it cannot automatically prove that a variant is in fact worse. How much
          annotation time it actually saves, and whether the generated preference pairs help
          training, both need later verification.
        </p>
      </ProjectSection>

      <ProjectSection title="Value" titleId="evil-value">
        <ol className="uos-flow">
          <li>
            <span className="uos-flow-num">01</span>
            <div>
              <p className="uos-flow-title">
                Lower the barrier to making design comparison samples
              </p>
              <p className="uos-flow-desc">
                Use one fixed, reproducible mutation scheme to make a comparison version from an
                existing webpage, or from a normal webpage generated by AI, and reduce the work of
                manually remaking similar pages.
              </p>
            </div>
          </li>
          <li>
            <span className="uos-flow-num">02</span>
            <div>
              <p className="uos-flow-title">Make design changes explainable and checkable</p>
              <p className="uos-flow-desc">
                The system records which page elements were changed and how the parameters changed,
                and checks in a browser whether the page loads, whether it overflows, and whether
                the main interactions still work. Raters and researchers can trace the difference
                in each Before / After pair.
              </p>
            </div>
          </li>
          <li>
            <span className="uos-flow-num">03</span>
            <div>
              <p className="uos-flow-title">
                Support exploring webpage design preference evaluation
              </p>
              <p className="uos-flow-desc">
                Real raters can compare versions A and B, choose the one they prefer, choose
                &quot;about the same,&quot; and leave a reason. Brought together, these judgments
                can show which design changes are easier to notice, which may have no effect, and
                which may even make the variant more liked.
              </p>
            </div>
          </li>
          <li>
            <span className="uos-flow-num">04</span>
            <div>
              <p className="uos-flow-title">Provide candidate data for later model research</p>
              <p className="uos-flow-desc">
                Comparison results confirmed by people, or by an independent evaluation method, can
                serve as candidate data for later training of a design evaluation model, a reward
                model, or a preference-optimization method. The current project only generates and
                checks candidate webpage pairs. It has not shown that this data is ready for
                training, and it has not started training a reward model.
              </p>
            </div>
          </li>
        </ol>
      </ProjectSection>

      <ProjectSection title="Pipeline" titleId="evil-pipeline">
        <img
          src="/assets/Evil%20Design/evil-design-pipeline.jpg"
          alt="Evil Design pipeline"
          loading="lazy"
          decoding="async"
          style={{ display: 'block', width: '100%', height: 'auto' }}
        />
      </ProjectSection>
    </>
  );
}
