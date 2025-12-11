import React from "react";

type Props = {
  title: string;
  description: string;
  icon?: React.ReactNode;
};

export default function FeatureCard({ title, description, icon }: Props) {
  return (
    <article className="bg-white p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-150">
      <div className="flex gap-4 items-start">
        <div className="w-12 h-12 rounded-md bg-gray-100 flex items-center justify-center" aria-hidden>
          {icon ?? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M12 2v6" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>}
        </div>

        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="mt-2 text-sm text-gray-600">{description}</p>
        </div>
      </div>
    </article>
  );
}
