import { createAgent } from '@flue/runtime';

export default createAgent(() => ({
	model: 'google/gemini-3.1-flash',
	instructions: 'Tell a funny "hello world" engineering joke.',
}));