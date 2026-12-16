import { SITE_CONFIG } from '@/data/config';
import { formatCLP, MENU_CATEGORIES, MENU_ITEMS } from '@/data/menu';

export function PrintableMenu() {
  return (
    <div className="hidden print-only p-8 text-[#151A17]">
      <div className="flex items-center justify-between pb-6">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight uppercase">
            {SITE_CONFIG.brandName}
          </p>
          <p className="text-xs uppercase tracking-[0.2em] text-[#5C635D]">
            {SITE_CONFIG.tagline}
          </p>
        </div>
        <div className="text-right text-xs text-[#5C635D]">
          <p className="font-semibold text-[#151A17]">{SITE_CONFIG.shortAddress}</p>
          <p>
            {SITE_CONFIG.phoneDisplay} · {SITE_CONFIG.instagramHandle}
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-8">
        {MENU_CATEGORIES.map((category) => {
          const catItems = MENU_ITEMS.filter((i) => i.category === category.id);
          return (
            <section key={category.id}>
              <h2 className="font-display text-xl font-semibold uppercase tracking-[0.12em] text-[#132C1F]">
                {category.label}
              </h2>
              <p className="text-xs text-[#5C635D]">{category.shortNote}</p>
              <div className="mt-3 grid grid-cols-2 gap-x-8 gap-y-3">
                {catItems.map((item) => (
                  <div key={item.id} className="pb-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold">{item.name}</h3>
                      {item.price !== undefined ? (
                        <span className="shrink-0 text-xs font-semibold tabular-nums">
                          {formatCLP(item.price)}
                          {item.glassPrice !== undefined
                            ? ` / Copa ${formatCLP(item.glassPrice)}`
                            : ''}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-0.5 text-xs text-[#5C635D]">{item.description}</p>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <p className="mt-8 text-xs text-[#5C635D]">{SITE_CONFIG.menuClosing.note}</p>
    </div>
  );
}
