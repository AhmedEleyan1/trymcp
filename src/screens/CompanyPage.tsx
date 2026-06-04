import React from 'react';
import { LeftNav, Header, BackButton, DetailsCard, TeaserCard, Buttons, Badge } from '../components';

export const CompanyPage: React.FC = () => {
  return (
    <div className="flex h-screen bg-white text-neutral-900 overflow-hidden font-text">
      {/* 1. Left Nav Sidebar */}
      <LeftNav activeTab="my hotel" />

      {/* 2. Main content container */}
      <div className="flex-1 flex flex-col overflow-hidden h-full">
        {/* Header */}
        <Header hotelName="Strömstad Spa & Resort" />

        {/* Scrollable page body */}
        <main className="flex-1 overflow-y-auto p-lg flex flex-col gap-lg max-w-5xl w-full mx-auto">
          {/* Back button */}
          <div className="self-start">
            <BackButton label="Back to Companies & Rates" onClick={() => window.history.back()} />
          </div>

          {/* Company Title Header */}
          <div className="flex items-center justify-between mt-xs border-b border-warm-gray-2 pb-sm">
            <h2 className="text-heading-xl font-bold text-neutral-900 m-0">Hotelldrift Quadrum AS</h2>
            <button className="p-xs text-xl hover:bg-warm-gray-1 rounded-full text-neutral-600 transition-colors">
              ⋮
            </button>
          </div>

          {/* Modified 3-Column Details Card */}
          <DetailsCard>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-md md:gap-lg">
              {/* Column 1: Core Company Data */}
              <div className="flex flex-col gap-sm border-r border-warm-gray-2 pr-md md:pr-lg last:border-0">
                <div className="flex flex-col">
                  <span className="text-paragraph-xs text-neutral-600 font-semibold">Name</span>
                  <span className="text-paragraph-sm font-bold text-neutral-900">Hotelldrift Quadrum AS</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-paragraph-xs text-neutral-600 font-semibold">Customer ID</span>
                  <span className="text-paragraph-sm font-bold text-neutral-900">70194837</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-paragraph-xs text-neutral-600 font-semibold">National Reg. No.</span>
                  <span className="text-paragraph-sm font-bold text-neutral-900">996340333</span>
                </div>
              </div>

              {/* Column 2: Operations and Terms */}
              <div className="flex flex-col gap-sm border-r border-warm-gray-2 pr-md md:pr-lg last:border-0">
                <div className="flex flex-col">
                  <span className="text-paragraph-xs text-neutral-600 font-semibold">Invoicable</span>
                  <span className="text-paragraph-sm font-bold text-neutral-900">True</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-paragraph-xs text-neutral-600 font-semibold">Payment terms</span>
                  <span className="text-paragraph-sm font-bold text-neutral-900">30 days</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-paragraph-xs text-neutral-600 font-semibold">Synced to operational systems</span>
                  <span className="text-paragraph-sm font-bold text-neutral-900 text-success font-semibold">True</span>
                </div>
              </div>

              {/* Column 3: Credit Info */}
              <div className="flex flex-col gap-sm last:border-0">
                <div className="flex flex-col items-start gap-xs">
                  <span className="text-paragraph-xs text-neutral-600 font-semibold">Credit rating</span>
                  <Badge size="sm" state="default" label="Credit OK" />
                </div>
                <div className="flex flex-col items-start gap-xs">
                  <span className="text-paragraph-xs text-neutral-600 font-semibold">Credit rating last checked</span>
                  <div className="flex items-center gap-sm">
                    <span className="text-paragraph-sm font-bold text-neutral-900">10.04.2024</span>
                    <Buttons type="secondary" size="small" label="Update" />
                  </div>
                </div>
              </div>
            </div>
          </DetailsCard>

          {/* Contracts Section */}
          <section className="flex flex-col gap-sm">
            <h3 className="text-heading-sm font-bold text-neutral-900 m-0 text-left">Contracts</h3>
            <div className="flex flex-col gap-sm">
              <TeaserCard 
                title="1108119 Strawberry Hospitality Group AS"
                agreementType="Framework agreement"
                duration="01.01.2024 - 31.12.2024"
                owner="Account contract owner"
                status="Active"
              />
              <TeaserCard 
                title="1102585 Strawberry Holding AS"
                agreementType="Framework agreement"
                duration="01.01.2024 - 31.12.2024"
                owner="Account contract owner"
                status="Active"
              />
            </div>
          </section>

          {/* Footer Back/Next Buttons */}
          <footer className="flex items-center justify-between border-t border-warm-gray-2 pt-md mt-md">
            <Buttons type="secondary" size="medium" label="Back" onClick={() => window.history.back()} />
            <Buttons type="primary" size="medium" label="Next" onClick={() => alert('Proceeding to next page...')} />
          </footer>
        </main>
      </div>
    </div>
  );
};
