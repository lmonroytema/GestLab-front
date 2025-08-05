import CampaignList from '@/components/campaigns/CampaignList';

export default function CampaignsPage() {
  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CampaignList />
      </div>
    </div>
  );
}