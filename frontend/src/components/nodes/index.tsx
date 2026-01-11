import { InputNode } from './InputNode';
import { OutputNode } from './OutputNode';
import { LLMNode } from './LLMNode';
import { TextNode } from './TextNode';
import { MathNode } from './MathNode';
import { ConditionalNode } from './ConditionalNode';
// Export factory function for creating node types
export const createNodeType = (config: any) => {
  // Implementation from earlier BaseNode factory
  return null; // Placeholder - actual implementation
};

// Export all node components
export const nodeTypes = {
  input: InputNode,
  output: OutputNode,
  llm: LLMNode,
  text: TextNode,
  math: MathNode,
  conditional: ConditionalNode,
  customInput: InputNode,
  customOutput: OutputNode,
};

// Export individual components
export {
  InputNode,
  OutputNode,
  LLMNode,
  TextNode,
  MathNode,
  ConditionalNode,
};