import { createElement, Fragment, isValidElement, type ReactNode } from 'react';
import { splitBidiText, textDirection } from '@/lib/bidi';

export function nodeText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join('');
  if (isValidElement<{ children?: ReactNode }>(node)) return nodeText(node.props.children);
  return '';
}

export function BidiRuns({ children }: { children: string }) {
  return <>{splitBidiText(children).map((part,i) => part.latin
    ? <bdi dir="ltr" lang="en" key={i}>{part.value}</bdi>
    : part.value)}</>;
}

export function isolateInline(node: ReactNode): ReactNode {
  if (typeof node === 'string') return <BidiRuns>{node}</BidiRuns>;
  if (Array.isArray(node)) return node.map((child,i) => <Fragment key={i}>{isolateInline(child)}</Fragment>);
  return node;
}

type Tag = 'p' | 'span' | 'small' | 'strong' | 'h1' | 'h2' | 'h3' | 'h4' | 'li' | 'td' | 'th' | 'div';
export function BidiText({ as = 'span', children, className }: { as?: Tag; children: string; className?: string }) {
  return createElement(as, { ...textDirection(children), className, 'data-ais-bidi': 'block' }, <BidiRuns>{children}</BidiRuns>);
}
