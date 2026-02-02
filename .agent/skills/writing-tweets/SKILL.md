---
name: writing-tweets
description: Writes high-engagement tweets for X.com by performing deep research, ensuring conciseness, and adding strong CTAs. Use when the user mentions "tweet", "Twitter", "X.com", or "social media post".
---

# Writing Tweets for X.com

## When to use this skill
- User asks to write a tweet or X post.
- User wants social media copy for Twitter/X.
- User needs a "clickbaity" or high-conversion update.

## Workflow
- [ ] **Topic Acquisition**: Ask the user for the specific topic or focus of the tweet if not provided.
- [ ] **Deep Research**: Use `search_web` to find the latest news, trending angles, and factual data points related to the topic.
- [ ] **Drafting**: Create 3 distinct variations of the tweet:
    1.  **The Hook**: Maximizes curiosity.
    2.  **The Value Drop**: Pure insight/stats.
    3.  **The Story**: A mini-narrative (if spacing allows).
- [ ] **Review**: Ensure all drafts are under 280 characters (unless a thread is requested), have a clear CTA, and punchy syntax.

## Instructions
### 1. Research Protocol
- Search for contrarian views or "unknown facts" about the topic.
- Look for recent news to piggyback on (newsjacking).
- Verify stats/numbers to build authority.

### 2. Drafting Rules ("The Antigravity Style")
- **No Fluff**: Remove words like "that", "very", "really", "basically".
- **Structure**:
    - Line 1: Hook (Question, Bold Statement, or "How to...")
    - Line 2: Blank
    - Body: The Meat (Bullet points work well)
    - Line n: Blank
    - CTA: "Follow me for more" or "Read the full analysis:"
- **Clickbait Factor**: Use psychological triggers (FOMO, Greed, Curiosity).
- **CTA**: Must be imperative. E.g., "Retweet this.", "Reply with 'YES'."

### 3. Example Valid Output
> I just saved 10 hours of work with one script.
>
> Most devs overcomplicate automation.
> Here is the 5-line Python code that does it all:
>
> [Code Snippet]
>
> Want the source? Reply "SEND".

## Resources
- Use `search_web` for gathering content.
