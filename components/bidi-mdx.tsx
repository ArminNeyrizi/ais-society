import { createElement, type ElementType, type HTMLAttributes, type ReactNode } from 'react';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import { isolateInline, nodeText } from '@/components/bidi-text';
import { textDirection } from '@/lib/bidi';

// Preserve Fumadocs' default implementations (anchors, links, tables, styling) when present.
const defaults = defaultMdxComponents as unknown as Record<string, ElementType>;
type Props = HTMLAttributes<HTMLElement> & { children?: ReactNode };
function directed(tag: string, inline = false) {
  const Component = defaults[tag] ?? tag;
  return function DirectedComponent({ children, ...props }: Props) {
    const text = nodeText(children);
    const inferred = text.trim() ? textDirection(text) : {};
    return createElement(Component, {
      ...inferred, ...props, 'data-ais-bidi': inline ? 'inline' : 'block',
    }, isolateInline(children));
  };
}
export const bidiMdxComponents = {
  ...defaultMdxComponents,
  p: directed('p'), blockquote: directed('blockquote'),
  h1: directed('h1'), h2: directed('h2'), h3: directed('h3'), h4: directed('h4'), h5: directed('h5'), h6: directed('h6'),
  li: directed('li'), th: directed('th'), td: directed('td'),
  a: directed('a', true), strong: directed('strong', true), em: directed('em', true),
};
