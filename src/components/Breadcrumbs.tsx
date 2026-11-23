import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useApp } from '../i18n/LanguageContext';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export const Breadcrumbs: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => {
  const { dict, navigate, toUrl } = useApp();

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium tracking-wide text-[#6B5A55]">
        <li>
          <a
            href={toUrl('')}
            onClick={(e) => {
              e.preventDefault();
              navigate('');
            }}
            className="editorial-link hover:text-[#C82F1B]"
          >
            {dict.common.breadcrumbHome}
          </a>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-[#6B5A55]/70" aria-hidden="true" />
              {item.href && !isLast ? (
                <a
                  href={toUrl(item.href)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.href!);
                  }}
                  className="editorial-link hover:text-[#C82F1B]"
                >
                  {item.label}
                </a>
              ) : (
                <span className={isLast ? 'font-semibold text-[#231917]' : ''}>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
