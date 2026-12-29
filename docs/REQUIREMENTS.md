# Hevy Intelligence: Complete project initialization and implementation

## 1. Product vision

Hevy Intelligence is an independent workout intelligence and decision-support application designed to complement Hevy.

Hevy records what users do during training. Intelligence helps them understand what their training history reveals.

The application must analyze historical workout data to identify:

- Exercise progression.
- Performance stagnation.
- Training habits.
- Personal records.
- Training consistency.
- Meaningful changes over time.
- Relationships between training variables.
- Potential training opportunities.
- Unexpected patterns.
- Personalized, actionable observations.

The objective is not to recreate a workout tracker or display another collection of conventional fitness statistics.

Every major feature should help users answer a meaningful training question or investigate a potential finding.

The application must distinguish observations, estimates, correlations and recommendations.

## 2. Current development restrictions

Everything is local.

We have not yet established:

- A remote Git repository.
- A public website.
- A production domain.
- Production hosting.
- Production infrastructure.
- Hevy OAuth credentials specifically for this application.
- Deployment automation.

Do not initialize Git, create remote repositories, deploy anything publicly, register external applications or configure paid services.

We will establish GitHub, hosting, the public website and production Hevy integration separately.

Do not reuse Hevy Arena credentials, databases, tokens or production resources.

Build a complete, functional local application first, while preparing the architecture for future deployment.

## 3. Product principles

Apply these principles throughout development:

- Explain findings rather than simply displaying numbers.
- Prioritize meaningful user interactions.
- Make calculations transparent and reproducible.
- Use evidence rather than speculation.
- Preserve user privacy.
- Avoid unnecessary medical or health inferences.
- Separate measured facts from estimated values.
- Communicate uncertainty and data limitations.
- Avoid generic AI-generated recommendations.
- Do not encourage unsafe training practices.
- Build functionality before extensive visual refinement.

A user should be able to understand why an insight was generated, inspect its supporting data and explore alternative explanations.

## 4. Initial technical assessment

Before implementation, perform a concise assessment of:

- Current official Hevy API capabilities.
- OAuth scopes and application permissions.
- Historical workout availability.
- Exercise template identifiers.
- Exercise history availability.
- Workout export formats.
- Free versus Pro account limitations.
- API pagination and rate limits.
- Local storage and analysis options.
- Future Cloudflare compatibility.
- Relevant library licenses.

Do not assume that Hevy's user-interface history limitations are identical to its API history limitations.

The first integration milestone must compare, when authorized data becomes available:

- Total workout count.
- Oldest accessible workout.
- Available exercise history.
- API workout history.
- User-provided Hevy export history.
- Free and Pro account behavior.

Do not build conclusions from incomplete history without clearly identifying the limitation.

Use official documentation and verify current capabilities.

If live credentials are unavailable, proceed using explicitly identified synthetic fixtures and supported user-provided exports.

## 5. Technology stack

Preferred stack:

- React.
- TypeScript with strict typing.
- Vite.
- Hono.
- SQLite for local development.
- A database abstraction compatible with future Cloudflare D1 where practical.
- Zod for runtime validation.
- Apache ECharts for interactive charts.
- Web Workers for intensive client-side calculations where beneficial.
- i18next.
- Vitest.
- Playwright.

Inspect the available local environment before selecting versions.

Use stable, compatible dependencies and lockfiles.

Do not introduce a separate Python service, microservices, external AI API or cloud database unless a genuine technical limitation justifies it.

Keep the application deployable using a low-cost architecture.

Do not overengineer the initial implementation.

## 6. Project architecture

Build a modular application with clear responsibility boundaries.

Suggested organization:

- src/app: application initialization, routing and configuration.
- src/features/dashboard: prioritized personal insights.
- src/features/exercises: exercise browsing and analysis.
- src/features/progression: long-term progress.
- src/features/plateaus: stagnation detection and investigation.
- src/features/patterns: training habit analysis.
- src/features/comparisons: historical and contextual comparisons.
- src/features/recovery: descriptive session-spacing analysis.
- src/features/routines: routine analysis.
- src/features/records: personal records and milestones.
- src/features/recommendations: evidence-based suggestions.
- src/features/reports: weekly, monthly and yearly summaries.
- src/features/explore: interactive data investigation.
- src/features/settings: preferences and data management.
- src/components: reusable interface components.
- src/core/domain: shared domain models.
- src/core/statistics: reusable statistical calculations.
- src/core/metrics: training metric definitions.
- src/core/normalization: units, exercise identity and data normalization.
- src/core/insights: insight generation and evidence contracts.
- src/core/validation: input and calculation validation.
- src/core/time: timezone and calendar handling.
- src/workers: supported background calculations.
- src/locales: translation resources.
- src/styles: shared design tokens.
- server/routes: backend API routes.
- server/services: application and data services.
- server/integrations/hevy: provider integration.
- server/integrations/imports: supported workout import formats.
- server/repositories: persistence implementation.
- server/jobs: synchronization and analysis jobs.
- database/migrations: versioned database schema.
- tests/unit: deterministic calculations.
- tests/integration: database and service tests.
- tests/e2e: application workflows.
- tests/fixtures: synthetic and explicitly authorized datasets.
- docs: compact project documentation.

Adapt the structure where implementation requirements justify changes.

Do not create unnecessary empty folders.

Avoid oversized files with unrelated responsibilities.

Keep statistical algorithms independent of React components and database implementations.

Avoid duplicating calculations between backend and frontend.

## 7. Documentation and AI context management

Apply the lessons learned from Hevy Arena.

Create:

### AGENTS.md

A compact permanent instruction file, preferably 300 to 500 words, covering:

- Architecture conventions.
- Coding standards.
- Data integrity.
- Security and privacy.
- Testing requirements.
- Token efficiency.
- Continuous implementation workflow.
- Reporting requirements.
- Local-only development restrictions.

### docs/CURRENT_STATE.md

A concise snapshot containing:

- Current functionality.
- Active development task.
- Latest validation results.
- Known limitations.
- Relevant decisions.
- Next implementation group.

Do not turn this into an accumulating development diary.

### docs/ROADMAP.md

The authoritative implementation checklist.

Give individual requirements stable identifiers, acceptance criteria and explicit statuses:

- Pending.
- In progress.
- Partial.
- Implemented.
- Validated.
- Blocked.

Distinguish synthetic validation, real-data validation and production validation.

Preserve unfinished requirements.

### docs/ARCHITECTURE.md

Document:

- Application structure.
- Data ingestion.
- Normalization.
- Analysis pipeline.
- Database relationships.
- Insight generation.
- Security boundaries.
- Future deployment requirements.

### docs/DECISIONS.md

Record significant technical, statistical and product decisions, including their justification and limitations.

### README.md

Provide installation, configuration, local startup, data import and testing instructions.

Documentation rules:

- Do not duplicate information.
- Do not create a document for every implementation task.
- Keep documentation compact.
- Update only materially changed sections.
- Read AGENTS.md and CURRENT_STATE.md first.
- Read only relevant roadmap sections and implementation files.
- Preserve enough context to resume after context compaction.

## 8. Data ingestion and future Hevy integration

Build a provider-independent ingestion pipeline.

Initially support:

- Explicitly identified synthetic workout datasets.
- User-provided workout exports.
- Local import validation.
- Historical data ingestion.
- Manual reimport.
- Import summaries and error reporting.

Prepare the Hevy integration layer for future authorized access to:

- User profile.
- Workout history.
- Workout details.
- Exercise templates.
- Exercise history.
- Workout routines, where supported.
- Workout creation, modification and deletion events, where supported.

Do not implement production OAuth until the separate application and authorization are available.

Do not scrape Hevy or bypass provider restrictions.

Never assume an endpoint or scope exists without verification.

Implement:

- Pagination.
- Retry handling.
- Rate-limit awareness.
- Idempotent synchronization.
- Data reconciliation.
- Correction and deletion handling.
- Import provenance.
- Synchronization status.

Never silently replace actual data with synthetic data.

## 9. Database architecture

Design the database before implementing extensive visualizations.

Support appropriately normalized records for:

- Local profiles.
- Data sources.
- Import runs.
- Workouts.
- Workout exercises.
- Exercise templates.
- Exercise variants.
- Sets.
- Set classifications.
- Training metrics.
- Analysis results.
- Insight records.
- Insight evidence.
- User feedback.
- Saved comparisons.
- Training preferences.
- Reports.
- Synchronization state.

Adjust the exact schema according to actual available data.

Use stable provider identifiers where available.

Use foreign keys, indexes and uniqueness constraints.

Prevent duplicate workouts and sets during repeated imports.

Preserve provenance and analysis rule versions.

Do not store unnecessary sensitive information.

Support schema migrations and safe recovery.

## 10. Data normalization

Create a reliable normalization layer.

Handle:

- Kilograms and pounds.
- Distance units.
- Duration units.
- Timezones.
- Workout dates.
- Exercise identifiers.
- Custom exercises.
- Exercise name changes.
- Equipment variants.
- Set types.
- Warm-up sets.
- Working sets.
- Drop sets.
- Timed exercises.
- Bodyweight exercises.
- Weighted bodyweight exercises.
- Assisted exercises.
- Missing weight.
- Missing repetitions.
- Incomplete records.
- Invalid values.

Do not merge exercises simply because their display names are similar.

Do not compare machine weights across equipment variants unless the comparison is meaningful.

Allow users to review and correct uncertain exercise mappings.

Distinguish external load from assistance.

Never interpret missing measurements as zero without explicit justification.

## 11. Data quality and completeness

Implement a dedicated data-quality engine.

Evaluate:

- Historical coverage.
- Missing periods.
- Missing exercise identifiers.
- Incomplete sets.
- Invalid measurements.
- Duplicate records.
- Inconsistent units.
- Unusual values.
- Ambiguous exercise variants.
- Insufficient sample sizes.

Show users whether an analysis is based on:

- Complete available history.
- A selected date range.
- Partial history.
- A limited number of comparable observations.
- Estimated or manually corrected information.

Do not silently remove unusual but potentially valid workouts.

Allow users to exclude selected sessions from an analysis without deleting the original records.

Explain the impact of exclusions.

Provide a visible data-quality and coverage summary.

## 12. Statistical analysis engine

Develop reusable, deterministic statistical functions.

Support:

- Counts.
- Means.
- Medians.
- Percentiles.
- Standard deviation.
- Interquartile ranges.
- Rolling averages.
- Weighted averages.
- Trend slopes.
- Relative and absolute changes.
- Distribution analysis.
- Outlier identification.
- Correlation calculations.
- Confidence intervals where statistically appropriate.
- Minimum sample requirements.
- Comparable historical windows.

Do not claim statistical significance unless a valid statistical procedure supports it.

Avoid generating misleading precision from small datasets.

Account for repeated observations from the same user and temporal dependencies where relevant.

Keep all statistical methods documented and testable.

Record the method and parameters used to generate important findings.

## 13. Training metrics

Implement appropriately supported metrics, including:

- Workout frequency.
- Exercise frequency.
- Working-set count.
- Repetition count.
- External training volume.
- Session duration.
- Average working weight.
- Maximum recorded weight.
- Maximum repetitions at a given weight.
- Estimated one-repetition maximum.
- Estimated relative progression.
- Exercise consistency.
- Training interval distribution.
- Personal records.

Use exercise-appropriate metrics.

For estimated one-repetition maximum:

- Document the formula.
- Apply appropriate repetition-range limits.
- Explain uncertainty.
- Avoid applying the formula to unsupported exercise types.
- Allow users to compare supported estimation methods where justified.

Do not treat total external volume as a complete measure of training stimulus, muscular growth or effort.

## 14. Exercise progression analysis

This is a central product feature.

For every sufficiently supported exercise, provide:

- Complete available exercise history.
- Weight progression.
- Repetition progression.
- Estimated strength progression.
- Working-set progression.
- Volume progression.
- Personal records.
- Best comparable performances.
- Performance consistency.
- Recent versus historical trends.
- Progression speed.
- Time since the latest measurable improvement.

Allow comparison by:

- Last month.
- Last three months.
- Last six months.
- Last year.
- Complete available history.
- Custom periods.
- Comparable training blocks.

Use appropriate exercise variants and comparable sets.

Explain which metrics support the conclusion.

Do not claim that increasing volume necessarily means increasing strength.

Support cases where weight remains constant but repetitions improve.

Support cases where weight increases while repetitions decrease.

Make charts interactive and allow users to inspect original supporting sets.

## 15. Plateau and stagnation detection

Implement a configurable plateau detection engine.

Identify potential stagnation in:

- External working weight.
- Repetitions at comparable loads.
- Estimated strength.
- Comparable exercise performance.
- Other supported exercise-specific metrics.

Consider:

- Number of comparable sessions.
- Exercise frequency.
- Historical variability.
- Recent trends.
- Exercise changes.
- Training interruptions.
- Data completeness.
- User-defined goals.
- Selected analysis periods.

Distinguish:

- Potential plateau.
- Stable performance.
- Measurable improvement.
- Temporary regression.
- Insufficient evidence.

Do not classify every period without a personal record as stagnation.

Do not treat intentional maintenance or deload periods as failure.

Allow users to adjust detection sensitivity.

Every finding must include:

- The affected exercise.
- The analysis period.
- Relevant measurements.
- Supporting observations.
- Confidence or evidence quality.
- Alternative explanations.
- An action to investigate further.

Provide cautious suggestions rather than definitive exercise prescriptions.

## 16. Training timing intelligence

Analyze whether recorded performance differs according to:

- Time of day.
- Day of week.
- Session order.
- Training frequency.
- Time between comparable sessions.
- Position within a workout.

Compare like-for-like exercise performances where possible.

Use suitable local timestamps and timezone handling.

Present findings such as:

- Morning performances versus evening performances.
- Monday versus Friday performances.
- Performance after different intervals between sessions.
- Exercise performance when performed earlier or later in a workout.

Account for potential confounding factors.

A user training different exercises at different times does not establish that one time is better.

Require sufficient comparable observations.

Report associations, not causal conclusions.

Allow users to inspect the underlying sample.

## 17. Training distribution and balance

Analyze the user's recorded training distribution.

Support:

- Exercise frequency.
- Exercise variety.
- Training-day distribution.
- Muscle-group distribution using reliable exercise mappings.
- Working-set distribution.
- Movement-pattern distribution.
- Changes across training blocks.
- Dominant exercises.
- Underrepresented recorded movements.
- Repeated exercise selections.

Distinguish primary and secondary muscle-group mappings where available.

Allow users to correct exercise classifications.

Do not present approximate muscle-group volume as a precise physiological measurement.

Do not assume that an underrepresented muscle group necessarily needs more training.

Account for the user's declared goals and training preferences.

## 18. Session spacing and performance patterns

Analyze descriptive relationships between recorded session spacing and performance.

Support:

- Time between workouts.
- Time between comparable exercise sessions.
- Performance following shorter or longer training intervals.
- Changes following breaks.
- Historical return-to-training patterns.
- Performance variability across consecutive training days.

Do not infer physiological recovery from workout timestamps alone.

Do not invent sleep, nutrition, stress, injury or readiness information.

Use terminology such as recorded session spacing and observed performance patterns.

Never present a numerical recovery score without a validated method and sufficient supporting data.

If the user voluntarily supplies additional relevant information in the future, keep that functionality separately consented and clearly distinguish self-reported information.

Do not introduce unnecessary health-data collection during local development.

## 19. Within-workout performance analysis

Analyze supported exercise performances within individual workouts.

Include:

- Exercise order.
- Set order.
- Repetition changes between sets.
- Weight changes between sets.
- Estimated performance variation.
- First-set versus later-set performance.
- Set consistency.
- Exercise performance relative to its usual position in a workout.

Support comparisons between workouts with different exercise ordering.

Do not assume that declining repetitions necessarily indicate poor recovery, excessive fatigue or incorrect programming.

Do not infer actual rest periods unless reliable set-level timestamps exist.

Explicitly distinguish recorded rest intervals from unavailable or estimated intervals.

## 20. Routine intelligence

Where authorized routine data or user-provided routine definitions exist, implement:

- Routine frequency.
- Exercise selection.
- Routine consistency.
- Routine changes over time.
- Planned versus recorded exercises.
- Planned versus recorded sets.
- Routine performance history.
- Exercise order analysis.
- Historical routine comparisons.

Allow users to compare the same exercise across different routines.

Identify potential duplication or underrepresentation in routine structures.

Provide actionable questions and configurable suggestions.

Do not automatically modify a user's Hevy routine.

Do not assume that provider routine identifiers or historical versions are available unless verified.

Keep unsupported routine functionality appropriately gated.

## 21. Personal records and milestones

Build an independent personal-record engine.

Support exercise-appropriate records such as:

- Maximum recorded weight.
- Highest repetitions at a given weight.
- Best comparable set.
- Highest supported estimated one-repetition maximum.
- Highest measured session volume where relevant.
- Long-term progression milestones.
- Return to a previous performance level.

Track:

- Date achieved.
- Supporting set.
- Previous comparable record.
- Absolute improvement.
- Relative improvement.
- Analysis rule version.

Reconcile records when underlying workouts are corrected or deleted.

Do not award gamified medals, XP or ranks.

That functionality belongs to Hevy Arena.

The purpose here is to explain measurable training progress.

## 22. Interactive comparison engine

Allow users to investigate their own data rather than only receive automatic findings.

Support comparing:

- Two exercises where metrics are meaningfully comparable.
- Two historical periods.
- Two training blocks.
- Different times of day.
- Different weekdays.
- Different exercise positions.
- Different training frequencies.
- Different session intervals.
- Different routine configurations.

Provide interactive controls for:

- Date ranges.
- Exercise selection.
- Metric selection.
- Set-type filters.
- Excluded sessions.
- Minimum comparable repetitions.
- Aggregation method.
- Comparison windows.

Display the sample size and evidence behind each result.

Allow users to save useful comparisons.

Do not permit misleading comparisons without explaining their limitations.

## 23. Personalized insight engine

Create a deterministic, evidence-based insight system.

Every insight must contain:

- Stable identifier.
- Insight category.
- Subject or exercise.
- Relevant period.
- Headline.
- Supporting measurements.
- Evidence quality.
- Explanation.
- Limitations.
- Potential alternative explanations.
- Relevant user action.
- Source records.
- Analysis rule version.

Example insight categories:

- Progression.
- Potential stagnation.
- Personal records.
- Consistency.
- Training timing.
- Exercise distribution.
- Routine changes.
- Performance variability.
- Within-session patterns.
- Long-term milestones.

Prioritize insights according to:

- Evidence quality.
- Magnitude of observed change.
- Recency.
- Relevance to user goals.
- Novelty.
- Actionability.

Avoid repeatedly displaying the same unchanged insight.

Never generate a finding solely to fill an empty dashboard.

Provide an appropriate insufficient-data state.

## 24. Interactive insights

This is a mandatory product requirement.

Insights must not be static informational cards.

Allow users to:

- Open a finding.
- Inspect supporting workout records.
- Explore the associated chart.
- Change the comparison period.
- Change relevant filters.
- Examine alternative explanations.
- Save an insight.
- Dismiss an insight.
- Mark an insight as useful or irrelevant.
- Create a personal monitoring objective.
- Revisit historical findings.

Persist user choices and insight history.

Use feedback to improve deterministic insight prioritization.

Do not introduce meaningless reveal buttons, artificial delays or forced engagement.

The interaction must help the user understand or act on their training data.

## 25. Personal monitoring objectives

Allow users to define measurements they want Intelligence to monitor.

Examples:

- Monitor bench press progression.
- Detect potential stagnation in selected exercises.
- Compare morning and evening performance.
- Monitor weekly training consistency.
- Track performance following a routine change.
- Compare two selected training blocks.

Each objective should contain:

- User-defined subject.
- Metric.
- Baseline period.
- Monitoring period.
- Applicable comparison rules.
- Evidence requirements.
- Current status.

Allow users to edit, pause, complete and delete objectives.

Provide updated findings as new data becomes available.

Do not transform objectives into competitive quests or reward systems.

## 26. Recommendation engine

Build an evidence-based suggestion layer.

Recommendations should derive from verified observations and user-selected goals.

Examples:

- Review an exercise where comparable performance has remained stable.
- Investigate whether exercise order is associated with a performance difference.
- Compare recent training patterns with a previous successful period.
- Review an apparent reduction in recorded exercise variety.
- Collect more comparable observations before drawing a conclusion.

Every recommendation must explain:

- Why it appeared.
- What evidence supports it.
- What uncertainty remains.
- What the user can investigate.
- What alternative explanations are plausible.

Do not prescribe unsafe increases in load, frequency or volume.

Do not provide medical diagnoses or claim to prevent injuries.

Do not promise that following a recommendation will improve performance.

Allow users to control the recommendation categories relevant to them.

## 27. AI and natural-language architecture

Initially implement intelligence through deterministic calculations and structured templates.

Do not require an external LLM.

Prepare a replaceable interpretation interface for future optional AI functionality.

Potential future functionality:

- Natural-language questions about workout history.
- Personalized explanations.
- Conversational data exploration.
- Comparative summaries.
- User-directed investigation.

If this is implemented later:

- Calculations must remain deterministic.
- Answers must reference actual supporting records.
- The model must not invent workout statistics.
- Private workout data must not be sent externally without appropriate authorization and explicit consent.
- No user data may be used for model training without the necessary permissions.
- External AI functionality must remain optional.
- Unsupported questions must return an understandable limitation.

During local development, implement useful structured question templates and interactive exploration without requiring an external model.

## 28. Weekly, monthly and yearly reports

Build personalized reports based on actual available history.

Support:

### Weekly reports

- Training summary.
- Relevant performance changes.
- New personal records.
- Emerging patterns.
- Findings requiring further observation.

### Monthly reports

- Exercise progression.
- Training consistency.
- Meaningful changes.
- Potential stagnation.
- Training distribution.
- Comparisons with earlier periods.

### Yearly reports

- Long-term training evolution.
- Major progression milestones.
- Exercise history.
- Consistency patterns.
- Significant changes in recorded performance.

Allow users to explore the evidence behind every major conclusion.

Provide local exports where appropriate.

Do not fabricate reports for missing historical periods.

## 29. Application pages

Build the following functional local application screens.

### Home

A prioritized intelligence briefing containing:

- Most relevant current findings.
- Exercises requiring investigation.
- Recent progression milestones.
- Active monitoring objectives.
- Data-quality summary.
- Relevant shortcuts.

Do not turn Home into a generic statistics dashboard.

### Exercises

- Searchable exercise history.
- Progression summaries.
- Personal records.
- Trend status.
- Detailed individual exercise analysis.

### Progression

- Historical performance.
- Interactive timelines.
- Comparable training periods.
- Long-term trends.

### Plateaus

- Potential stagnation.
- Supporting evidence.
- Adjustable sensitivity.
- Investigation controls.

### Patterns

- Training timing.
- Frequency.
- Session spacing.
- Exercise distribution.
- Within-workout patterns.

### Explore

An interactive analysis workspace where users choose metrics, filters and comparison periods.

### Insights

- Current findings.
- Saved findings.
- Dismissed findings.
- Historical insights.
- Evidence and feedback.

### Reports

- Weekly summaries.
- Monthly summaries.
- Annual summaries.
- Historical report navigation.

### Settings

- Data import.
- Future provider connection.
- Units.
- Timezone.
- Analysis preferences.
- User goals.
- Language.
- Privacy.
- Local data management.

## 30. Data visualization

Use meaningful visualization rather than decorative charts.

Support:

- Time-series charts.
- Scatter plots.
- Distributions.
- Historical comparison charts.
- Calendar activity views.
- Exercise performance timelines.
- Heatmaps where useful.
- Supporting data tables.

Every chart must identify:

- Metric.
- Units.
- Date range.
- Relevant sample size.
- Applied filters.
- Missing-data behavior.

Support interactive tooltips and appropriate zooming or filtering.

Allow users to inspect the underlying measurements.

Do not truncate axes in misleading ways.

Do not use chart types simply because they look impressive.

Provide accessible alternatives for important chart information.

## 31. Design principles

Apply the lessons learned from Hevy Arena.

Do not spend excessive time polishing the interface before functionality works.

Use a clean, mature, independently recognizable visual foundation.

Prioritize:

- Comfortable typography.
- Neutral backgrounds.
- Restrained accent colors.
- Clear information hierarchy.
- Useful interactions.
- Accessible charts.
- Responsive layouts.
- Consistent components.
- Meaningful empty and error states.

Avoid:

- Excessive cards.
- Oversized banners.
- Unnecessary gradients.
- Generic AI dashboard aesthetics.
- Repetitive numerical summaries.
- Nonfunctional controls.
- Gamified XP, ranks and medals.

The application should feel like a personal training investigation tool.

Every major page must answer a meaningful user question.

Do not build the public marketing website yet.

## 32. Privacy and data management

Privacy is mandatory from the beginning.

Keep all current data local.

Do not upload workout history to external services.

Do not introduce analytics trackers or external AI inference by default.

Collect and store only information necessary for the supported analyses.

Implement:

- Local data export.
- Individual import deletion.
- Workout correction handling.
- Complete local data deletion.
- Insight invalidation after source-data changes.
- Storage failure handling.
- Data provenance.
- Configurable retention where appropriate.
- Clear local-storage limitations.

Avoid exposing private data in logs, screenshots or future version control.

Prepare privacy and consent architecture for future provider integration without pretending that production authorization already exists.

## 33. Security

Implement appropriate local application security.

Include:

- Runtime input validation.
- Safe file import.
- File-size limits.
- Protection against malformed records.
- Database constraints.
- Parameterized queries.
- Cross-site scripting protection.
- Safe error handling.
- Environment configuration.
- Secret protection.
- Dependency integrity.

Keep the local server restricted to localhost by default.

Do not expose real workout data on an unauthenticated public or local-network endpoint.

Prepare future authentication and account-isolation boundaries without introducing unnecessary production infrastructure.

## 34. Performance and scalability

Design for users with several years of training history.

Support efficient processing of:

- Thousands of workouts.
- Large exercise histories.
- Large numbers of sets.
- Multiple comparison periods.
- Complex historical analyses.

Implement:

- Database indexing.
- Paginated retrieval where appropriate.
- Incremental calculations.
- Cached derived results.
- Analysis invalidation after corrections.
- Efficient data transformations.
- Background processing where beneficial.
- Lazy-loaded application routes.
- Efficient chart rendering.
- Resource cleanup.

Avoid recalculating the entire workout history after every interaction.

Do not prematurely introduce distributed infrastructure.

Benchmark using synthetic datasets of increasing size.

Measure actual processing time, memory usage and interface responsiveness.

Keep future Cloudflare resource constraints in mind.

## 35. Localization

Initially support:

- English.
- European Portuguese.

Keep interface text and insight templates separate from calculation logic.

Support translated:

- Metric names.
- Exercise labels.
- Insight explanations.
- Dates.
- Units.
- Numerical formats.
- Recommendations.

Keep internal identifiers language-independent.

Ensure both languages remain synchronized.

Do not introduce additional unreviewed translations during initial implementation.

## 36. Testing and statistical validation

Build deterministic test coverage from the beginning.

Test:

- Data normalization.
- Unit conversions.
- Import validation.
- Duplicate prevention.
- Exercise mapping.
- Missing values.
- Historical corrections.
- Workout deletion.
- Progression calculations.
- Personal records.
- Estimated strength formulas.
- Plateau detection.
- Rolling averages.
- Trend analysis.
- Timezone handling.
- Training timing comparisons.
- Sample-size requirements.
- Outlier handling.
- Correlation calculations.
- Insight prioritization.
- Insight deduplication.
- User feedback.
- Saved comparisons.
- Monitoring objectives.
- Database migrations.
- Data export and deletion.

Create synthetic datasets representing:

- Steady progression.
- Genuine stagnation.
- Intentional maintenance.
- Temporary regression.
- Training breaks.
- Irregular training.
- Changing exercise variants.
- Incorrect units.
- Missing history.
- Sparse observations.
- Unusually long workout histories.
- Misleading correlations.
- Conflicting statistical signals.

Validate expected numerical results independently for critical calculations.

Do not mark statistical functionality complete simply because a chart renders.

Synthetic validation does not establish real-world usefulness.

When authorized real data becomes available, perform separate real-history validation.

## 37. Future Hevy integration and deployment

Document but do not execute:

- Hevy application registration.
- OAuth configuration.
- Required provider authorization.
- Historical synchronization.
- Live updates.
- Production account isolation.
- Cloudflare Workers deployment.
- Cloudflare D1 migrations.
- Production secrets.
- Domain configuration.
- Public landing page.
- Privacy notice publication.
- Competition submission.
- GitHub repository creation.
- Deployment automation.

Do not assume that all proposed analyses are permitted under existing Hevy authorization.

Verify the relevant processing and data-sharing permissions before activation.

Keep Hevy Intelligence functional through supported local imports independently of future OAuth integration.

## 38. Implementation sequence

Follow this dependency order.

### Phase 1: Foundation

- Inspect the environment.
- Establish project structure.
- Configure dependencies.
- Establish compact documentation.
- Create the authoritative roadmap.
- Implement database foundations.
- Implement synthetic datasets and supported imports.

### Phase 2: Data integrity

- Data normalization.
- Unit conversion.
- Exercise mapping.
- Historical persistence.
- Import reconciliation.
- Data-quality analysis.
- Historical coverage reporting.

### Phase 3: Statistical foundation

- Statistical functions.
- Training metric calculations.
- Personal-record detection.
- Historical comparison engine.
- Numerical validation.

### Phase 4: Core intelligence

- Exercise progression.
- Plateau detection.
- Training consistency.
- Training timing.
- Session spacing.
- Exercise distribution.
- Within-workout analysis.

### Phase 5: Interactive intelligence

- Insight generation.
- Evidence inspection.
- User feedback.
- Interactive comparisons.
- Monitoring objectives.
- Recommendation engine.
- Historical reports.

### Phase 6: Complete local application

- Functional application pages.
- Interactive charts.
- Search and filters.
- Settings.
- Localization.
- Accessibility.
- Data exports.
- Local persistence.

### Phase 7: Reliability and validation

- Large-history benchmarks.
- Statistical edge cases.
- Real-data validation when authorized.
- Security review.
- Complete workflow validation.
- Roadmap reconciliation.

### Phase 8: Future production

Document only until explicitly authorized:

- Git.
- Hosting.
- Website.
- Production Hevy integration.
- Production database.
- Public release.
- Competition submission.

## 39. Definition of done

A requirement is complete only when all applicable elements exist:

- Functional implementation.
- Correct mathematical or business logic.
- Working user interactions.
- Appropriate persistence.
- Input validation.
- Error handling.
- Relevant automated tests.
- Accessibility.
- Documented limitations.

A database table, placeholder page, static chart, mock response or generic text does not constitute a completed feature.

Every insight must have supporting evidence.

Every important calculation must be reproducible.

Keep implementation completeness separate from statistical validity, real-data validation and production readiness.

Never silently remove requirements to improve the completion percentage.

## 40. Continuous implementation mode

Use ROADMAP.md as the authoritative implementation checklist.

Whenever I say "Proceed":

1. Resume from the last unfinished requirement.
2. Select the next logical implementation group.
3. Implement as much functional scope as reasonably possible.
4. Run relevant validation.
5. Correct discovered failures.
6. Update ROADMAP.md and CURRENT_STATE.md.
7. Preserve the context required for the next interaction.

Do not repeatedly inspect the entire project.

Do not stop unnecessarily for ordinary implementation decisions.

Resolve ordinary technical details autonomously using established conventions.

Do not stop after implementing only the visible frontend when the underlying functionality is missing.

If a feature depends on unavailable credentials, authorization or data, record the precise blocker and continue with independent requirements.

For significant architectural decisions, briefly analyze the alternatives and obtain my approval before making an irreversible commitment.

Ask before paid services, destructive operations, public deployment or major changes to the agreed technology stack.

## 41. Token-efficiency rules

Apply permanently:

- Load only relevant documentation and implementation files.
- Keep startup context compact.
- Avoid repeated repository-wide audits.
- Avoid unnecessary subagents.
- Avoid speculative refactoring.
- Reuse existing calculations and components.
- Do not repeatedly run unchanged successful tests.
- Do not generate before-and-after screenshots.
- Do not create comparison pages.
- Do not produce extensive implementation reports.
- Avoid duplicated documentation.
- Preserve implementation progress across context compaction.
- Do not rebuild working functionality.

For frontend changes, reuse the existing development server and open the latest working preview in my external default browser.

Do not launch unnecessary browser instances.

Do not hardcode a preview port without checking the active server.

## 42. Mandatory reporting format

At the end of each interaction, provide only:

**Implemented:** Brief summary of completed functionality.

**Validation:** Relevant tests, actual results and real-data validation status.

**Progress:** Complete, partial, missing, unverified and blocked requirements, with overall completion percentage.

**Next:** Next implementation group.

**Blockers:** Only issues requiring my intervention.

Keep reports below 100 words.

Store detailed implementation context in project files rather than repeatedly reporting it.

## 43. Initial execution

Start now.

Inspect the current directory and installed environment.

Preserve existing files.

Perform the concise technical assessment, establish the architecture, create the documentation and roadmap, install compatible dependencies and implement the first functional data-ingestion and analysis pipeline.

Do not stop after creating the project skeleton.

The initial working milestone must support:

- Importing a supported workout dataset.
- Normalizing and persisting its records.
- Selecting an exercise.
- Calculating historical progression.
- Displaying the supporting evidence.
- Generating at least one valid, explainable insight.

Clearly distinguish synthetic and real datasets.

Do not deploy, initialize Git or create a remote repository.

Continue implementation through subsequent "Proceed" interactions until the technically achievable roadmap is complete.