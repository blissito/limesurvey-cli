#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { surveyCommand } from './commands/survey.js';
import { configCommand } from './commands/config.js';

const program = new Command();

program
  .name('lime')
  .description('🍋 LimeSurvey CLI - The complete command line interface for LimeSurvey')
  .version('0.1.0');

// ASCII Art Header
const header = `
${chalk.green('🍋 LimeSurvey CLI')} ${chalk.gray('v0.1.0')}
${chalk.gray('The first complete CLI for LimeSurvey automation')}
`;

program.configureOutput({
  writeOut: (str) => process.stdout.write(header + '\n' + str),
});

// Add commands
program.addCommand(surveyCommand);
program.addCommand(configCommand);

// Global help
program
  .command('help')
  .description('Show help information')
  .action(() => {
    console.log(header);
    console.log(chalk.blue('\n📚 Quick Start:\n'));
    console.log(`  ${chalk.gray('1.')} Configure your LimeSurvey connection:`);
    console.log(`     ${chalk.cyan('lime config set --url https://your-limesurvey.com --username admin --password pass')}\n`);
    console.log(`  ${chalk.gray('2.')} Test the connection:`);
    console.log(`     ${chalk.cyan('lime config test')}\n`);
    console.log(`  ${chalk.gray('3.')} Start managing surveys:`);
    console.log(`     ${chalk.cyan('lime survey list')}`);
    console.log(`     ${chalk.cyan('lime survey create "My New Survey"')}`);
    console.log(`     ${chalk.cyan('lime survey info 12345')}\n`);
    
    console.log(chalk.blue('🔧 Available Commands:\n'));
    console.log(`  ${chalk.cyan('config')}    Manage CLI configuration`);
    console.log(`  ${chalk.cyan('survey')}    Manage surveys (list, create, delete, info)`);
    
    console.log(chalk.blue('\n💡 Examples:\n'));
    console.log(`  ${chalk.cyan('lime survey ls --json')}           List surveys as JSON`);
    console.log(`  ${chalk.cyan('lime survey rm 12345 --yes')}     Delete survey without confirmation`);
    console.log(`  ${chalk.cyan('lime config show')}                Show current configuration`);
  });

// Default help if no command
program.action(() => {
  console.log(header);
  console.log(chalk.yellow('\n⚠️  No command specified. Use "lime help" for usage information.'));
});

program.parse();