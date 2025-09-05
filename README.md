# 🍋 LimeSurvey CLI

> The first complete command line interface for LimeSurvey automation

[![npm version](https://badge.fury.io/js/%40blissito%2Flimesurvey-cli.svg)](https://badge.fury.io/js/%40blissito%2Flimesurvey-cli)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![LimeSurvey 5](https://img.shields.io/badge/LimeSurvey-5.x%20Compatible-green.svg)](https://www.limesurvey.org)

## ✨ Features

- **🚀 Complete Survey Management** - Create, list, delete, and manage surveys
- **⚙️ Persistent Configuration** - Save your LimeSurvey credentials securely
- **🎨 Beautiful CLI** - Colorful, intuitive interface with spinners and emojis
- **📊 Multiple Output Formats** - Table view or JSON for scripting
- **🔒 TypeScript First** - Full type safety and modern ES modules
- **⚡ Zero Dependencies Core** - Lightweight with minimal dependencies
- **🆕 LimeSurvey 5 Compatible** - Fully tested with latest LimeSurvey versions

## 🏆 Why LimeSurvey CLI?

Currently, **no modern CLI exists** for LimeSurvey automation. This tool fills that gap, enabling:

- **DevOps Integration** - Automate survey creation in CI/CD pipelines
- **Bulk Operations** - Manage hundreds of surveys efficiently
- **Scripting Support** - JSON output for integration with other tools
- **Quick Administration** - Faster than web interface for common tasks

## 📦 Installation

```bash
# Install globally
npm install -g @blissito/limesurvey-cli

# Or use with npx (no installation required)
npx @blissito/limesurvey-cli help
```

## 🚀 Quick Start

### 1. Configure Connection

```bash
lime config set \\
  --url https://your-limesurvey.com \\
  --username admin \\
  --password yourpassword
```

### 2. Test Connection

```bash
lime config test
# ✅ Successfully connected to LimeSurvey
```

### 3. Start Managing Surveys

```bash
# List all surveys
lime survey list

# Create a new survey
lime survey create "Customer Satisfaction Survey"

# Get survey information
lime survey info 123456

# Delete a survey
lime survey delete 123456 --yes
```

## 📚 Commands

### Configuration

```bash
# Set configuration
lime config set --url <url> --username <user> --password <pass>

# Show current config
lime config show

# Test connection
lime config test

# Clear all configuration
lime config clear
```

### Survey Management

```bash
# List surveys
lime survey list              # Table format
lime survey list --json       # JSON format
lime survey ls                # Alias for list

# Create survey
lime survey create "Survey Title"
lime survey create "Survey Title" --language en --format G

# Survey information
lime survey info <survey-id>

# Delete survey
lime survey delete <survey-id>        # With confirmation
lime survey delete <survey-id> --yes  # Skip confirmation
lime survey rm <survey-id>            # Alias for delete
```

## 🔧 API Reference

### LimeSurvey SDK

The CLI is built on a robust TypeScript SDK:

```typescript
import { LimeSurveySDK } from '@blissito/limesurvey-cli';

const sdk = new LimeSurveySDK({
  url: 'https://your-limesurvey.com',
  username: 'admin',
  password: 'password'
});

// List surveys
const surveys = await sdk.listSurveys();

// Create survey
const surveyId = await sdk.addSurvey(123456, 'My Survey', 'es');

// Get survey properties
const properties = await sdk.getSurveyProperties(surveyId);

// Clean up session
await sdk.releaseSessionKey();
```

## 🛠️ Development

```bash
# Clone the repository
git clone https://github.com/blissito/limesurvey-cli.git
cd limesurvey-cli

# Install dependencies
npm install

# Build the project
npm run build

# Run in development mode
npm run dev

# Test the CLI locally
node dist/cli.js help
```

## 📋 Requirements

- **Node.js** >= 18.0.0
- **LimeSurvey** with Remote Control API enabled
- **Valid credentials** for LimeSurvey admin account

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT © [Blissito](https://github.com/blissito)

## 🔗 Links

- [GitHub Repository](https://github.com/blissito/limesurvey-cli)
- [npm Package](https://www.npmjs.com/package/@blissito/limesurvey-cli)
- [LimeSurvey Documentation](https://manual.limesurvey.org/)
- [Issue Tracker](https://github.com/blissito/limesurvey-cli/issues)

---

**Made with ❤️ for the LimeSurvey community**

*This is the first complete CLI for LimeSurvey - help us make it better!*