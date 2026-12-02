# Check your computer

Open the downloaded kit in the AI tool you already use, and run [the first prompt](START.md). If your tool offers terminal access, the checks below will tell you what is available.

## Check before installing

1. Confirm your computer’s operating system and open your project folder in Codex or Claude Code. If you use its terminal version, check `codex --version` or `claude --version`. An app that opens your folder can work without the terminal shortcut.
2. Check `node --version` and `git --version`. If you already have Node.js, run `node tools/preflight.mjs` from the downloaded kit, or pass the path to your work folder as its first argument. It reports the tools on your PATH, which project skills exist and which files the workspace has.
3. On Windows, use a tool’s official Windows installer if you need it. On macOS, check `brew --version` before using Homebrew. Homebrew is one way to install a missing tool. Use the official installer where available, or use Homebrew when the tool’s docs call for it and you want that route.
4. For text-only work, your AI app and a folder are enough. Git is useful if you want to track changes. Node.js is needed for the kit’s checker and some optional workflows. Choose a supported Node.js release that meets the requirements of the tool you plan to run.

[Codex setup](https://developers.openai.com/codex/quickstart/) · [Claude Code setup](https://code.claude.com/docs/en/setup) · [Node.js downloads](https://nodejs.org/en/download) · [Git downloads](https://git-scm.com/downloads) · [Homebrew](https://brew.sh/)

## Put the starter skills in your project

Copy the contents of [workspace-template](workspace-template/) to your work folder. Copy the four skill folders from [skills](skills/) into the project folder for the tool you use.

| Tool | Project skill folder | Personal folders to check first |
|---|---|---|
| Codex | `.agents/skills/` | `~/.agents/skills/` or your Codex skills folder |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` or your configured Claude folder |

Each installed folder should contain its own `SKILL.md`. Preserve existing skills and open a new session with the work folder selected. Ask your tool to find and use `workshop-writing` to check the installation. If the skill is unavailable, give it the contents of that skill’s Markdown file.

[Codex skill discovery](https://learn.chatgpt.com/docs/build-skills) · [Claude Code skills](https://code.claude.com/docs/en/skills)

## Add a tool when the work calls for it

- **Canva** · Use the [layout skill](skills/workshop-layout/SKILL.md) as a design brief, then create a custom-size canvas with your approved assets. [Canva design setup](https://www.canva.com/en_in/help/start-with-right-page-orientation/)
- **Impeccable** · Use its official setup for your AI tool if you need it to review an actual interface. A paper or text wireframe works for the first pass. [Impeccable repository](https://github.com/pbakaus/impeccable)
- **Video** · Use the [short-video skill](skills/workshop-short-video/SKILL.md) for an edit list. Choose CapCut if you already use it, KapeCut if your team has a supported installation, or HyperFrames if you want an HTML-to-video workflow. Check the chosen version’s current requirements. For an FFmpeg-based path, verify FFmpeg and preview one short export before a full render. [CapCut desktop](https://www.capcut.com/tools/desktop-video-editor) · [HyperFrames repository](https://github.com/heygen-com/hyperframes) · [FFmpeg downloads](https://ffmpeg.org/download.html)

The kit’s KapeCut workflow gives you a handoff that works with a team installation. Your team supplies that application or its supported setup.
