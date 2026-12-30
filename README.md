<picture><source media="(prefers-color-scheme: light)" srcset="assets/hero-light.webp"><img src="assets/hero-dark.webp" width="100%" alt="Jônatas Pimenta, São Paulo, Brazil. From the first question to the last pixel. An axolotl with headphones and glasses programs at a computer."></picture>

I'm Jônatas, a product engineer and AI architect. I talk to the people who use a product, work out what is worth building, and then build it. I started at 12 with RPG Maker, and I still like to know what happens under the hood. I work at [Resilion](https://resilionenergia.com.br/), on a risk management platform for power transmission lines. On my own time I build and ship products, and the occasional game for a console from 2014.

<a href="https://pimentadev.com/en"><picture><source media="(prefers-color-scheme: light)" srcset="assets/btn-site-light.png"><img src="assets/btn-site-dark.png" width="185" alt="pimentadev.com"></picture></a> <a href="https://www.linkedin.com/in/j%C3%B4natas-fernandes-pimenta-67069b199/"><picture><source media="(prefers-color-scheme: light)" srcset="assets/btn-linkedin-light.png"><img src="assets/btn-linkedin-dark.png" width="121" alt="LinkedIn"></picture></a> <a href="https://medium.com/@jonatasfernandespimenta"><picture><source media="(prefers-color-scheme: light)" srcset="assets/btn-medium-light.png"><img src="assets/btn-medium-dark.png" width="116" alt="Medium"></picture></a> <a href="mailto:jonatasfernandespimenta@gmail.com"><picture><source media="(prefers-color-scheme: light)" srcset="assets/btn-email-light.png"><img src="assets/btn-email-dark.png" width="97" alt="Email"></picture></a>

## Products

<table><tr>
<td width="50%" valign="top">

<a href="https://gamelings.app/"><picture><source media="(prefers-color-scheme: light)" srcset="assets/gamelings-light.webp"><img src="assets/gamelings-dark.webp" width="100%" alt="Three Gamelings exercises: a point-and-click scene, a 3D world with an axolotl, and isometric blocks sorted by depth"></picture></a>

**[Gamelings](https://gamelings.app/)**<br>
Learn how game engines work by writing one, in 321 short C++ exercises. Nothing to install, and the axolotl up there is the mascot.<br><br>Clang itself runs in your browser, compiled to WebAssembly. The exercise tests are tested too, against solutions with bugs planted on purpose.<br><br><sub>C++ · WebAssembly · JavaScript · Hono · Cloudflare Workers</sub>

</td>
<td width="50%" valign="top">

<a href="https://www.jorge.rocks/"><picture><source media="(prefers-color-scheme: light)" srcset="assets/jorge-light.png"><img src="assets/jorge-dark.png" width="100%" alt="Jorge website: one context for the whole company"></picture></a>

**[Jorge](https://www.jorge.rocks/)**<br>
The knowledge base your team and its AI tools read and write. Claude, ChatGPT, Codex and Cursor all answer from the same documents.<br><br>Agents make one call and get the right sections, within a token budget. A page that breaks its template is not saved: the agent is told what to fix.<br><br><sub>MCP · Knowledge graph · Context engineering</sub>

</td>
</tr></table>

<table><tr>
<td width="50%" valign="top">

<a href="https://pocketbooks.io/"><picture><source media="(prefers-color-scheme: light)" srcset="assets/pocketbooks-light.png"><img src="assets/pocketbooks-dark.png" width="100%" alt="PocketBooks website, with the reading app on a phone"></picture></a>

**[PocketBooks](https://pocketbooks.io/)**<br>
A reading app for iOS and Android that helps people build the habit. I talked to readers who gave up, then rebuilt the first days around one small reading.<br><br>From late September to late December 2026, people reading 3+ days a week grew **2.5x**, and first-day reading went from **18% to 30%**.<br><br><sub>NestJS · LangGraph · OpenAI · SQS · Stripe</sub>

</td>
<td width="50%" valign="top">

<a href="https://cronock.com/"><picture><source media="(prefers-color-scheme: light)" srcset="assets/cronock-light.png"><img src="assets/cronock-dark.png" width="100%" alt="Cronock website, with a clinic schedule"></picture></a>

**[Cronock](https://cronock.com/)**<br>
Scheduling, online booking, payments and patient records for clinics in Brazil, made to fit in the team's pocket.<br><br>The domain comes first: DDD and Clean Architecture on the backend, one mobile codebase on the front.<br><br><sub>NestJS · PostgreSQL · React Native · Expo · Mercado Pago</sub>

</td>
</tr></table>

## Open source

<table><tr>
<td width="50%" valign="top">

<a href="https://github.com/jonatasfernandespimenta/PocketFarm3DS"><picture><source media="(prefers-color-scheme: light)" srcset="assets/pocketfarm-light.webp"><img src="assets/pocketfarm-dark.webp" width="100%" alt="PocketFarm 3DS: title screen, farm, factory and capsule machine"></picture></a>

**[PocketFarm 3DS](https://github.com/jonatasfernandespimenta/PocketFarm3DS)**<br>
A cozy farm that slowly becomes a factory, running natively on the Nintendo 3DS.<br><br>A C99 port of my own web game. The factory simulation is diffed against the web build, and saves move between the two.<br><br><sub>C · citro2d · devkitARM</sub>

</td>
<td width="50%" valign="top">

<a href="https://github.com/jonatasfernandespimenta/CmdMMO"><picture><source media="(prefers-color-scheme: light)" srcset="assets/cmdmmo-light.webp"><img src="assets/cmdmmo-dark.webp" width="100%" alt="CmdMMO in the terminal: house editor, city and dungeon"></picture></a>

**[CmdMMO](https://github.com/jonatasfernandespimenta/CmdMMO)**<br>
A multiplayer roguelike that lives in your terminal: classes, procedural dungeons, crafting, parties and a house editor.<br><br>Its engine became a project of its own, [GlyphEngine](https://github.com/jonatasfernandespimenta/GlyphEngine).<br><br><sub>Python · Socket.IO · blessed</sub>

</td>
</tr></table>

<table><tr>
<td width="50%" valign="top">

<a href="https://github.com/jonatasfernandespimenta/arch-fitness-review"><picture><source media="(prefers-color-scheme: light)" srcset="assets/archfitness-light.png"><img src="assets/archfitness-dark.png" width="100%" alt="Sample architecture report: complexity from 7 to 16, instability from 0.31 to 0.68, and a new dependency cycle"></picture></a>

**[Architecture Fitness Review](https://github.com/jonatasfernandespimenta/arch-fitness-review)**<br>
AI writes code faster than anyone can review it. This agent skill asks a different question: did the PR make the structure worse?<br><br>Metrics are deterministic, measured before and after. The LLM only interprets them, and a human decides.<br><br><sub>Node.js · Claude Code skill · Mermaid</sub>

</td>
<td width="50%" valign="top">

<a href="https://github.com/jonatasfernandespimenta/ClaudIA"><picture><source media="(prefers-color-scheme: light)" srcset="assets/claudia-light.png"><img src="assets/claudia-dark.png" width="100%" alt="ClaudIA, a chat assistant in the terminal"></picture></a>

**[ClaudIA](https://github.com/jonatasfernandespimenta/ClaudIA)**<br>
A productivity assistant for the terminal, with reminders, project checkpoints and calendars.<br><br>Several agents share the work, and a vector knowledge base remembers what you teach it.<br><br><sub>TypeScript · LangGraph · Qdrant · Prisma</sub>

</td>
</tr></table>

Also on the bench: [Majora's Mask on the New 3DS](https://github.com/jonatasfernandespimenta/mm-3ds), an experimental port, and [a 3D renderer from scratch](https://github.com/jonatasfernandespimenta/3d-from-scratch) in C, with no GPU.

## At work

| | |
|---|---|
| **Resilion**, now | The platform tells operators which transmission tower needs attention first, from weather, sensors, satellite data and maintenance history. I work across it: backend, dashboard, AI copilot and IoT gateway. I also set up its product analytics and help run customer discovery, with conversations instead of forms. It was incubated at Koru, in Canada, and in 2026 an all-Brazilian team took over. |
| **Messaging for insurers** | A visual workflow builder with branches, pull requests and approvals, like Git. We brought 20+ microservices together into one NestJS monolith. It handles **40M+ messages a month**. |
| **Document processing** | At Zurich Santander, parallel pipelines took a projected 12-month job down to **2 months**. |
| **Solar energy** | An integration hub between sales and SAP at SOL Copérnico: **60% less manual work** in the first phase, and a 20% smaller AWS bill. |

## How I decide what to build

- **I talk to the people who stopped.** Someone who gave up can teach me more than someone who stayed. I stay close to their own words, because one word can change the question.
- **I measure behavior.** In PocketBooks, the number that matters is how many people read on 3 or more days a week. Installs only tell me an ad worked.
- **I size each bet by its evidence.** Enough proof for the next step is still far from a validated business.
- **I change my mind.** A new default plan brought more monthly trials and fewer annual ones, with about the same total. I put the old one back.

## How I build it

- **Boring beats clever.** A well-structured monolith beats a badly designed set of microservices.
- **Not everything needs an LLM.** I wrote [a guide on when not to use one](https://medium.com/@jonatasfernandespimenta/pare-de-colocar-llm-em-tudo-fde225a6b0b2) (in Portuguese).
- **With agents, I write less code and read more plans.** [My workflow with Claude Code](https://medium.com/@jonatasfernandespimenta/meu-workflow-com-claude-code-engenharia-de-software-com-agentes-de-ia-190485e00378), from messy draft to merge (in Portuguese).
- **Product and architecture are one conversation.** The best design depends on who uses it and what it costs to change.

**Most days:** TypeScript, NestJS, Next.js, React Native, PostgreSQL, AWS, Python, LangGraph. **For fun:** C and C++.
