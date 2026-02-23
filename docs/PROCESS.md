
    What did you build? Describe the feature in plain language.

I Built a Search and filter feature for the menu section my Cafe webstite.

    How did micro-iteration feel? Was working in small steps natural or frustrating? Why?

 Working in small steps was kind of a mixed bag. On one hand it did feel natural and more importantly easier to work this way. it gave each step room to breathe and kept me from getting caught up in what i was building and potentially getting overwhelmed. This is close to how I usually work when breaking things down on my own. The omnly frustrating thing about the process is that it can feel a bit cumbersome. Bouncing between the Web-based AI and Vs code especially in this instant where I needed to grab screenshots of everything on top of having to have the AI review itself and watch for those changes very much felt like each step like it took a while. I do understand however that this is how it should be since good products and work takes time. 

    What did self-review catch? When you asked the AI to review its own code, what issues did it find? Give at least one specific example.

The Self Review mostly caught small errors that might cause an issue in other steps down the line as our worked continued. For exampel when I asked it to review step 1 it noted that position: "relative" missing from imagePlaceholder which would've interfered with the process later in step 3. This was the most common thing caught by self-review but it was never anything major


    Tool impressions. What did you like or dislike about [Copilot Agent / Claude Web]?

 What I liked about Claude Web was how conversational the experience felt. It was easy to explain what I wanted in plain language and then refine it step by step. Since this assignment focused on micro-iteration, the browser format actually helped me slow down and stay intentional instead of rushing through changes. It felt more structured compared to just prompting everything at once. I also liked that when I asked it to review its own code, it genuinely pointed out small issues instead of just defending what it wrote.



    Self-review patterns. Did the AI consistently catch certain types of issues during self-review (e.g., edge cases, missing error handling)? Did it ever miss something you caught yourself?

During self-review, the AI consistently caught smaller structural issues rather than major logic problems. Most of what it flagged were things like missing CSS properties, potential positioning conflicts, or small implementation details that could cause issues later when building on top of that step. For example, it caught that position: relative; was missing from the image placeholder, which would have affected later overlay positioning. It seemed especially good at noticing incomplete setup work that might break future steps. There wasn't really anything I caught that it didn't although i'm sure that would change if I was working on bigger features 

    Browser tool vs. CLI comparison. If you’ve used Claude Code CLI or another terminal tool, how did the browser-based experience compare? What’s better/worse about each?

Compared to using a CLI tool, the browser-based experience felt more guided and conversational. In the browser, it was easier to slow down and focus on one step at a time because the interface naturally supports back-and-forth discussion. It felt more structured for planning and reflection, which worked well for the micro-iteration workflow in this assignment. I also liked being able to clearly see the conversation history while building each step.

With a CLI tool, the process feels faster and more direct, especially when making quick changes or working across multiple files. It feels closer to real development since everything is happening inside the project environment. However, it can also make it easier to rush through larger prompts without stopping to review carefully. It was also just harder to read and parse things out but thats partly because I use claude directly through my terminal which isn't as easy to read as the Web or VS codei integrations.

TLDR: the browser tool felt better for learning and structured iteration, while the CLI feels better for speed and integrating directly into a development workflow.

    When would you use micro-iteration + self-review? For what kinds of tasks does this workflow make sense? When would you skip it?

I think it makes the most sense for medium-sized features where structure matters, but the scope is still manageable. It probably wouldn’t be necessary for very small changes like adjusting text or changing a single style rule. On the other hand, for something very large and complex, micro-iteration would still help, but it would require more planning upfront. Overall, it feels most useful when learning, building incrementally, or working on features where hidden errors could compound over time.




