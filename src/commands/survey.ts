import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { LimeSurveySDK, Survey } from '../limesurvey-sdk.js';
import { ConfigManager } from '../config.js';

const configManager = new ConfigManager();

function createSDK(): LimeSurveySDK {
  if (!configManager.isConfigured()) {
    console.error(chalk.red('❌ LimeSurvey not configured. Run "lime config set" first.'));
    process.exit(1);
  }

  const config = configManager.getAll();
  return new LimeSurveySDK(config);
}

function formatSurveyTable(surveys: Survey[]): void {
  if (surveys.length === 0) {
    console.log(chalk.yellow('No surveys found.'));
    return;
  }

  console.log(chalk.green(`\n📊 Found ${surveys.length} survey(s):\n`));
  
  surveys.forEach((survey, index) => {
    const status = survey.active === 'Y' ? chalk.green('Active') : chalk.red('Inactive');
    const title = chalk.bold(survey.surveyls_title || 'Untitled');
    
    console.log(`${chalk.gray(`${index + 1}.`)} ${title}`);
    console.log(`   ${chalk.gray('ID:')} ${survey.sid}`);
    console.log(`   ${chalk.gray('Status:')} ${status}`);
    console.log(`   ${chalk.gray('Start:')} ${survey.startdate || 'Not set'}`);
    console.log(`   ${chalk.gray('Expires:')} ${survey.expires || 'Never'}\n`);
  });
}

export const surveyCommand = new Command('survey')
  .description('Manage LimeSurvey surveys');

surveyCommand
  .command('list')
  .alias('ls')
  .description('List all surveys')
  .option('-j, --json', 'Output as JSON')
  .action(async (options) => {
    const spinner = ora('Fetching surveys...').start();
    
    try {
      const sdk = createSDK();
      const surveys = await sdk.listSurveys();
      await sdk.releaseSessionKey();
      
      spinner.succeed('Surveys fetched successfully!');
      
      if (options.json) {
        console.log(JSON.stringify(surveys, null, 2));
      } else {
        formatSurveyTable(surveys);
      }
    } catch (error) {
      spinner.fail('Failed to fetch surveys');
      console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
      process.exit(1);
    }
  });

surveyCommand
  .command('create')
  .description('Create a new survey')
  .argument('<title>', 'Survey title')
  .option('-l, --language <lang>', 'Survey language', 'es')
  .option('-f, --format <format>', 'Survey format', 'G')
  .action(async (title, options) => {
    const spinner = ora(`Creating survey "${title}"...`).start();
    
    try {
      const sdk = createSDK();
      const surveyId = Math.floor(Math.random() * 900000) + 100000; // Random 6-digit ID
      
      const result = await sdk.addSurvey(surveyId, title, options.language, options.format);
      await sdk.releaseSessionKey();
      
      spinner.succeed(`Survey created successfully!`);
      console.log(chalk.green(`\n✅ Survey "${title}" created with ID: ${result}`));
    } catch (error) {
      spinner.fail('Failed to create survey');
      console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
      process.exit(1);
    }
  });

surveyCommand
  .command('delete')
  .alias('rm')
  .description('Delete a survey')
  .argument('<id>', 'Survey ID')
  .option('-y, --yes', 'Skip confirmation')
  .action(async (id, options) => {
    if (!options.yes) {
      console.log(chalk.yellow(`⚠️  This will permanently delete survey ${id}.`));
      console.log(chalk.gray('Use --yes to skip this confirmation.'));
      process.exit(0);
    }

    const spinner = ora(`Deleting survey ${id}...`).start();
    
    try {
      const sdk = createSDK();
      const result = await sdk.deleteSurvey(parseInt(id));
      await sdk.releaseSessionKey();
      
      spinner.succeed('Survey deleted successfully!');
      console.log(chalk.green(`\n🗑️  Survey ${id} deleted.`));
    } catch (error) {
      spinner.fail('Failed to delete survey');
      console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
      process.exit(1);
    }
  });

surveyCommand
  .command('info')
  .description('Get survey information')
  .argument('<id>', 'Survey ID')
  .action(async (id) => {
    const spinner = ora(`Fetching survey ${id} info...`).start();
    
    try {
      const sdk = createSDK();
      const info = await sdk.getSurveyProperties(parseInt(id));
      await sdk.releaseSessionKey();
      
      spinner.succeed('Survey info fetched successfully!');
      
      console.log(chalk.green(`\n📋 Survey ${id} Information:\n`));
      console.log(`${chalk.gray('Title:')} ${info.surveyls_title || 'Untitled'}`);
      console.log(`${chalk.gray('ID:')} ${info.sid}`);
      console.log(`${chalk.gray('Active:')} ${info.active === 'Y' ? chalk.green('Yes') : chalk.red('No')}`);
      console.log(`${chalk.gray('Start Date:')} ${info.startdate || 'Not set'}`);
      console.log(`${chalk.gray('Expires:')} ${info.expires || 'Never'}`);
    } catch (error) {
      spinner.fail('Failed to fetch survey info');
      console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
      process.exit(1);
    }
  });