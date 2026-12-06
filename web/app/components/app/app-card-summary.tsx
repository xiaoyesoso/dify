'use client'

import type { AppPartial } from '@dify/contracts/api/console/apps/types.gen'
import type { ReactNode } from 'react'
import { cn } from '@langgenius/dify-ui/cn'
import { useTranslation } from 'react-i18next'
import AppIcon from '@/app/components/base/app-icon'
import { AppTypeIcon, AppTypeLabel } from './type-selector'

type AppCardSummaryProps = {
  app: Pick<
    AppPartial,
    'name' | 'mode' | 'icon' | 'icon_type' | 'icon_background' | 'icon_url' | 'description' | 'workflow'
  >
  nameId?: string
  descriptionId?: string
  typeLabel?: ReactNode
  children?: ReactNode
}

export default function AppCardSummary({
  app,
  nameId,
  descriptionId,
  typeLabel,
  children,
}: AppCardSummaryProps) {
  return (
    <>
      <div className="flex shrink-0 items-center gap-3 px-4 pt-4 pb-2">
        <div className="relative shrink-0">
          <AppIcon size="large" icon={app} />
          <AppTypeIcon
            type={app.mode}
            wrapperClassName="absolute -bottom-0.5 -end-0.5 size-4 shadow-sm"
            className="size-3"
          />
        </div>
        <div className="flex w-0 grow flex-col gap-1 py-px">
          <div className="flex items-center text-sm/5 font-semibold text-text-secondary">
            <div id={nameId} className="truncate">
              {app.name}
            </div>
          </div>
          <div className="flex items-center gap-1 system-2xs-medium-uppercase text-text-tertiary">
            <span className="truncate">{typeLabel ?? <AppTypeLabel type={app.mode} />}</span>
            {(app.mode === 'workflow' || app.mode === 'advanced-chat') && (
              <PublishStatusBadge workflow={app.workflow} />
            )}
          </div>
        </div>
        {children}
      </div>
      <div className="shrink-0 px-4 py-1 system-xs-regular text-text-tertiary">
        <div id={descriptionId} className="line-clamp-2 min-h-8">
          {app.description}
        </div>
      </div>
    </>
  )
}

function PublishStatusBadge({ workflow }: { workflow?: unknown }) {
  const { t } = useTranslation(['app'])
  const isPublished = Boolean(workflow)
  return (
    <span
      className={cn(
        'inline-flex items-center rounded px-1 py-0.5 text-[9px] font-medium leading-tight normal-case',
        isPublished
          ? 'bg-util-colors-green-green-50 text-util-colors-green-green-600'
          : 'bg-util-colors-orange-orange-50 text-util-colors-orange-orange-600',
      )}
    >
      {isPublished
        ? t(($) => $['studio.cardBadge.published'], { ns: 'app' }))
        : t(($) => $['studio.cardBadge.unpublished'], { ns: 'app' }))}
    </span>
  )
}
