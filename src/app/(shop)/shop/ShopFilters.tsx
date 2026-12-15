'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import type { FilterState } from './ShopClient'
import { SHOP_CATEGORIES } from '@/constants/shopCategories'

interface Props {
  filters: FilterState
  onChange: (f: FilterState) => void
  totalCount: number
  // ✅ NEW — on /flash-sale every product shown is already on sale, so the
  // "On Sale Only" checkbox is redundant (and confusing if someone unchecks
  // it expecting to see non-sale items). Hide it there.
  hideOnSaleFilter?: boolean
}

// ক্যাটাগরি আসে একটাই জায়গা থেকে (shopCategories.ts)। আগে এখানে হাতে
// লেখা count ছিল (3, 2, 2…) যা আসল প্রোডাক্টের সাথে মিলত না — তাই বাদ।
const CATEGORIES = SHOP_CATEGORIES.map((c) => c.label)

// ✅ FIX: আগে ৳999 দুই রেঞ্জেই পড়ত (max 999 আর min 999)। এখন কোনো ওভারল্যাপ নেই।
const PRICE_RANGES = [
  { label: 'Under ৳1,000', min: null, max: 999 },
  { label: '৳1,000 – ৳1,499', min: 1000, max: 1499 },
  { label: '৳1,500 – ৳1,999', min: 1500, max: 1999 },
  { label: '৳2,000 & Above', min: 2000, max: null },
]

function FilterSection({
  title,
  children,
  defaultOpen = true,
}: {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  return (
    <div className="shop-filter-section">
      {/* ✅ FIX: type="button" + suppressHydrationWarning
          Browser extensions inject fdprocessedid into buttons,
          causing SSR/client mismatch on Chrome & Firefox */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="shop-filter-section-header"
        suppressHydrationWarning
      >
        <span className="shop-filter-section-title">{title}</span>
        {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {isOpen && <div className="shop-filter-section-body">{children}</div>}
    </div>
  )
}

export default function ShopFilters({ filters, onChange }: Props) {
  // ✅ FIX: single-select category, matching ShopClient's URL/API which
  // only supports one active category (`?category=slug`). Previously this
  // pushed into an array, so selecting a 2nd category made
  // `categories.length !== 1`, which silently dropped the filter from the
  // URL entirely — showing all products with no checkbox/pill highlighted.
  const toggleCategory = (cat: string) => {
    const has = filters.categories.includes(cat)
    onChange({
      ...filters,
      categories: has ? [] : [cat],
    })
  }

  const setPriceRange = (min: number | null, max: number | null) => {
    const alreadySet = filters.priceMin === min && filters.priceMax === max
    onChange({
      ...filters,
      priceMin: alreadySet ? null : min,
      priceMax: alreadySet ? null : max,
    })
  }

  return (
    <div className="shop-filters">
      {/* Category */}
      <FilterSection title="Category">
        <div className="shop-filter-list">
          {CATEGORIES.map((label) => (
            <label key={label} className="shop-filter-checkbox">
              <input
                type="checkbox"
                checked={filters.categories.includes(label)}
                onChange={() => toggleCategory(label)}
                className="shop-filter-check-input"
                suppressHydrationWarning
              />
              <span className="shop-filter-check-label">{label}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Range">
        <div className="shop-filter-list">
          {PRICE_RANGES.map(({ label, min, max }) => (
            <label key={label} className="shop-filter-checkbox">
              <input
                type="radio"
                name="price"
                checked={filters.priceMin === min && filters.priceMax === max}
                onChange={() => setPriceRange(min, max)}
                className="shop-filter-check-input"
                suppressHydrationWarning
              />
              <span className="shop-filter-check-label">{label}</span>
            </label>
          ))}
        </div>

        {/* Custom Range */}
        <div className="shop-price-inputs">
          <input
            type="number"
            placeholder="Min ৳"
            value={filters.priceMin ?? ''}
            onChange={(e) =>
              onChange({
                ...filters,
                priceMin: e.target.value ? Number(e.target.value) : null,
              })
            }
            className="shop-price-input"
            suppressHydrationWarning
          />
          <span className="shop-price-dash">—</span>
          <input
            type="number"
            placeholder="Max ৳"
            value={filters.priceMax ?? ''}
            onChange={(e) =>
              onChange({
                ...filters,
                priceMax: e.target.value ? Number(e.target.value) : null,
              })
            }
            className="shop-price-input"
            suppressHydrationWarning
          />
        </div>
      </FilterSection>
    </div>
  )
}
