'use client'

import type { AppListUrlQuery } from './query-params'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectTrigger,
  SelectValue,
} from '@langgenius/dify-ui/select'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

type PublishStatusValue = AppListUrlQuery['published']

type AppPublishStatusFilterProps = {
  value: PublishStatusValue
  onValueChange: (value: PublishStatusValue) => void
}

const PUBLISH_STATUS_VALUES = ['all', 'published', 'unpublished'] as const

export function AppPublishStatusFilter({ value, onValueChange }: AppPublishStatusFilterProps) {
  const { t } = useTranslation(['app'])

  const options = useMemo(() => {
    const labels: Record<PublishStatusValue, string> = {
      all: t(($) => $['studio.filters.publishStatus.all'], { ns: 'app' }),
      published: t(($) => $['studio.filters.publishStatus.published'], { ns: 'app' }),
      unpublished: t(($) => $['studio.filters.publishStatus.unpublished'], { ns: 'app' }),
    }
    return PUBLISH_STATUS_VALUES.map((status) => ({
      value: status,
      label: labels[status],
    }))
  }, [t])

  const isFiltered = value !== 'all'
  const filterLabel = t(($) => $['studio.filters.publishStatus.label'], { ns: 'app' })

  return (
    <Select<PublishStatusValue>
      items={options}
      value={value}
      onValueChange={(nextValue) => {
        if (nextValue !== null) onValueChange(nextValue)
      }}
    >
      <SelectTrigger aria-label={filterLabel} className="w-auto">
        <SelectValue className="text-text-tertiary">
          {isFiltered ? undefined : filterLabel}
        </SelectValue>
      </SelectTrigger>
      <SelectContent className="w-40">
        {options.map((option) => (
          <SelectItem<PublishStatusValue> key={option.value} value={option.value}>
            <SelectItemText>{option.label}</SelectItemText>
            <SelectItemIndicator />
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
