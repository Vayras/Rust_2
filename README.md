# Rust Concepts: Structs & Enums

A modern, interactive website for learning Rust structs and enums with hands-on exercises.

## Features

- 📚 **Comprehensive Explanations**: Clear, detailed explanations of Rust structs and enums
- 💻 **Interactive Examples**: Syntax-highlighted code examples with practical use cases
- 🎯 **Hands-on Exercises**: Interactive coding challenges to test your knowledge
- 🎨 **Modern Design**: Clean, responsive UI built with Next.js and Tailwind CSS
- ⚡ **Fast Performance**: Optimized for quick loading and smooth interactions

## Getting Started

### Prerequisites

- Node.js 18.0 or later
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd structs-Enums
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── components/          # Reusable React components
│   │   ├── Navigation.tsx   # Main navigation component
│   │   ├── CodeBlock.tsx    # Syntax-highlighted code blocks
│   │   └── Exercise.tsx     # Interactive exercise component
│   ├── structs/             # Structs explanation page
│   ├── enums/               # Enums explanation page
│   ├── exercises/           # Interactive exercises page
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── public/                  # Static assets
└── README.md
```

## Learning Path

1. **Start with Structs** (`/structs`): Learn how to organize related data
2. **Move to Enums** (`/enums`): Master Rust's powerful enum system
3. **Practice with Exercises** (`/exercises`): Test your knowledge with interactive challenges

## Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Prism.js**: Syntax highlighting for code blocks
- **React Hooks**: For interactive components

## Contributing

Feel free to contribute by:
- Adding new exercises
- Improving explanations
- Fixing bugs
- Enhancing the UI/UX

## License

This project is open source and available under the [MIT License](LICENSE).