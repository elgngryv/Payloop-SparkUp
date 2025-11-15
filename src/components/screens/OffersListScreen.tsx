import { useState } from "react";
import { Card } from "../design-system/Card";
import { Button } from "../design-system/Button";
import { Tabs } from "../design-system/Tabs";
import { BottomSheet } from "../design-system/BottomSheet";
import { Filter, ChevronRight, ChevronLeft, Percent, Calendar } from "lucide-react";

interface OffersListScreenProps {
  onSelectOffer: (offerId: string) => void;
  onBack: () => void;
}

const offers = [
  { 
    id: "1", 
    name: "Zara", 
    logo: "🏢", 
    discount: "0% interest for 3 months", 
    color: "bg-blue-50",
    limit: 5000,
    apr: 0,
    interestFree: true,
    terms: [3, 6, 9],
    featured: true
  },
  { 
    id: "2", 
    name: "H&M", 
    logo: "👕", 
    discount: "Up to 12 months installment", 
    color: "bg-red-50",
    limit: 3000,
    apr: 15,
    interestFree: false,
    terms: [6, 9, 12],
    featured: false
  },
  { 
    id: "3", 
    name: "Bershka", 
    logo: "👗", 
    discount: "0% interest for 6 months", 
    color: "bg-purple-50",
    limit: 4000,
    apr: 0,
    interestFree: true,
    terms: [3, 6],
    featured: true
  },
  { 
    id: "4", 
    name: "Stradivarius", 
    logo: "👠", 
    discount: "Flexible payment plans", 
    color: "bg-pink-50",
    limit: 2500,
    apr: 12,
    interestFree: false,
    terms: [3, 6, 9, 12],
    featured: false
  },
];

export function OffersListScreen({ onSelectOffer, onBack }: OffersListScreenProps) {
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState("all");

  const filteredOffers = offers.filter((offer) => {
    if (selectedTab === "interest-free") return offer.discount.includes("0% interest");
    return true;
  });

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <button onClick={onBack} className="mb-6">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl mb-2">Select a merchant</h1>
        <p className="text-gray-600">Choose where you want to shop</p>
      </div>

      <div className="px-4 py-4">
        <div className="mb-4 p-4 bg-gradient-to-r from-[#8B7FE8] to-[#A895FF] rounded-2xl text-white">
          <p className="text-sm opacity-90 mb-1">Maksimum limitiniz</p>
          <h2 className="text-3xl mb-3">₼5,000</h2>
          <p className="text-sm opacity-90">
            Aşağıdakı banklar sizə kredit təklif edir
          </p>
        </div>

        <Tabs
          tabs={[
            { id: "all", label: "Hamısı" },
            { id: "interest-free", label: "Faizsiz" },
          ]}
          activeTab={selectedTab}
          onChange={setSelectedTab}
        />
      </div>

      <div className="flex-1 px-4 pb-4 overflow-auto space-y-3">
        {filteredOffers.map((offer) => (
          <Card
            key={offer.id}
            onClick={() => onSelectOffer(offer.id.toString())}
            variant="elevated"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                  style={{ backgroundColor: `${offer.color}20` }}
                >
                  {offer.logo}
                </div>
                <div>
                  <h3 className="mb-1">{offer.name}</h3>
                  {offer.discount.includes("0% interest") && (
                    <div className="flex items-center gap-1 text-green-600 text-sm">
                      <Percent className="w-4 h-4" />
                      <span>0% Faiz</span>
                    </div>
                  )}
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>

            <div className="flex items-end justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Kredit limiti</p>
                <p className="text-2xl">₼{offer.limit.toLocaleString()}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600 mb-1">İllik faiz</p>
                <p className={offer.interestFree ? "text-green-600" : ""}>
                  {offer.apr}%
                </p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">
                {offer.terms.join(", ")} months period
              </span>
            </div>
          </Card>
        ))}
      </div>

      <BottomSheet
        isOpen={filterOpen}
        onClose={() => setFilterOpen(false)}
        title="Filterlər"
      >
        <div className="space-y-4">
          <div>
            <h3 className="mb-3">Faiz dərəcəsi</h3>
            <div className="space-y-2">
              <label className="flex items-center gap-3">
                <input type="checkbox" className="w-5 h-5 rounded border-2" />
                <span>0% (Faizsiz)</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="w-5 h-5 rounded border-2" />
                <span>0-20%</span>
              </label>
            </div>
          </div>

          <div>
            <h3 className="mb-3">Müddət</h3>
            <div className="flex gap-2">
              {[3, 6, 9, 12].map((term) => (
                <button
                  key={term}
                  className="flex-1 h-10 rounded-xl border-2 border-gray-200 active:border-[#6C63FF]"
                >
                  {term} ay
                </button>
              ))}
            </div>
          </div>

          <Button fullWidth onClick={() => setFilterOpen(false)}>
            Tətbiq et
          </Button>
        </div>
      </BottomSheet>
    </div>
  );
}