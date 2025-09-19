import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-communities-based-on-user-activity.ts';
import '@/ai/flows/moderate-comments-for-toxicity.ts';