import PageHeader from '../components/PageHeader.jsx';
import Pricing from '../components/Pricing.jsx';

/** Pricing: one-time setups vs monthly care plans, no hidden charges. */
export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Choose Your Plan"
        lede="One-time setup ₹2,500 se shuru with ₹0 monthly hosting — ya ongoing care ke liye monthly retainer. Sab kuch upfront, koi hidden charge nahi."
      />
      <Pricing />
    </>
  );
}
