import { cssVars, semanticCssVars } from './css-vars'
import { primitiveTokens, semanticTokens } from './tokens'

function declarations<Key extends string>(
  values: Readonly<Record<Key, string | number>>,
  names: Readonly<Record<Key, `--${string}`>>,
): string[] {
  return (Object.keys(values) as Key[]).map((key) => `  ${names[key]}: ${values[key]};`)
}

export const stylesheet = [
  '/* Generated from the Zodiacs tokens. */',
  ':root {',
  ...declarations(primitiveTokens.accent, cssVars.accent),
  ...declarations(primitiveTokens.neutral, cssVars.neutral),
  ...declarations(primitiveTokens.core, cssVars.core),
  ...declarations(primitiveTokens.spacing, cssVars.spacing),
  ...declarations(primitiveTokens.radius, cssVars.radius),
  ...declarations(semanticTokens, semanticCssVars),
  '}',
  '',
].join('\n')
