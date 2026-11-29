import type { DocumentActionComponent, DocumentActionProps, SanityDocumentLike } from 'sanity'

type MapDocument = (document: SanityDocumentLike) => SanityDocumentLike

/**
 * Wraps Sanity's built-in duplicate action so the copy is changed before it is created (Sanity's
 * `DuplicateAction` takes a `mapDocument` prop). Keeps `action: 'duplicate'`, so
 * `disallowedActions` and customer `documentActions` hooks still recognise it.
 */
export function duplicateWithMap(
  duplicate: DocumentActionComponent,
  mapDocument: MapDocument,
): DocumentActionComponent {
  const Duplicate = duplicate as (
    props: DocumentActionProps & { mapDocument?: MapDocument },
  ) => ReturnType<DocumentActionComponent>
  const action: DocumentActionComponent = (props) => Duplicate({ ...props, mapDocument })
  action.action = 'duplicate'
  action.displayName = 'DuplicateWithMap'
  return action
}
