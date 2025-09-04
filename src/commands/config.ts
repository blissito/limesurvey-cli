import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { ConfigManager } from '../config.js';
import { LimeSurveySDK } from '../limesurvey-sdk.js';

const configManager = new ConfigManager();

export const configCommand = new Command('config')
  .description('Manage CLI configuration');

configCommand
  .command('set')
  .description('Set configuration values')
  .option('-u, --url <url>', 'LimeSurvey base URL')
  .option('-n, --username <username>', 'Username')
  .option('-p, --password <password>', 'Password')
  .action(async (options) => {
    if (options.url) {
      try {
        new URL(options.url);
        configManager.set('url', options.url);
        console.log(chalk.green(`✅ URL set to: ${options.url}`));
      } catch {
        console.error(chalk.red('❌ Invalid URL format'));
        process.exit(1);
      }
    }

    if (options.username) {
      configManager.set('username', options.username);
      console.log(chalk.green(`✅ Username set to: ${options.username}`));
    }

    if (options.password) {
      configManager.set('password', options.password);
      console.log(chalk.green('✅ Password set successfully'));
    }

    if (!options.url && !options.username && !options.password) {
      console.log(chalk.yellow('Usage: lime config set --url <url> --username <user> --password <pass>'));
    }
  });

configCommand
  .command('show')
  .description('Show current configuration')
  .action(() => {
    const config = configManager.getAll();
    
    console.log(chalk.blue('\n⚙️  Current Configuration:\n'));
    console.log(`${chalk.gray('URL:')} ${config.url || chalk.red('Not set')}`);
    console.log(`${chalk.gray('Username:')} ${config.username || chalk.red('Not set')}`);
    console.log(`${chalk.gray('Password:')} ${config.password ? chalk.green('***Set***') : chalk.red('Not set')}`);
    console.log(`${chalk.gray('Default Format:')} ${config.defaultFormat || 'table'}`);
    
    const isConfigured = configManager.isConfigured();
    console.log(`${chalk.gray('Status:')} ${isConfigured ? chalk.green('Ready') : chalk.red('Incomplete')}`);
  });

configCommand
  .command('test')
  .description('Test connection to LimeSurvey')
  .action(async () => {
    if (!configManager.isConfigured()) {
      console.error(chalk.red('❌ Configuration incomplete. Run "lime config set" first.'));
      process.exit(1);
    }

    const spinner = ora('Testing connection...').start();
    
    try {
      const config = configManager.getAll();
      const sdk = new LimeSurveySDK(config);
      
      await sdk.getSessionKey();
      await sdk.releaseSessionKey();
      
      spinner.succeed('Connection test successful!');
      console.log(chalk.green('✅ Successfully connected to LimeSurvey'));
    } catch (error) {
      spinner.fail('Connection test failed');
      console.error(chalk.red(`❌ ${error instanceof Error ? error.message : 'Unknown error'}`));
      process.exit(1);
    }
  });

configCommand
  .command('clear')
  .description('Clear all configuration')
  .action(() => {
    configManager.clear();
    console.log(chalk.green('✅ Configuration cleared'));
  });