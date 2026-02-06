# ZeroHour

A countdown timer for students preparing for the GST (Guccho) admission exam in Bangladesh.

## What's This About?

I've built ZeroHour because exam prep can be stressful, and sometimes you just need a simple way to see how much time you have left. No fancy features, no distractions—just a clean countdown to keep you focused.

The GST exam has different dates for different groups (Science, Arts, Commerce). So I've made it easy to switch between them and see exactly how many days, hours, minutes, and seconds you've got.

## Features

- **Real-time countdown** - Updates every second so you always know where you stand
- **Three exam groups** - Toggle between Science, Arts, and Commerce dates
- **Clean interface** - No clutter, just the numbers that matter
- **Remembers your choice** - Your selected group saves automatically
- **Works offline** - Once loaded, it'll keep ticking even without internet

## Exam Dates

- **Science Group** - April 10, 2026
- **Arts Group** - April 3, 2026
- **Commerce Group** - March 27, 2026

## Tech Stack

I've kept it simple and modern:

- **Next.js** - React framework for the UI
- **Zustand** - Lightweight state management
- **TypeScript** - Type safety (because bugs are annoying)
- **Tailwind CSS** - Styling that doesn't get in the way
- **shadcn/ui** - Beautiful components out of the box

## How It Works

The magic happens in two places:

1. **The Store** (`store/exam-store.ts`) - Holds all three exam dates and remembers which group you picked
2. **The Hook** (`hooks/useCountdown.ts`) - Does the math every second to calculate days, hours, minutes, and seconds remaining

The countdown updates in real-time using a simple interval that runs every 1000ms. Nothing fancy, just reliable.

## Running Locally

```bash
# Clone the repo
git clone <https://github.com/NajibHos/Zerohour>

# Install dependencies
npm install
# or
yarn install

# Fire it up
npm run dev
# or
yarn dev
```

Visit `http://localhost:3000` and you're good to go.

## What's Next?

This is just v1. I'm keeping it simple for now, but here are some ideas I'm thinking about:

- Visual calendar to track days
- Study milestones and goals
- Daily motivational quotes
- PWA support for home screen installation
- Browser notifications (maybe?)
- Progress tracking over time

## Why We Made This

Honestly? I'm a student too. The GST exam is a big deal, and I wanted something better than checking the calendar app every day. Something that shows you the urgency but also keeps you motivated.

Plus, it was a fun excuse to learn Next.js and Zustand. Win-win.

## Contributing

Found a bug? Have an idea? Feel free to open an issue or submit a PR. We're all learning here.

## License

MIT - Do whatever you want with it. If it helps you or someone you know, that's good enough for us.

---

Built with ☕ and a bit of exam stress by a student, for students.

**Good luck with your prep! You've got this! 💪**