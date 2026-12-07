import type { WysiwygBlock } from '../index'
import type { SanitizedHtml } from '../types'
import { expectTypeOf, it } from 'vitest'

type RendererProps = Parameters<typeof WysiwygBlock>[0]

it('requires sanitized content and disallows render-time overrides', () => {
  expectTypeOf<RendererProps['content']>().toEqualTypeOf<SanitizedHtml>()
  expectTypeOf<string>().not.toExtend<RendererProps['content']>()
  expectTypeOf<RendererProps>().not.toHaveProperty('allowedTags')
  expectTypeOf<RendererProps>().not.toHaveProperty('dangerouslySetInnerHTML')
})
