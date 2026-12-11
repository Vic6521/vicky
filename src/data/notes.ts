/* 从私人笔记本誊过来的随笔。原文里的网址没有带过来。 */
export type NotePiece =
  | { kind: 'h'; text: string }
  | { kind: 'p'; text: string }
  | { kind: 'li'; text: string }
  | { kind: 'img'; src: string; alt: string }

export type JournalNote = {
  id: string
  date: string
  title: string
  kicker: string
  emoji: string
  wash: string
  /** 左侧封面。正文里的图仍走 pieces 里的 img，文件放在 public/mine/notes。 */
  cover?: string
  pieces: NotePiece[]
}

/** 产品灵感那张表的左侧封面。 */
export const PRODUCT_COVER = '/mine/notes/covers/product-hunt.jpg'

export type ProductNote = {
  id: string
  name: string
  domain: string[]
  audience: string[]
  summary: string
  feature: string
  pain: string
  wash: string
}

export const NOTES: JournalNote[] = [
  {
    "id": "agent",
    "date": "",
    "title": "搭建 personal agent",
    "kicker": "AGENT",
    "emoji": "🌮",
    "wash": "#E0F0FF",
    "cover": "/mine/notes/covers/personal-agent.webp",
    "pieces": [
      {
        "kind": "h",
        "text": "目前主流的Personal Agent 共性："
      },
      {
        "kind": "p",
        "text": "Agent**有地方干活、有手去干、记得住你、闲不下来，还不乱来**"
      },
      {
        "kind": "p",
        "text": "「完整的Agent**云端环境」**、「持续记住你的喜好」、「主动解决问题」、「全面的接口生态」、「可控的安全边界」。但是来到开发层面实际上只有「云端环境」和「工具&接口"
      },
      {
        "kind": "h",
        "text": "模型："
      },
      {
        "kind": "p",
        "text": "一个强模型带一两个小模型"
      },
      {
        "kind": "p",
        "text": "**Model routing**：按任务难度或类型，把请求分给不同的模型，Poke目前在使用。"
      },
      {
        "kind": "p",
        "text": "**Orchestrator-worker**：强模型当主管，负责拆任务和拿主意，再派给便宜的小模型去干。Anthropic 的多 Agent 架构时用的这一套。"
      },
      {
        "kind": "p",
        "text": "Hermes 内置了「记忆功能」、「跨会话检索」、「技能沉淀」、「任务调度」、「多渠道交互」这让他天生就支持了个性化记忆，任务自动化和主动通知用户"
      },
      {
        "kind": "h",
        "text": "「用户记忆」和「主动执行」是Personal Agent 最核心的功能"
      },
      {
        "kind": "p",
        "text": "Personal Agent则强调“**长期为私人用户办事**"
      },
      {
        "kind": "p",
        "text": "**围绕任务 - 理解用户：**传统Agent主要保存当前任务的要求、资料和进度；现在还要把用户的背景、偏好和长期目标单独保存，在后续不同任务中持续复用。"
      },
      {
        "kind": "p",
        "text": "**理解信息 - 判断信息：** 传统Agent只需要在当前任务中生效；现在还要区分临时要求、特定场景的习惯和长期偏好，避免把用户的一次选择变成永久设定。"
      },
      {
        "kind": "p",
        "text": "**参考任务历史 - 参考用户习惯：** 传统Agent读取记忆，主要是为了知道任务做到哪一步、过去怎么处理；而Personal Agent执行时还需要结合用户的作息、偏好和优先级。"
      },
      {
        "kind": "p",
        "text": "主动执行："
      },
      {
        "kind": "p",
        "text": "**什么时候开始做：** 通过定时调度、事件触发或周期检查唤醒 Agent。用户只需要说清楚自己的需求，系统负责保存安排、按条件启动，仅靠一句“记得每天执行”还不够。\n**交代的事情怎么跟到底：** 保存目标、进度和下一步，等待条件满足后继续，失败时有限重试，避免重复操作。哪些能自己处理、哪些需要确认，要提前约定；用户改变主意，也能随时暂停或取消。\n**什么时候来找你：** 有重要进展、遇到无法解决的问题，或需要你拿主意时再提醒。一般信息可以汇总，没有变化就保持安静，并尊重你的作息和通知偏好。"
      },
      {
        "kind": "h",
        "text": "**连接器是拉开Personal Agent生态的分水岭**"
      },
      {
        "kind": "p",
        "text": "只要能让Agent操作外部应用的都叫连接器。"
      },
      {
        "kind": "img",
        "src": "/mine/notes/agent-robot.jpg",
        "alt": "AI 与连接线"
      },
      {
        "kind": "p",
        "text": "常见有五种接入方案：\n• **MCP - 接一个标准接口：** 应用把功能封装成 Agent 能调用的工具，配置后即可使用，例如读取 Notion、管理 GitHub。\n• **API／SDK- 直接对接应用：** 通过应用开放的接口开发功能，自由度高，\n• **CLI-通过命令行办事：** Agent 通过终端执行现成命令，完成邮件查询、文档操作等任务。\n• **集成平台-找一个中间服务代接：** 例如 Composio、n8n 已经连接了多个应用，我们直接调用他们的接口减少逐个开发的工作。"
      },
      {
        "kind": "p",
        "text": "对 Personal Agent 来说，接入哪些应用直接影响它能不能真正丝滑融入用户的生活和工作。"
      }
    ]
  },
  {
    "id": "keynote",
    "date": "",
    "title": "Opening Keynote",
    "kicker": "CURSOR",
    "emoji": "",
    "wash": "#F5D7B0",
    "cover": "/mine/notes/covers/cursor.jpg",
    "pieces": [
      {
        "kind": "h",
        "text": "mind map"
      },
      {
        "kind": "img",
        "src": "/mine/notes/keynote-code.jpg",
        "alt": "代码编辑器"
      },
      {
        "kind": "h",
        "text": "words explain："
      },
      {
        "kind": "p",
        "text": "**\"RL\"**"
      },
      {
        "kind": "p",
        "text": "RL = **Reinforcement Learning **— training the model by rewarding it for good actions, not just showing it examples. Here, it means they scaled RL to make the AI better at real coding tasks."
      },
      {
        "kind": "p",
        "text": "**\"SDK\"**"
      },
      {
        "kind": "p",
        "text": "SDK = **Software Development Kit. **Here, it means Cursor is offering tools (like APIs and code) so developers can build custom integrations, modify the editor, and automate workflows—not just use it as a standalone app."
      },
      {
        "kind": "p",
        "text": "**\"Tailwind\"**"
      },
      {
        "kind": "p",
        "text": "**An open-source CSS framework **that provides pre-built utility classes for styling websites, so developers can quickly design interfaces without writing custom CSS."
      },
      {
        "kind": "h",
        "text": "key quotes"
      },
      {
        "kind": "p",
        "text": "**Saved Notes**"
      },
      {
        "kind": "h",
        "text": "双语对照翻译"
      },
      {
        "kind": "h",
        "text": "0:00"
      },
      {
        "kind": "li",
        "text": "**EN:** \"Looking at the group of people that are assembled here today and the community we have in front of us, it makes me think back to when we were just getting started as a company. And so I don't know how many of you know how Cursor got started and what the first version of Cursor looked like.\""
      },
      {
        "kind": "li",
        "text": "**中:** “看着今天聚在这里的大家以及我们面前的社区，让我想起了我们刚作为一家公司起步的时候。所以我不知道大家有多少人了解 Cursor 是怎么开始的，以及 Cursor 的第一个版本是什么样子的。”"
      },
      {
        "kind": "h",
        "text": "1:45"
      },
      {
        "kind": "li",
        "text": "**EN:** \"But we kind of caught the bug. We couldn't stay away from it, couldn't help ourselves, and we started working on Cursor at the end of the year, fundamentally because we wanted to build a tool that we really liked and a tool that we would want to use, and nothing out in the market really checked that box for us.\""
      },
      {
        "kind": "li",
        "text": "**中:** “但我们有点‘中毒’了。我们对它欲罢不能、情不自禁，在年底时开始着手开发 Cursor，根本原因在于我们想打造一款自己真正喜欢、并且自己也想使用的工具，而当时市场上没有任何东西能真正满足这个条件。”"
      },
      {
        "kind": "h",
        "text": "2:02"
      },
      {
        "kind": "li",
        "text": "**EN:** \"And so we did what any group of introverted, not particularly adept at company-building, enterprising developers would do, and we kind of went in a cave, and we coded in our underwear for two weeks. And we built a prototype.\""
      },
      {
        "kind": "li",
        "text": "**中:** “于是，我们做了任何一组内向、不太擅长开公司、但很有进取心的开发者会做的事——我们闭关两周，穿着内裤疯狂敲代码，然后造出了一个原型。”"
      },
      {
        "kind": "h",
        "text": "2:39"
      },
      {
        "kind": "li",
        "text": "**EN:** \"We built language server integrations, remote SSH, and at the time, a copilot integration too because there wasn't even auto-complete within the product.\""
      },
      {
        "kind": "li",
        "text": "**中:** “我们构建了语言服务器集成、远程 SSH，当时还集成了一个 copilot，因为产品里面当时甚至还没有自动补全功能。”"
      },
      {
        "kind": "h",
        "text": "3:24 / 3:28"
      },
      {
        "kind": "li",
        "text": "**EN:** \"That started the fundamental loop that, through all this craziness, we followed over the past few years, where every single day we just think about, 'How can we make the product better for us, and how can we make it better for the community that we're building with?' And that initial set of 20 beta testers still emails with them back and forth.\""
      },
      {
        "kind": "li",
        "text": "**中:** “这开启了我们在过去几年经历各种疯狂时一直遵循的基本循环：每天我们都在思考，‘我们如何让产品对自己更好，如何让我们与社区一起把它变得更好？’而那最初的 20 位内测用户，现在依然跟我们有邮件往来。”"
      },
      {
        "kind": "h",
        "text": "5:10"
      },
      {
        "kind": "li",
        "text": "**EN:** \"At this point, over 95% of users of Cursor use us primarily as an agent, and the vast majority of our business is being a coding agent.\""
      },
      {
        "kind": "li",
        "text": "**中:** “目前，Cursor 95% 以上的用户主要把我们当作智能体（Agent）在使用，我们业务的绝大部分都是作为一个编码智能体存在。”"
      },
      {
        "kind": "h",
        "text": "5:24"
      },
      {
        "kind": "li",
        "text": "**EN:** \"At this point, even on a request basis, agents are used about five times more than any assistive features, like Tab.\""
      },
      {
        "kind": "li",
        "text": "**中:** “此时此刻，哪怕按请求频次来算，智能体的使用量也比 Tab 这样的任何辅助功能高出大约 5 倍。”"
      },
      {
        "kind": "h",
        "text": "7:20"
      },
      {
        "kind": "li",
        "text": "**EN:** \"Most people, whether it's in our product or in competitive tools, are working with agents and handing them bits of work—30 minutes worth, an hour worth—and they're running three to five locally on their computer and having to make local tool calls.\""
      },
      {
        "kind": "li",
        "text": "**中:** “大多数人，无论是用我们的产品还是竞争对手的工具，都在与智能体合作，把零碎的工作（30分钟或1小时的量）交给它们，然后在本地电脑上同时跑 3 到 5 个，还得进行本地工具调用。”"
      },
      {
        "kind": "h",
        "text": "7:30 / 7:45"
      },
      {
        "kind": "li",
        "text": "**EN:** \"You're not going to have coding ASI and just be running all these agents locally on your computer and having them bottleneck by falling over each other on the same code base. We need to get to a world where working with agents is really like working with a colleague, and you can treat it just like you have your own team of engineers, and you need to be able to hand off whole projects and have the agent go work on them for days, and then come back to you with the thing just done, completed and tested.\""
      },
      {
        "kind": "li",
        "text": "**中:** “你不可能拥有编码级超级人工智能（ASI），却还把所有这些智能体全在本地电脑上运行，结果让它们在同一个代码库上互相冲突、成为瓶颈。我们需要走向这样一个世界：与智能体合作真正就像跟同事共事一样，你可以把它当成拥有自己的工程师团队，能够把整个项目交出去，让智能体去干上几天，然后带着已经完工、完成测试的项目回来找你。”"
      },
      {
        "kind": "h",
        "text": "7:58"
      },
      {
        "kind": "li",
        "text": "**EN:** \"And so **cloud**has gotten a big upgrade and a bunch of performance improvements, and is a big part of Cursor 3 as well.\""
      },
      {
        "kind": "li",
        "text": "**中:** “因此，云端迎来了重大升级和一整套性能提升，这也是 Cursor 3 的重要组成部分。”"
      },
      {
        "kind": "h",
        "text": "8:34"
      },
      {
        "kind": "li",
        "text": "**EN:** \"Coding agents are fundamental infrastructure for teams. They're fundamental infrastructure for businesses. They're also how everyone is coding today. And with a tool that's so central to your work and so central to a team's work, you need to be able to change the tool and edit it and control all the aspects of it that you would like.\""
      },
      {
        "kind": "li",
        "text": "**中:** “编码智能体是团队的基础设施，也是企业的基础设施。它们也是今天每个人写代码的方式。面对一个对你和团队的工作如此核心的工具，你需要能够对其进行更改、编辑并控制你想要的方方面面。”"
      },
      {
        "kind": "h",
        "text": "8:47 / 8:54 / 8:55 / 9:00 / 9:07"
      },
      {
        "kind": "li",
        "text": "**EN:** \"We think it's really important that Cursor is not just something that humans can use directly by interacting with the product, but something that's accessible with the best UX and formal programming languages, something that's accessible by other agents too. Hackability in building a platform doesn't just come from the SDK. It also comes from letting Cursor use all of the tools that you use. As we work towards having agents work like colleagues, they need to be able to use the same tools that an engineer uses.\""
      },
      {
        "kind": "li",
        "text": "**中:** “我们认为非常重要的一点是，Cursor 不仅应该是一个让人类通过与产品直接交互来使用的东西，还应该是一个能通过最佳用户体验（UX）和形式化编程语言访问、且能被其他智能体访问的东西。构建平台的‘可黑客性’（可定制/可扩展性）不仅来自于 SDK，还来自于让 Cursor 能够使用你所使用的所有工具。随着我们朝着让智能体像同事一样工作的目标努力，它们必须能够使用工程师所使用的同款工具。”"
      },
      {
        "kind": "h",
        "text": "9:15"
      },
      {
        "kind": "li",
        "text": "**EN:** \"To the growing and vast space of plugins that people have built for Cursor, both internally just ad hoc for their own tools, but also for very popular tools that are used across the user base.\""
      },
      {
        "kind": "li",
        "text": "**中:** “这就拓展到了人们为 Cursor 构建的日益庞大丰富的插件生态中，既有内部针对自身工具临时搭建的，也有整个用户群体都在广泛使用的热门工具。”"
      },
      {
        "kind": "h",
        "text": "12:14"
      },
      {
        "kind": "li",
        "text": "**EN:** \"It's been important to us to focus on speed and cost. We think it would be very sad if the models got very capable, if it was possible for anyone to build anything they'd like on computers with a giant asterisk on it, where those abilities were just gatekept to the largest companies that had lots of capital to spend on these models. We think that that would be a sad world.\""
      },
      {
        "kind": "li",
        "text": "**中:** “对我们来说，专注于速度和成本一直非常重要。我们觉得，如果模型变得极其强大，如果任何人都能在电脑上构建自己想做的事，但上面却带着一个巨大的星号（附加条件）——即这些能力仅仅被那些拥有大量资本花在模型上的大公司所把持，那将是一件非常悲哀的事情。我们认为那会是一个令人悲伤的世界。”"
      },
      {
        "kind": "h",
        "text": "13:23"
      },
      {
        "kind": "li",
        "text": "**EN:** \"Today, I want to share a little bit about how we're thinking about bringing coding beyond your laptop. As we've seen with Fable and a bunch of these early agent systems, agents will soon be able to run for not only just hours, but days and weeks at a time.\""
      },
      {
        "kind": "li",
        "text": "**中:** “今天，我想分享一下我们对于将编码带到笔记本电脑之外的思考。正如我们在 Fable 和一众早期智能体系统中所看到的，智能体很快将不仅能运行几小时，还能一次性运行数天甚至数周。”"
      },
      {
        "kind": "h",
        "text": "14:19 / 14:38"
      },
      {
        "kind": "li",
        "text": "**EN:** \"We've been working on cloud agents to deliver just that, and I want to talk about a few of the design principles that we think about as we've built out cloud agents. The first is that cloud agents need to be autonomous. To make agents autonomous, we gave them their own dev environments, so they can work just like you all do. They have their own computer and their own resources, so they can actually test the code that they're working on, they can deliver demos, and they can act just like you all do as you build software.\""
      },
      {
        "kind": "li",
        "text": "**中:** “我们一直在致力于打造云端智能体来实现这一点，我想谈谈我们在构建云端智能体时考虑的几个设计原则。首先，云端智能体必须是自主的。为了让智能体实现自主，我们赋予了它们自己的开发环境，让它们能像你们大家一样工作。它们拥有自己的电脑和资源，能够真正测试自己编写的代码、演示 Demo，并且在构建软件时表现得和你们所有人一模一样。”"
      },
      {
        "kind": "h",
        "text": "16:00 / 16:09"
      },
      {
        "kind": "li",
        "text": "**EN:** \"Instead of prompting an agent to do work, we're moving towards an era of loops and agent systems where agents are going to continue to be working on our behalf at all times. They'll be kicked off programmatically, and they may even prompt us more than we prompt them.\""
      },
      {
        "kind": "li",
        "text": "**中:** “我们正在从‘提示智能体去干活’的时代，迈向一个由循环和智能体系统主导的时代——在这个时代里，智能体将随时代表我们持续工作。它们将被程序化地唤醒，甚至可能比我们提示它们的次数还要多。”"
      },
      {
        "kind": "h",
        "text": "17:07"
      },
      {
        "kind": "li",
        "text": "**EN:** \"One of my favorite automations comes from a customer, Amplitude, who is currently in the process of migrating twenty thousand different instances of React components and swapping them out for their Tailwind equivalent.\""
      },
      {
        "kind": "li",
        "text": "**中:** “我最喜欢的自动化案例之一来自我们的客户 Amplitude，他们目前正在将 2,000 个不同实例的 React 组件进行迁移，将其替换为对应的 Tailwind 版本。”"
      },
      {
        "kind": "h",
        "text": "17:21"
      },
      {
        "kind": "li",
        "text": "**EN:** \"We've had over six million automation runs since releasing our automations product just a few months ago.\""
      },
      {
        "kind": "li",
        "text": "**中:** “自几个月前发布自动化产品以来，我们的自动化运行次数已经超过了 600 万次。”"
      },
      {
        "kind": "h",
        "text": "19:43 / 19:50"
      },
      {
        "kind": "li",
        "text": "**EN:** \"My name's Tomas. I'm one of the co-founders of Graphite, and I joined Cursor through our own acquisition this past January. For those of you who have built software on teams, you know that building software is about way more than just writing code. It's about testing, reviewing, merging, and deploying that code.\""
      },
      {
        "kind": "li",
        "text": "**中:** “我叫 Tomas，是 Graphite 的联合创始人之一。今年一月份通过两家公司的并购加入了 Cursor。对于在团队中构建过软件的人来说，你们都知道构建软件远不止编写代码那么简单。它还涉及测试、评审、合并以及部署代码。”"
      },
      {
        "kind": "h",
        "text": "21:26"
      },
      {
        "kind": "li",
        "text": "**EN:** \"the first word that came to mind was scale. As we've seen developers adopt this AI tooling, we've just seen so many more lines of code, commits, pull requests. And so we went back to basics and architected a novel Git architecture. We leveraged the primitives offered by the cloud providers to provide better scalability, reliability, and performance so that we can keep up with these changing demands. In early load tests, we simulated thousands of agents, and what we've seen is that we can push and pull at the same time to a single repo, enough to keep up\""
      },
      {
        "kind": "li",
        "text": "**中:** “涌入脑海的第一个词就是‘规模’。随着我们看到开发者采用这种 AI 工具，我们看到了前所未有的大量代码行、提交（commit）和拉取请求（PR）。因此，我们回归本质，架构了一种新颖的 Git 架构。我们利用云服务商提供的底层能力来提供更好的可扩展性、可靠性和性能，从而跟上这些不断变化的需求。在早期的负载测试中，我们模拟了数千个智能体，结果表明我们能够对单个代码仓库同时进行推送（push）和拉取（pull），完全能够支撑需求。”"
      },
      {
        "kind": "h",
        "text": "22:02"
      },
      {
        "kind": "li",
        "text": "**EN:** \"As we started to think around what it would mean to build an agent native Git platform, our first thought was that we had to make it so that you could build whatever you wanted on top of it.\""
      },
      {
        "kind": "li",
        "text": "**中:** “当我们开始思考构建一个‘智能体原生（Agent-native）’的 Git 平台意味着什么时，我们的第一个想法是：我们必须确保用户能够在它上面构建任何他们想要的东西。”"
      },
      {
        "kind": "h",
        "text": "25:39"
      },
      {
        "kind": "li",
        "text": "**EN:** \"This is both exciting for this particular project and the next series of model releases that we're looking forward to, but also hearkens back to what we were talking about at the start. There are so few players and institutions in AI that can really co-design both the product side of things and the model side of things.\""
      },
      {
        "kind": "li",
        "text": "**中:** “这不仅对这个特定的项目以及我们所期待的下一系列模型发布令人兴奋，同时也呼应了我们一开始谈论的话题：在 AI 领域，能够真正把‘产品端’和‘模型端’进行协同设计的玩家和机构实在是太少了。”"
      },
      {
        "kind": "h",
        "text": "产品方法论提炼与复用"
      },
      {
        "kind": "h",
        "text": "1. 从“辅助工具（Assistive）”向“自主智能体（Autonomous Agent）”的范式跃迁"
      },
      {
        "kind": "li",
        "text": "**核心方法：** 产品的重心不应只停留在单次交互的提效（如代码补全、局部问答），而要转向**“多日运行、独立环境、主动闭环”的宏观工作流**。通过赋予 AI 专属的开发环境、独立的计算机资源以及调用企业全套工具（如数据库、日志、设计软件）的能力，使其从“受指令驱动的工具”进化为“像人类同事一样能独立领命并交付复杂项目的团队成员”。"
      },
      {
        "kind": "li",
        "text": "**可复用场景：** 任何复杂生产力软件（设计、法务、数据分析等），当基础辅助功能成熟后，都应着手构建**异步、可编程、长周期运行的后台自动化循环系统**。"
      },
      {
        "kind": "h",
        "text": "2. “底层基建的重构”以适配“AI 规模化爆发（Scale-first Infrastructure）”"
      },
      {
        "kind": "li",
        "text": "**核心方法：** 当 AI 彻底改变了内容与代码的生产速度（产生海量的代码、Commit、PR 和高频并发），原有的传统系统架构（如传统的 Git 客户端和本地文件系统）会迅速成为瓶颈。产品必须“回归本质”，针对 AI 的使用行为（如成千上万个智能体同时对同一仓库进行推拉操作）重新进行底层云端架构和原生特性的设计，确保在吞吐量、扩展性和成本上不掉链子。"
      },
      {
        "kind": "li",
        "text": "**可复用场景：** 在 AI 时代规划产品扩容时，不能仅做上层调优，必须评估当 AI 成为高频、高并发的主要生产者/消费者时，底层核心管道（如存储、版本控制、分发流）是否需要进行颠覆性的“原生”重构。"
      }
    ]
  },
  {
    "id": "week1",
    "date": "",
    "title": "week1",
    "kicker": "WEEK",
    "emoji": "🗞️",
    "wash": "#FFFFFF",
    "cover": "/mine/notes/covers/week1.png",
    "pieces": [
      {
        "kind": "p",
        "text": "**Box CEO Aaron Levie**"
      },
      {
        "kind": "p",
        "text": "在 AI 扩散速度方面,他提出了一个精辟的分析框架:**AI 进步最终会被其与现实世界的交互所限速。**编程之所以被快速采纳,是因为一个人从一台电脑就能端到端完成所有事;但生命科学需要数年临床试验,销售需要来回谈判。\"AI 会给你一个真正聪明的涡轮叶片设计,但它仍然可能会失败,因为那是人类认知边界的基准率。想出点子从来不是难的部分,难的是现实世界多快给你答案。"
      },
      {
        "kind": "p",
        "text": "**Replit CEO Amjad Masad**"
      },
      {
        "kind": "p",
        "text": "分享了一个关于消费经济的洞察:消费者的钱主要花在食物、房租、娱乐和购物上,软件通常由公司买单。这就是为什么除了 Netflix、Spotify 这类产品之外,很难想到大型消费者订阅业务。这**个观点对 AI 产品的定价策略和 go-to-market 有重要启示。**"
      }
    ]
  },
  {
    "id": "d0718",
    "date": "2026.7.18",
    "title": "2026.7.18",
    "kicker": "MODELS",
    "emoji": "🥞",
    "wash": "#FFE0E6",
    "cover": "/mine/notes/covers/models.jpg",
    "pieces": [
      {
        "kind": "h",
        "text": "GPT-5.6 系列发布"
      },
      {
        "kind": "p",
        "text": "OpenAI 于 7 月 9 日发布 **GPT-5.6 系列**，包含旗舰版 **Sol**、平衡版 **Terra** 和成本最优版 **Luna** 三个变体。"
      },
      {
        "kind": "li",
        "text": "Sol 在 **Agents' Last Exam**基准上以6 分超越 **Claude Fable 5** 13.1 分，中等推理强度下成本仅为 **1/4**"
      },
      {
        "kind": "li",
        "text": "**TerminalBench 2.1**测试中 Sol 得分 **8%**，Sol Ultra 达 **91.9%**，高于 Claude Mythos 5 的 88%"
      },
      {
        "kind": "li",
        "text": "Luna 在医疗场景超越最高推理强度的 GPT-5.5，成本低 **25 倍**"
      },
      {
        "kind": "li",
        "text": "发布当天即成为 **Microsoft 365 Copilot 首选模型**，覆盖 Word、Excel、PowerPoint、Chat 和 Cowork"
      },
      {
        "kind": "li",
        "text": "三档策略将**成本与能力的权衡**交给用户选择"
      },
      {
        "kind": "h",
        "text": "**Grok 4.5 发布**"
      },
      {
        "kind": "p",
        "text": "xAI 于 7 月 7 日推出 **Grok 4.5**，定位为**编程、智能体任务和知识工作**专用模型。"
      },
      {
        "kind": "li",
        "text": "训练于**数万块 NVIDIA GB300 GPU**"
      },
      {
        "kind": "li",
        "text": "DeepSWE 1.0 得分 **0%**，SWE Bench Pro 解决率 **64.7%**，Terminal Bench 2.1 得分 **83.3%**"
      },
      {
        "kind": "li",
        "text": "服务速度 **80 TPS**，token 效率约为 **Opus 4.8 的 2 倍**"
      },
      {
        "kind": "li",
        "text": "编码基准与 GPT-5.5 和 Opus 4.8 仍有差距，但**性价比**突出"
      },
      {
        "kind": "li",
        "text": "同期 **Grok Imagine**更新支持 **15 秒视频生成**，基于 Aurora 自回归混合专家架构"
      },
      {
        "kind": "h",
        "text": "**GPT-Live 全双工语音模型**"
      },
      {
        "kind": "p",
        "text": "OpenAI 于 7 月 8 日推出 **GPT-Live**，基于**全双工架构**实现同时听与说。"
      },
      {
        "kind": "li",
        "text": "支持**自然打断**与实时回馈，每秒多次判断是否说话、倾听、打断或调用工具"
      },
      {
        "kind": "li",
        "text": "前台负责**对话节奏控制**，后台委托 **GPT-5.5**处理搜索、推理等复杂任务，**双通道并行**"
      },
      {
        "kind": "li",
        "text": "提供 **GPT-Live-1**和 **GPT-Live-1 mini** 两个版本"
      },
      {
        "kind": "li",
        "text": "在自然度、轮流对话质量和**响应延迟**方面优于现有语音方案"
      },
      {
        "kind": "li",
        "text": "解决了此前语音助手\"**说时不能听、听时不能说**\"的半双工限制"
      },
      {
        "kind": "h",
        "text": "**美团 LongCat-2.0 开源**"
      },
      {
        "kind": "p",
        "text": "美团于 7 月 9 日正式开源 **LongCat-2.0**，专为真实 **Agentic Coding** 任务设计。"
      },
      {
        "kind": "li",
        "text": "总参数 **6 万亿**，平均激活约 **480 亿**参数"
      },
      {
        "kind": "li",
        "text": "引入 **LongCat 稀疏注意力机制**与 **N-gram Embedding**，提升长上下文处理效率"
      },
      {
        "kind": "li",
        "text": "业界首个在**五万卡国产算力集群**上完成训练与推理全流程的万亿参数模型"
      },
      {
        "kind": "li",
        "text": "**摩尔线程**Day-0 适配，基于 **MTT S5000** 智算卡及 MUSA 软件栈"
      },
      {
        "kind": "li",
        "text": "国产 GPU 厂商在推理场景的**适配能力**正在成为竞争关键"
      },
      {
        "kind": "h",
        "text": "**Cognition 发布 SWE-1.7**"
      },
      {
        "kind": "p",
        "text": "Cognition 于 7 月 9 日发布迄今最强模型 **SWE-1.7**。"
      },
      {
        "kind": "li",
        "text": "基于 **Kimi K2.7 基座**训练，通过**强化学习管线**进行优化"
      },
      {
        "kind": "li",
        "text": "FrontierCode 1.1 Main 基准达 **3%**（GPT-5.5 为 43.0%，Opus 4.8 为 46.5%）"
      },
      {
        "kind": "li",
        "text": "核心策略：**接近前沿水平 + 大幅降低成本**"
      },
      {
        "kind": "li",
        "text": "验证了**开源基座模型**经针对性 RL 后可逼近闭源前沿模型"
      },
      {
        "kind": "h",
        "text": "**蚂蚁灵波 LingBot 系列**"
      },
      {
        "kind": "p",
        "text": "蚂蚁集团旗下灵波团队连续发布并开源 **LingBot 系列模型**，覆盖具身智能全链条。"
      },
      {
        "kind": "li",
        "text": "**LingBot-Video**：全球首个 **MoE 架构具身视频模型**，总参数 300 亿，推理仅激活 30 亿，效率提升约 **3 倍**"
      },
      {
        "kind": "li",
        "text": "**LingBot-World 2.0**：实时交互世界模型，140 亿参数，支持 **720p/60fps**实时画面，长达一小时画质不衰减"
      },
      {
        "kind": "li",
        "text": "**LingBot-Vision**：10 亿参数，空间几何能力匹配 **70 亿参数的 DINOv3**"
      },
      {
        "kind": "li",
        "text": "**LingBot-VLA 2.0**：60 亿参数跨实体机器人 **VLA 基础模型**，覆盖 20 种机器人配置"
      },
      {
        "kind": "li",
        "text": "全部**开源策略**降低研究机构采用门槛"
      },
      {
        "kind": "h",
        "text": "**Claude Code 桌面版更新**"
      },
      {
        "kind": "p",
        "text": "Anthropic 为 **Claude Code 桌面版**新增应用内浏览器功能。"
      },
      {
        "kind": "li",
        "text": "可直接调出文档、设计稿或网站，进行**阅读、点击浏览和交互**"
      },
      {
        "kind": "li",
        "text": "浏览器采用**沙盒机制**，用户可选择会话是否持久保留"
      },
      {
        "kind": "li",
        "text": "1.207 使 **Auto 模式**在 Bedrock、Vertex AI 和 Foundry 上无需额外配置"
      },
      {
        "kind": "li",
        "text": "修复了流式响应**超长内容**时终端冻结的问题"
      },
      {
        "kind": "li",
        "text": "缩小了 AI 编程助手与 **Web 环境的交互边界**"
      },
      {
        "kind": "h",
        "text": "**Meta Muse Image 和 Muse Video**"
      },
      {
        "kind": "p",
        "text": "Meta Superintelligence Labs 于 7 月 7 日发布首个图像生成模型 **Muse Image**。"
      },
      {
        "kind": "li",
        "text": "已通过 **Meta AI 应用**免费提供，同步上线 **Instagram**和 **WhatsApp**"
      },
      {
        "kind": "li",
        "text": "支持多照片融合、图片内**文字渲染**、草图编辑"
      },
      {
        "kind": "li",
        "text": "配合 **Muse Spark**推理模型，生成前进行多步规划"
      },
      {
        "kind": "li",
        "text": "产品策略：**社交应用内嵌**vs OpenAI Sora 的独立服务模式"
      },
      {
        "kind": "li",
        "text": "7 月 10 日因**隐私争议**关闭 @-mention 生成功能（可基于任意公开 Instagram 账户生成 AI 图片）"
      }
    ]
  },
  {
    "id": "d0711",
    "date": "2026.7.11",
    "title": "2026.7.11",
    "kicker": "SOL",
    "emoji": "🧁",
    "wash": "#E0F0FF",
    "cover": "/mine/notes/covers/sol.png",
    "pieces": [
      {
        "kind": "p",
        "text": "26.7.11"
      },
      {
        "kind": "p",
        "text": "**核心结论**"
      },
      {
        "kind": "li",
        "text": "**GPT-5.6 Sol** 面向高难度推理、复杂代码和**长链路任务**，强调规划、迭代、工具调用与多步骤协作。"
      },
      {
        "kind": "li",
        "text": "首批内测显示，Sol 在代码简洁度、底层性能优化、指令遵循、空间推理和前端视觉表现上优势明显。"
      },
      {
        "kind": "li",
        "text": "与 Opus 相比，Sol 的效率和代码可维护性更突出；与 Fable 5 相比，综合体验暂时略逊，但价格和安全限制更有竞争力。"
      },
      {
        "kind": "li",
        "text": "最终表现仍需等待全量上线后的大规模实测。"
      },
      {
        "kind": "p",
        "text": "**发布进展与市场热度**"
      },
      {
        "kind": "li",
        "text": "GPT-5.6 Sol 预览版发布约半个月后，首批合作伙伴与内测用户开始公开体验报告。"
      },
      {
        "kind": "li",
        "text": "英伟达工程师称，Sol 用约 30 小时实现了 Opus 约 64 小时才达到的 CUDA 加速效果，显示出较强的性能优化潜力。"
      },
      {
        "kind": "li",
        "text": "网友用飞船、宇宙场景等生成任务对比 GPT-5.6 与 GPT-5.5，认为前者在光影、色彩、层次和科技感方面明显更好。"
      },
      {
        "kind": "li",
        "text": "模型预计近期面向更多用户开放，不再局限于少数合作伙伴。"
      },
      {
        "kind": "li",
        "text": "OpenAI CEO Sam Altman 以“发现全新数学理论”类比模型突破，进一步推高市场期待。"
      },
      {
        "kind": "p",
        "text": "**代码能力与工程表现**"
      },
      {
        "kind": "li",
        "text": "**代码更简洁：**在相同需求下，Sol 的代码量显著更少，部分测试中仅为 Opus 的约 1/5。"
      },
      {
        "kind": "li",
        "text": "**更接近真人编程：**尤其在 C++ 任务中，代码风格更像人工编写，注释更少，冗余更低。"
      },
      {
        "kind": "li",
        "text": "**维护成本更低：**较少的代码量与更克制的实现方式，更适合需要长期维护的工程项目。"
      },
      {
        "kind": "li",
        "text": "**重视底层优化：**Sol 不追求短期输出“看起来完成”，而是倾向于**持续深挖性能瓶颈**。"
      },
      {
        "kind": "li",
        "text": "**CUDA 优化突出：**在内测案例中，Sol 以更短时间实现了比 Opus 更快的 CUDA 加速结果。"
      },
      {
        "kind": "p",
        "text": "**推理与任务执行特点**"
      },
      {
        "kind": "li",
        "text": "Sol 更愿意挑战高难度任务，因此迭代推进速度可能较慢，失败次数也相对较多。"
      },
      {
        "kind": "li",
        "text": "与 Opus 相比，**Sol 探索的备选思路更少，一旦选择方向，往往会持续深挖。**"
      },
      {
        "kind": "li",
        "text": "这种策略**减少了无效试错，**但也可能在早期方向判断错误时增加调整成本。"
      },
      {
        "kind": "li",
        "text": "模型尤其适合高难度推理、复杂编码、长期规划、连续迭代和工具协同等长链路工作流。"
      },
      {
        "kind": "p",
        "text": "**多模态生成与前端设计**"
      },
      {
        "kind": "li",
        "text": "在相同提示词下，Sol 在交互式 SVG、3D 模型和游戏生成任务中的指令遵循能力优于 GPT-5.5 Pro。"
      },
      {
        "kind": "li",
        "text": "Sol 的空间推理和生成结果一致性更强，复杂场景中的结构与视觉表达更稳定。"
      },
      {
        "kind": "li",
        "text": "在前端设计方面，Sol 的页面布局、信息层次、留白和整体精致度更好。"
      },
      {
        "kind": "li",
        "text": "相较 GPT-5.5，Sol 生成的页面更干净、整洁，视觉完成度更高。"
      },
      {
        "kind": "p",
        "text": "**与 Fable 5 的能力对比**"
      },
      {
        "kind": "li",
        "text": "部分基准测试中，Sol 与 Fable 5 得分持平，甚至有所反超。"
      },
      {
        "kind": "li",
        "text": "但在整体模型体验和代码质量方面，Sol 暂时仍与 Fable 5 存在一定差距。"
      },
      {
        "kind": "li",
        "text": "在 3D FPS 游戏测试中，Sol 仍在逐步适配游戏世界、光照和玩法；Fable 5 已能通过单个提示词生成相对完整、可玩的成品。"
      },
      {
        "kind": "li",
        "text": "因此，Fable 5 当前在复杂游戏生成和端到端完成度方面更占优势。"
      },
      {
        "kind": "p",
        "text": "**价格与性价比**"
      },
      {
        "kind": "li",
        "text": "Fable 5：每百万输入 Token 约 10 美元，输出 Token 约 50 美元。"
      },
      {
        "kind": "li",
        "text": "Sol：每百万输入 Token 约 5 美元，输出 Token 约 30 美元。"
      },
      {
        "kind": "li",
        "text": "Sol 的输入价格约为 Fable 5 的一半，输出价格也明显更低。"
      },
      {
        "kind": "li",
        "text": "在能力接近的前提下，Sol 的成本优势可能成为企业选型和规模化使用的重要因素。"
      },
      {
        "kind": "p",
        "text": "**安全限制与实际可用性**"
      },
      {
        "kind": "li",
        "text": "Fable 5 在加强安全策略后，正常编码和调试任务也可能被误判为高风险。"
      },
      {
        "kind": "li",
        "text": "被拦截的任务可能降级交给 Opus 4.8 处理，影响模型的实际工作效率和用户体验。"
      },
      {
        "kind": "li",
        "text": "GPT-5.6 同样加入了更强的安全系统，并会根据不同模型的能力配置保护策略。"
      },
      {
        "kind": "li",
        "text": "从现有反馈看，GPT-5.6 的限制可能比 Fable 5 更少，实际可用性相对更高。"
      },
      {
        "kind": "p",
        "text": "**优势、短板与后续观察**"
      },
      {
        "kind": "li",
        "text": "**主要优势：**代码精简、性能优化强、长链路推理突出、空间推理更好、前端设计更精致、成本更低。"
      },
      {
        "kind": "li",
        "text": "**主要短板：**迭代速度偏慢、失败次数较多、探索路径较少，综合体验与代码质量暂未全面超越 Fable 5。"
      },
      {
        "kind": "li",
        "text": "**适用场景：**复杂工程优化、长期维护项目、代码性能调优、多步骤 Agent 工作流、交互式前端与 3D 内容生成。"
      },
      {
        "kind": "li",
        "text": "**待验证问题：**全量上线后的稳定性、真实任务成功率、安全限制强度，以及与 Fable 5、Opus 的长期竞争结果。"
      }
    ]
  },
  {
    "id": "d0706",
    "date": "2026.7.6",
    "title": "26.7.6",
    "kicker": "APPS",
    "emoji": "🍝",
    "wash": "#F5D7B0",
    "cover": "/mine/notes/covers/apps.png",
    "pieces": [
      {
        "kind": "img",
        "src": "/mine/notes/apps-phone.jpg",
        "alt": "手机上的应用"
      },
      {
        "kind": "p",
        "text": "APP端月新增下载：阿福号召一起减脂，你响应了吗？"
      },
      {
        "kind": "p",
        "text": "发起「科学减重1亿斤」活动"
      },
      {
        "kind": "p",
        "text": "APP端月平均DAU：榜首又双叒叕是快对AI"
      },
      {
        "kind": "p",
        "text": "APP端新增三日留存率：FacePlay魔力依旧"
      },
      {
        "kind": "p",
        "text": "**小荷医生：界面和功能不在于太过fancy，简洁清爽，简便快捷，老龄友好，重点在于模型和技术的强大能力（640亿词汇模型）**"
      },
      {
        "kind": "p",
        "text": "三款AI健康APP对比分析："
      }
    ]
  },
  {
    "id": "d0523",
    "date": "2026.5.23",
    "title": "26.5.23",
    "kicker": "AIGC",
    "emoji": "🥧",
    "wash": "#FFFFFF",
    "cover": "/mine/notes/covers/aigc.jpg",
    "pieces": [
      {
        "kind": "p",
        "text": "大家讨论的不再只聚焦参数规模、模型排名和谁又刷新了Benchmark，讨论的焦点来到AI到底有没有**真正进入业务流程**、有没有真正创造生产力，以及谁能率先跑通下一阶段的**应用闭环**。"
      },
      {
        "kind": "p",
        "text": "真正决定价值的不再是概念的新旧，而是技**术扎得多深、场景贴得多紧、商业跑得多远**。"
      },
      {
        "kind": "p",
        "text": "**2026年度值得关注的AIGC企业**"
      },
      {
        "kind": "p",
        "text": "**2026年度值得关注的AIGC企业**覆盖了从底层算力、基础模型到行业应用的全产业链环节。\n\n技术创新+实际价值"
      },
      {
        "kind": "p",
        "text": "⬇️"
      },
      {
        "kind": "p",
        "text": "AIGC产业生态走向成熟"
      },
      {
        "kind": "img",
        "src": "/mine/notes/aigc-abstract.jpg",
        "alt": "生成式内容的抽象画面"
      }
    ]
  }
]

export const PRODUCTS: ProductNote[] = [
  {
    "id": "gama",
    "name": "Gama",
    "domain": [
      "AI 演示文稿软件产品"
    ],
    "audience": [
      "ToC",
      "ToB",
      "Creator"
    ],
    "summary": "AI 生成内容并自动排版的演示文稿/文档工具",
    "feature": "创建PPT等，实时评论和异步分享",
    "pain": "从零做演示文稿耗时；非设计师难以做出好看且结构清晰的内容；协作与分享链路不顺畅",
    "wash": "#FFE0E6"
  },
  {
    "id": "alai",
    "name": "Alai",
    "domain": [
      "AI 演示文稿软件产品"
    ],
    "audience": [
      "ToB",
      "Creator",
      "ToC"
    ],
    "summary": "更注重可控与质量的 AI 演示文稿工具",
    "feature": "基于内容快速生成高质量演示文稿；每页提供多种备选版式；在同一套 Deck 上下文中改写/拆分/合并幻灯片并保持一致性",
    "pain": "做PPT需要大量排版对齐的重复劳动；AI 生成内容不够可控、难以持续迭代",
    "wash": "#E0F0FF"
  },
  {
    "id": "mintlify",
    "name": "mintlify",
    "domain": [
      "知识库软件",
      "saas"
    ],
    "audience": [
      "ToC",
      "ToB"
    ],
    "summary": "面向开发者的文档平台：快速生成与托管产品/SDK 文档",
    "feature": "自动生成文档站点；搜索/版本管理；一键部署与自定义主题",
    "pain": "从零搭建与维护技术文档站点成本高；文档难以保持更新",
    "wash": "#F5D7B0"
  },
  {
    "id": "docusaurus",
    "name": "Docusaurus",
    "domain": [
      "知识库软件"
    ],
    "audience": [
      "ToB",
      "ToC"
    ],
    "summary": "开源静态站点生成器，专注于构建文档与博客",
    "feature": "Markdown/MDX 写作；版本化文档；主题与插件生态",
    "pain": "需要快速搭建可维护的技术文档站点",
    "wash": "#FFFFFF"
  },
  {
    "id": "arcade",
    "name": "Arcade",
    "domain": [
      "产品展示"
    ],
    "audience": [
      "Creator",
      "Indie Hackers"
    ],
    "summary": "交互式产品演示（demo）制作与嵌入工具",
    "feature": "录制流程并生成可点击演示；嵌入网页；分享与分析",
    "pain": "静态截图/视频难以呈现产品交互；制作演示成本高",
    "wash": "#FFE0E6"
  },
  {
    "id": "supademo",
    "name": "Supademo",
    "domain": [
      "产品展示"
    ],
    "audience": [
      "Creator",
      "Indie Hackers"
    ],
    "summary": "将产品流程快速做成分步交互式教程/演示",
    "feature": "录屏转步骤；标注与说明；链接分享/嵌入",
    "pain": "客户教育/产品 onboarding 需要更直观的可复用材料",
    "wash": "#E0F0FF"
  },
  {
    "id": "focusee",
    "name": "FocuSee",
    "domain": [
      "产品展示"
    ],
    "audience": [
      "Creator",
      "Indie Hackers"
    ],
    "summary": "屏幕录制后自动增强的产品视频制作工具",
    "feature": "自动缩放/聚焦鼠标；背景与字幕；导出多尺寸视频",
    "pain": "录制产品演示视频需要大量后期；难突出重点",
    "wash": "#F5D7B0"
  },
  {
    "id": "common-paper",
    "name": "Common Paper",
    "domain": [
      "法律服务"
    ],
    "audience": [
      "ToC",
      "ToB"
    ],
    "summary": "标准化合同模板与协作签署的法律文档平台",
    "feature": "可复用合同模板；条款对比/协作；集成签署流程",
    "pain": "合同起草与谈判耗时；条款不透明、版本混乱",
    "wash": "#FFFFFF"
  },
  {
    "id": "gusto",
    "name": "Gusto",
    "domain": [
      "企业管理"
    ],
    "audience": [
      "ToB"
    ],
    "summary": "面向中小企业的一体化人事与薪酬（HR/Payroll）平台",
    "feature": "薪资发放与税务；员工入职；福利与考勤集成",
    "pain": "薪资/税务合规复杂；HR 流程分散且人工成本高",
    "wash": "#FFE0E6"
  },
  {
    "id": "skala",
    "name": "Skala",
    "domain": [
      "法律服务"
    ],
    "audience": [
      "ToB"
    ],
    "summary": "面向公司法务/管理的合同与合规管理工具",
    "feature": "合同/文档集中管理；审批与提醒；合规模板化",
    "pain": "法务流程缺少统一系统；合同生命周期难追踪",
    "wash": "#E0F0FF"
  },
  {
    "id": "1password",
    "name": "1Password",
    "domain": [
      "密码管理"
    ],
    "audience": [
      "ToB",
      "ToC"
    ],
    "summary": "跨平台密码管理器，支持个人与企业的凭据与密钥管理",
    "feature": "密码库/自动填充；共享与权限；2FA/密钥与安全审计",
    "pain": "账号密码难管理且存在泄露风险；团队共享不安全",
    "wash": "#F5D7B0"
  },
  {
    "id": "bitwarden",
    "name": "Bitwarden",
    "domain": [
      "密码管理"
    ],
    "audience": [
      "ToB",
      "ToC"
    ],
    "summary": "开源密码管理器，支持个人/团队与自托管",
    "feature": "密码库与自动填充；组织共享；自托管与跨端同步",
    "pain": "需要低成本且可控的密码管理与共享方案",
    "wash": "#FFFFFF"
  },
  {
    "id": "flowcv",
    "name": "FlowCV",
    "domain": [
      "简历制作"
    ],
    "audience": [
      "ToC"
    ],
    "summary": "在线简历生成与管理工具",
    "feature": "模板化简历编辑；多版本管理；PDF 导出与分享链接",
    "pain": "简历排版耗时；不同岗位需要快速生成不同版本",
    "wash": "#FFE0E6"
  },
  {
    "id": "wonsultingai",
    "name": "WonsultingAI",
    "domain": [
      "简历制作"
    ],
    "audience": [
      "ToC"
    ],
    "summary": "用 AI 辅助生成/优化简历与求职材料",
    "feature": "简历润色与关键词优化；Cover Letter 生成；岗位匹配建议",
    "pain": "求职材料写作与优化门槛高；难通过 ATS 筛选",
    "wash": "#E0F0FF"
  },
  {
    "id": "flavored-resume",
    "name": "Flavored Resume",
    "domain": [
      "简历制作"
    ],
    "audience": [
      "ToC"
    ],
    "summary": "面向个人的简历制作与优化工具（强调设计与表达）",
    "feature": "可视化编辑与模板；内容提示/改写；导出与分享",
    "pain": "非设计师难做出好看的简历；内容表达不够有说服力",
    "wash": "#F5D7B0"
  },
  {
    "id": "microsoft-teams",
    "name": "Microsoft Teams",
    "domain": [
      "虚拟办公平台"
    ],
    "audience": [
      "ToB",
      "ToD",
      "ToC"
    ],
    "summary": "企业协作平台：聊天、会议、文件与应用整合",
    "feature": "频道聊天；音视频会议；文件协作与应用集成",
    "pain": "企业沟通工具分散；会议与文件协作链路断裂",
    "wash": "#FFFFFF"
  },
  {
    "id": "gather-town",
    "name": "Gather town",
    "domain": [
      "虚拟办公平台"
    ],
    "audience": [
      "ToB"
    ],
    "summary": "虚拟办公空间：用“地图/角色”形式做远程社交与会议",
    "feature": "空间化语音/视频；自定义办公室地图；临时讨论区",
    "pain": "远程团队缺少低成本的随机交流与团队氛围",
    "wash": "#FFE0E6"
  },
  {
    "id": "linkedin",
    "name": "linkedin",
    "domain": [
      "招聘软件"
    ],
    "audience": [
      "ToB"
    ],
    "summary": "",
    "feature": "",
    "pain": "",
    "wash": "#E0F0FF"
  },
  {
    "id": "deel",
    "name": "Deel",
    "domain": [
      "招聘软件"
    ],
    "audience": [
      "ToB"
    ],
    "summary": "",
    "feature": "",
    "pain": "",
    "wash": "#F5D7B0"
  }
]
