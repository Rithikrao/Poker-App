# Contributing to PokerHome 🃏

Thank you for your interest in contributing to PokerHome! This guide will help you get started.

## 🚀 Getting Started

### 1. Fork and Clone

1. Fork the repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/PokerHome.git
   cd PokerHome
   ```

3. Add the upstream remote:
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/PokerHome.git
   ```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

## 🌿 Branch Naming Convention

Use the following format for branch names:

- `feature/description` — New features
- `fix/description` — Bug fixes
- `docs/description` — Documentation updates
- `refactor/description` — Code refactoring
- `style/description` — UI/UX changes

Examples:
- `feature/add-chat-system`
- `fix/wallet-balance-display`
- `docs/update-readme`

## 💬 Commit Message Format

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
type(scope): description

[optional body]
```

**Types:**
- `feat:` — New feature
- `fix:` — Bug fix
- `docs:` — Documentation
- `style:` — Formatting, missing semicolons, etc.
- `refactor:` — Code change that neither fixes a bug nor adds a feature
- `test:` — Adding or updating tests
- `chore:` — Maintenance tasks

Examples:
- `feat(lobby): add game filtering by variant`
- `fix(wallet): resolve balance calculation error`
- `docs(readme): update installation instructions`

## 📝 Pull Request Process

1. **Update your branch** with the latest changes from main:
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Ensure your code builds**:
   ```bash
   npm run build
   ```

3. **Push your branch** to your fork:
   ```bash
   git push origin your-branch-name
   ```

4. **Open a Pull Request** on GitHub with:
   - Clear title and description
   - Reference any related issues
   - Screenshots for UI changes
   - List of changes made

## 🎨 Code Style

- Use **TypeScript** for all new code
- Follow the existing code style and formatting
- Use **Tailwind CSS** for styling
- Keep components small and focused
- Add comments for complex logic

## 🐛 Reporting Bugs

When reporting bugs, please include:
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots if applicable
- Browser and OS information

## 💡 Feature Requests

When suggesting features, please include:
- Clear description of the feature
- Why it would be useful
- Any relevant examples or mockups

## 🤝 Code Review Guidelines

- Be respectful and constructive
- Focus on the code, not the person
- Explain your reasoning for suggested changes
- Approve when the code meets the requirements

## 📞 Getting Help

If you have questions, feel free to:
- Open an issue with the `question` label
- Reach out to the project maintainers

---

Thank you for contributing to PokerHome! 🎉
