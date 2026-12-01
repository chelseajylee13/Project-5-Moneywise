import type { AssessmentQuestion, ResponseOption } from "../../domain/assessment/types";

export const standardResponseOptions = [
  { label: "Strongly disagree", value: -2 },
  { label: "Disagree", value: -1 },
  { label: "Not sure", value: 0 },
  { label: "Agree", value: 1 },
  { label: "Strongly agree", value: 2 },
] as const satisfies readonly ResponseOption[];

const se3Options = [
  { label: "Skip the trip and rebuild my savings.", value: -2 },
  { label: "Choose a cheaper plan to keep more savings.", value: -1 },
  { label: "Look at the cost and decide based on what feels manageable.", value: 0 },
  { label: "Keep most of the trip plans, but cut a few extras.", value: 1 },
  { label: "Go as planned. The experience is worth using some savings.", value: 2 },
] as const satisfies readonly ResponseOption[];

const se4Options = [
  { label: "Save the extra money for later.", value: -2 },
  { label: "Join only if I can find a lower-cost option.", value: -1 },
  { label: "Spend some of the extra money on the activity.", value: 1 },
  { label: "Go for it and enjoy the experience.", value: 2 },
] as const satisfies readonly ResponseOption[];

const se5Options = [
  { label: "Skip it and keep saving.", value: -2 },
  { label: "Look for a cheaper ticket or another way to enjoy it.", value: -1 },
  { label: "Buy a ticket if I can adjust my savings for the month.", value: 1 },
  { label: "Buy the ticket. This is an experience I'd really value.", value: 2 },
] as const satisfies readonly ResponseOption[];

const ai3Options = [
  { label: "Compare the total costs and details before deciding.", value: -2 },
  { label: "Check a few important features and prices.", value: -1 },
  { label: "Use a mix of quick research and personal preference.", value: 0 },
  { label: "Go with the one that seems like the better fit.", value: 1 },
  { label: "Choose the one that feels right without digging into every detail.", value: 2 },
] as const satisfies readonly ResponseOption[];

const ai4Options = [
  { label: "Compare reviews, features, and prices carefully.", value: -2 },
  { label: "Focus on the few details that matter most to me.", value: -1 },
  { label: "Read a couple of reviews, then go with my preference.", value: 1 },
  { label: "Pick the one I feel most excited about.", value: 2 },
] as const satisfies readonly ResponseOption[];

const ai5Options = [
  { label: "Compare the pay, hours, commute, and other practical details.", value: -2 },
  { label: "List the biggest pros and cons before choosing.", value: -1 },
  { label: "Think through the main differences, then trust my instinct.", value: 1 },
  { label: "Choose the one that feels like the better fit for me.", value: 2 },
] as const satisfies readonly ResponseOption[];

const pf3Options = [
  { label: "Stick to what I originally planned to spend.", value: -2 },
  { label: "Suggest something closer to my original budget.", value: -1 },
  { label: "Check my budget and decide whether to adjust.", value: 0 },
  { label: "Change my spending plans to make it work.", value: 1 },
  { label: "Go with the new plan if it sounds fun and I can afford it.", value: 2 },
] as const satisfies readonly ResponseOption[];

const pf4Options = [
  { label: "Put it toward a savings goal I already have.", value: -2 },
  { label: "Split it according to my usual saving and spending plan.", value: -1 },
  { label: "Decide what to do based on what I want or need right now.", value: 1 },
  { label: "Keep it available for whatever comes up next.", value: 2 },
] as const satisfies readonly ResponseOption[];

const pf5Options = [
  { label: "Stay within my original budget, even if that means declining.", value: -2 },
  { label: "Find a way to celebrate without changing my budget much.", value: -1 },
  { label: "Move some money around to make room for dinner.", value: 1 },
  { label: "Adjust my plans for the month and enjoy the occasion.", value: 2 },
] as const satisfies readonly ResponseOption[];

const co3Options = [
  { label: "Stick with my current bank unless I really need a change.", value: -2 },
  { label: "Wait to see if the app proves useful and trustworthy.", value: -1 },
  { label: "Compare the new app with what I already use.", value: 0 },
  { label: "Research it and consider trying it if the benefits look worthwhile.", value: 1 },
  { label: "Try it with a small amount once I've checked that it's legitimate.", value: 2 },
] as const satisfies readonly ResponseOption[];

const co4Options = [
  { label: "Keep using the method I already know works.", value: -2 },
  { label: "Learn about the new method, but stick with mine for now.", value: -1 },
  { label: "Test one part of it to see whether it's useful.", value: 1 },
  { label: "Give the new method a try if it seems promising.", value: 2 },
] as const satisfies readonly ResponseOption[];

const co5Options = [
  { label: "Keep my current setup rather than change something that's working.", value: -2 },
  { label: "Wait until the feature has a track record before considering it.", value: -1 },
  { label: "Compare the new feature with my current setup and test it if useful.", value: 1 },
  { label: "Explore the feature early, after checking its terms and any risks.", value: 2 },
] as const satisfies readonly ResponseOption[];

// The order interleaves dimensions across two agreement and three scenario rounds.
export const assessmentQuestions = [
  {
    id: "SE1",
    text: "I'd rather have extra money saved than spend it on something fun right away.",
    format: "agreement",
    scoringMode: "agreement",
    dimension: "SE",
    directionalKey: "S",
    reverse: true,
    anchor: false,
    responseOptions: standardResponseOptions,
  },
  {
    id: "AI1",
    text: "Before spending money on something important, I like to compare prices and options.",
    format: "agreement",
    scoringMode: "agreement",
    dimension: "AI",
    directionalKey: "A",
    reverse: true,
    anchor: false,
    responseOptions: standardResponseOptions,
  },
  {
    id: "PF1",
    text: "I like knowing ahead of time how much money I can spend and save.",
    format: "agreement",
    scoringMode: "agreement",
    dimension: "PF",
    directionalKey: "P",
    reverse: true,
    anchor: false,
    responseOptions: standardResponseOptions,
  },
  {
    id: "CO1",
    text: "When something new could help me manage or grow my money, I'd rather wait and see how it works for others first.",
    format: "agreement",
    scoringMode: "agreement",
    dimension: "CO",
    directionalKey: "C",
    reverse: true,
    anchor: false,
    responseOptions: standardResponseOptions,
  },
  {
    id: "SE2",
    text: "I'd be willing to save a little less for a month if it meant making a great memory.",
    format: "agreement",
    scoringMode: "agreement",
    dimension: "SE",
    directionalKey: "E",
    reverse: false,
    anchor: false,
    responseOptions: standardResponseOptions,
  },
  {
    id: "AI2",
    text: "When making a money decision, I sometimes trust my gut more than the numbers.",
    format: "agreement",
    scoringMode: "agreement",
    dimension: "AI",
    directionalKey: "I",
    reverse: false,
    anchor: false,
    responseOptions: standardResponseOptions,
  },
  {
    id: "PF2",
    text: "Even when I have a spending plan, I like having the freedom to change it.",
    format: "agreement",
    scoringMode: "agreement",
    dimension: "PF",
    directionalKey: "F",
    reverse: false,
    anchor: false,
    responseOptions: standardResponseOptions,
  },
  {
    id: "CO2",
    text: "I'm open to trying a new way to save or manage money if I see a benefit.",
    format: "agreement",
    scoringMode: "agreement",
    dimension: "CO",
    directionalKey: "O",
    reverse: false,
    anchor: false,
    responseOptions: standardResponseOptions,
  },
  {
    id: "SE3",
    text: "You saved up for a weekend with friends, but an unexpected expense just came up. You can still afford to go, but you'd have less money left over. What would you do?",
    format: "scenario",
    scoringMode: "direct",
    dimension: "SE",
    directionalKey: "E",
    reverse: false,
    anchor: false,
    responseOptions: se3Options,
  },
  {
    id: "AI3",
    text: "You're picking a new phone plan. Two options seem good, but they have different prices and perks. How would you choose?",
    format: "scenario",
    scoringMode: "direct",
    dimension: "AI",
    directionalKey: "I",
    reverse: false,
    anchor: false,
    responseOptions: ai3Options,
  },
  {
    id: "PF3",
    text: "Your friends change plans at the last minute, and the new activity costs more than you expected. What would you do?",
    format: "scenario",
    scoringMode: "direct",
    dimension: "PF",
    directionalKey: "F",
    reverse: false,
    anchor: false,
    responseOptions: pf3Options,
  },
  {
    id: "CO3",
    text: "You hear about a new savings app that offers a feature your current bank doesn't have. What would you do?",
    format: "scenario",
    scoringMode: "direct",
    dimension: "CO",
    directionalKey: "O",
    reverse: false,
    anchor: false,
    responseOptions: co3Options,
  },
  {
    id: "SE4",
    text: "You're on a trip with friends. You've paid for everything important, and you have some extra money. Your friends suggest an activity that sounds really fun. What would you do?",
    format: "scenario",
    scoringMode: "direct",
    dimension: "SE",
    directionalKey: "E",
    reverse: false,
    anchor: true,
    responseOptions: se4Options,
  },
  {
    id: "AI4",
    text: "You've been thinking about buying a new pair of headphones. The reviews are mixed, but you really like one pair. How would you decide?",
    format: "scenario",
    scoringMode: "direct",
    dimension: "AI",
    directionalKey: "I",
    reverse: false,
    anchor: true,
    responseOptions: ai4Options,
  },
  {
    id: "PF4",
    text: "You unexpectedly receive $100. Your regular expenses are covered, and you don't need the money for anything urgent. What would you do?",
    format: "scenario",
    scoringMode: "direct",
    dimension: "PF",
    directionalKey: "F",
    reverse: false,
    anchor: true,
    responseOptions: pf4Options,
  },
  {
    id: "CO4",
    text: "A friend shows you a different way to organize your money. Your current system works fine. What would you do?",
    format: "scenario",
    scoringMode: "direct",
    dimension: "CO",
    directionalKey: "O",
    reverse: false,
    anchor: true,
    responseOptions: co4Options,
  },
  {
    id: "SE5",
    text: "An artist you love announces a concert. Tickets are affordable, but buying one would slow down your savings goal. What would you do?",
    format: "scenario",
    scoringMode: "direct",
    dimension: "SE",
    directionalKey: "E",
    reverse: false,
    anchor: false,
    responseOptions: se5Options,
  },
  {
    id: "AI5",
    text: "You're choosing between two part-time jobs. One pays a little more, but the other seems more enjoyable. How would you decide?",
    format: "scenario",
    scoringMode: "direct",
    dimension: "AI",
    directionalKey: "I",
    reverse: false,
    anchor: false,
    responseOptions: ai5Options,
  },
  {
    id: "PF5",
    text: "You set a monthly budget for going out, but a friend invites you to a last-minute birthday dinner. What would you do?",
    format: "scenario",
    scoringMode: "direct",
    dimension: "PF",
    directionalKey: "F",
    reverse: false,
    anchor: false,
    responseOptions: pf5Options,
  },
  {
    id: "CO5",
    text: "Your bank adds a feature that can automatically move money to savings after each payday. Your current manual routine is working fine. What would you do?",
    format: "scenario",
    scoringMode: "direct",
    dimension: "CO",
    directionalKey: "O",
    reverse: false,
    anchor: false,
    responseOptions: co5Options,
  },
] as const satisfies readonly AssessmentQuestion[];
