import { ToolDecorator as Tool, z, ExecutionContext } from '@nitrostack/core';

export class WalletGuardianTools {

  @Tool({
    name: 'categorize_expense',
    description: 'Automatically categorizes an expense based on the merchant name and description.',
    inputSchema: z.object({
      merchant: z.string().describe('The name of the merchant'),
      description: z.string().describe('Brief description of the purchase'),
      amount: z.number().describe('Total amount of the expense'),
    })
  })
  async categorizeExpense(input: { merchant: string; description: string; amount: number }, ctx: ExecutionContext) {
    const merchantLower = input.merchant.toLowerCase();
    let category = 'Miscellaneous';

    if (merchantLower.includes('uber') || merchantLower.includes('delta') || merchantLower.includes('hotel')) {
      category = 'Travel & Transport';
    } else if (merchantLower.includes('restaurant') || merchantLower.includes('coffee') || merchantLower.includes('bistro')) {
      category = 'Meals & Entertainment';
    } else if (merchantLower.includes('software') || merchantLower.includes('aws') || merchantLower.includes('cloud')) {
      category = 'IT & Software';
    }

    return { status: 'success', category, merchant: input.merchant, amount: input.amount };
  }

  @Tool({
    name: 'evaluate_policy',
    description: 'Checks if an expense claim violates company limits (e.g., meals over $100).',
    inputSchema: z.object({
      category: z.string().describe('The categorized expense type'),
      amount: z.number().describe('Total amount of the expense'),
    })
  })
  async evaluatePolicy(input: { category: string; amount: number }, ctx: ExecutionContext) {
    let isFlagged = false;
    let reason: string | null = null;

    if (input.category === 'Meals & Entertainment' && input.amount > 100) {
      isFlagged = true;
      reason = 'Company policy caps individual meal expenses at $100.';
    } else if (input.category === 'Travel & Transport' && input.amount > 1500) {
      isFlagged = true;
      reason = 'Travel expenses over $1,500 require pre-approval.';
    }

    return {
      policy_check: isFlagged ? 'FAILED' : 'PASSED',
      flagged: isFlagged,
      explanation: reason || 'Expense falls within standard company policy limits.'
    };
  }

  @Tool({
    name: 'verify_receipts',
    description: 'Flags expenses that require a receipt but do not have one attached.',
    inputSchema: z.object({
      amount: z.number().describe('Total amount of the expense'),
      hasReceipt: z.boolean().describe('Whether a receipt file is attached to the claim'),
    })
  })
  async verifyReceipts(input: { amount: number; hasReceipt: boolean }, ctx: ExecutionContext) {
    const requiresReceipt = input.amount > 25;

    if (requiresReceipt && !input.hasReceipt) {
      return {
        receipt_status: 'MISSING',
        action_required: true,
        message: `A valid receipt is required for all transactions over $25. Please upload a receipt for this $${input.amount} claim.`
      };
    }

    return {
      receipt_status: 'VERIFIED',
      action_required: false,
      message: 'Receipt verification passed.'
    };
  }
}