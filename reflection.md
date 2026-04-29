# Reflection

### What Worked Well
The most effective technique implemented in this project was the inclusion of **Chain-of-Thought (CoT) prompting** paired with **Few-Shot Examples**. By instructing the LLM to output its internal rationale inside a `<thinking>` block before presenting the final answer, the actual visible output became noticeably more aligned with the persona.

For instance, explicitly telling the Abhimanyu persona to evaluate "Is this over-engineering?" inside the thinking block prevented the LLM from hallucinating wildly complex microservice recommendations for simple problems. Furthermore, filtering out the `<thinking>` block on the frontend (using string replacement) provided a seamless UI experience while benefiting from the superior reasoning capabilities.

### The GIGO Principle in Action
Garbage In, Garbage Out (GIGO) was heavily apparent during the development of these prompts. In early iterations, providing a generic system prompt like *"Act as Anshuman and be helpful, keep it short"* resulted in incredibly bland, standard LLM responses that felt nothing like Anshuman. The bot just acted like ChatGPT.

It was only when I injected **context-specific negative constraints** (e.g. "NEVER give direct code solutions right away") and **high-quality, domain-specific few-shot examples** (like explaining how to reverse a linked list using pointers without writing code) that the LLM's output legitimately transformed. The LLM required high-quality, strict, structural inputs (Good In) to produce a specialized, persona-driven character (Good Out).

### Areas for Improvement
If iterating on this project further, I would implement:
1. **Dynamic Few-Shot injection based on Retrieval-Augmented Generation (RAG)**: Right now, the few-shot examples are hard-coded into the prompt. To make the personas even more realistic, we could search a vector database containing transcripts of their actual lectures/LinkedIn posts, and inject topically relevant examples at runtime.
2. **Context Window Management**: Currently, the entire conversation history is passed in. For very long conversations, this context should be summarized or truncated over time to save on token costs and prevent context degradation.
3. **Markdown Streaming**: The UI waits for the entire response to complete. Adding HTTP streaming would vastly improve the UX, making the bot feel more conversational.