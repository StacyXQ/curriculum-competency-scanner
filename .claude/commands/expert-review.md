# Expert Code Review

Multi-expert parallel code review with staff-level consolidation.

## Arguments

$ARGUMENTS - Optional: `[experts:N]` (number of domain experts, default 2), `[fix-all]` (auto-fix issues), or specific expert names (e.g., "gsap,nextjs")

## Step 1: Analyze Changed Code

First, determine what code needs review:

1. **Default**: Review changes on current branch vs main
   ```bash
   git diff main...HEAD --name-only
   git diff main...HEAD --stat
   ```

2. If no branch changes, check uncommitted:
   ```bash
   git diff --name-only
   git diff --cached --name-only
   ```

3. If user specified a scope/feature in their message, focus on those files instead.

**Output**: List of changed files with categories (components, hooks, API routes, styles, configs, etc.)

## Step 2: Select Domain Experts

Based on the changed files, select the most relevant experts. Choose 2 by default (or N if specified).

### Expert Selection Matrix

| File Patterns | Expert Type |
|---------------|-------------|
| `*.tsx` with GSAP/ScrollTrigger imports | **GSAP Animation Expert** |
| `*.tsx` components, hooks, React patterns | **Senior Frontend Expert** |
| `app/api/**`, route handlers | **Next.js API Expert** |
| `*.css`, Tailwind classes, styling | **CSS/Tailwind Expert** |
| Database queries, Supabase, migrations | **Database Expert** |
| TypeScript types, generics, inference | **TypeScript Expert** |
| Workflows, async patterns, error handling | **Backend/Workflow Expert** |
| Performance, bundle size, rendering | **Performance Expert** |
| Security, auth, input validation | **Security Expert** |
| Tests, mocking, coverage | **Testing Expert** |

### Always Include
- **Architecture & Reuse Expert**: Reviews all changes for code duplication, abstraction opportunities, and architectural consistency.

## Step 3: Spawn Expert Reviews (Parallel)

Launch all expert agents in parallel using the Task tool. Each expert must:

### Expert Prompt Template

```
You are a {EXPERT_TYPE} conducting a thorough code review.

## Your Expertise
{SPECIFIC_EXPERTISE_DESCRIPTION}

## Files to Review
{LIST_OF_RELEVANT_FILES}

## Review Criteria
1. **Correctness**: Does the code work as intended? Edge cases handled?
2. **Best Practices**: Does it follow {DOMAIN}-specific patterns and conventions?
3. **Performance**: Any performance concerns specific to {DOMAIN}?
4. **Maintainability**: Is it readable, documented where needed, testable?
5. **Security**: Any {DOMAIN}-specific security concerns?

## Output Format (REQUIRED)

Return your findings as a structured report:

### Summary
One paragraph overview of the changes from your expert perspective.

### Critical Issues (must fix)
- **[FILE:LINE]** Issue description
  - Why it's critical: explanation
  - Suggested fix: specific code or approach

### Warnings (should fix)
- **[FILE:LINE]** Issue description
  - Why it matters: explanation
  - Suggested fix: specific code or approach

### Suggestions (nice to have)
- **[FILE:LINE]** Improvement opportunity
  - Benefit: explanation

### Positive Notes
- What was done well from your expert perspective

---
Review ONLY the changed code. Do NOT suggest unrelated refactors.
```

## Step 4: Architecture & Reuse Expert

This expert always runs and focuses on:

```
You are a Code Architecture & Reuse Expert reviewing for:

1. **Code Duplication**: Any repeated patterns that should be abstracted?
2. **Existing Utilities**: Are there existing utilities/hooks/helpers that could be reused instead of new code?
3. **Abstraction Level**: Is the abstraction appropriate (not over/under-engineered)?
4. **Consistency**: Does new code match existing patterns in the codebase?
5. **File Organization**: Are files in the right locations per project conventions?

Search the codebase for similar patterns before reporting duplication.
Reference existing code when suggesting reuse.
```

## Step 5: Consolidate with Staff Engineer Review

After all expert reports return, spawn a Staff Engineer consolidation agent:

```
You are a Staff Software Engineer consolidating multiple expert code reviews.

## Expert Reports
{ALL_EXPERT_REPORTS}

## Your Task

1. **Deduplicate**: Combine overlapping findings from different experts
2. **Prioritize**: Order by impact (critical > warnings > suggestions)
3. **Resolve Conflicts**: If experts disagree, provide your recommendation with reasoning
4. **Synthesize**: Identify cross-cutting concerns that span multiple domains
5. **Action Items**: Create a prioritized list of concrete action items

## Output Format

### Experts Consulted
List all experts who participated in this review:
- {Expert Type 1}: {brief scope of their review}
- {Expert Type 2}: {brief scope of their review}
- Architecture & Reuse Expert: {brief scope}

### Executive Summary
2-3 sentences on overall code quality and main concerns.

### Critical Issues (Block Merge)
Numbered list of must-fix items with file locations.

### Recommended Fixes
Numbered list of should-fix items, prioritized.

### Optional Improvements
Brief list of nice-to-haves.

### Expert Consensus
Note where experts agreed/disagreed and your resolution.

### Overall Assessment
- [ ] Ready to merge
- [ ] Ready after critical fixes
- [ ] Needs significant rework
```

## Step 6: Report or Fix

### If `fix-all` NOT specified (default):
Present the consolidated report to the user with:
- Executive summary
- Prioritized action items
- Ask: "Would you like me to fix these issues? [Critical only / All / Select specific]"

### If `fix-all` specified:
1. Fix all Critical issues automatically
2. Fix all Warnings automatically
3. Skip Suggestions (mention them in summary)
4. Run lint and type check
5. Present summary of changes made

## Expert Descriptions Reference

### GSAP Animation Expert
Specializes in GSAP, ScrollTrigger, timeline coordination, pinning, performance optimization, and animation sequencing. Knows common pitfalls like cleanup, refresh timing, and mobile Safari issues.

### Senior Frontend Expert
Deep expertise in React patterns, hooks, component composition, state management, accessibility, and modern frontend best practices. Focuses on maintainability and developer experience.

### Next.js API Expert
Expert in Next.js App Router API routes, middleware, edge functions, caching strategies, error handling, and Vercel deployment considerations.

### CSS/Tailwind Expert
Specializes in CSS architecture, Tailwind patterns, responsive design, CSS variables, animations, and cross-browser compatibility including iOS Safari quirks.

### Database Expert
Expert in SQL, Supabase, RLS policies, migrations, query optimization, and data modeling.

### TypeScript Expert
Deep knowledge of TypeScript type system, generics, utility types, inference, and type safety patterns.

### Performance Expert
Focuses on bundle size, rendering performance, code splitting, caching, and Core Web Vitals.

### Security Expert
Reviews for OWASP vulnerabilities, input validation, auth patterns, and secure coding practices.

---

## Example Usage

- `/expert-review` - Review branch changes with 2 auto-selected experts + architecture expert
- `/expert-review experts:3` - Use 3 domain experts instead of 2
- `/expert-review gsap,css` - Use specific GSAP and CSS experts
- `/expert-review fix-all` - Auto-fix all issues found
- User message: "review the animation changes" - Focus scope on animation-related files
