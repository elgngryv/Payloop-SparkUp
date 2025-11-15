import { Badge } from "./ui/badge";
import { Card } from "./ui/card";

interface BankCardProps {
  bankName: string;
  logo?: string;
  limit: string;
  apr?: string;
  isInterestFree?: boolean;
  terms: string[];
  onClick?: () => void;
}

export function BankCard({ bankName, logo, limit, apr, isInterestFree, terms, onClick }: BankCardProps) {
  return (
    <Card 
      className="p-4 cursor-pointer hover:bg-accent/50 transition-colors"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
            {logo ? (
              <img src={logo} alt={bankName} className="w-8 h-8" />
            ) : (
              <span className="text-xs">{bankName.substring(0, 2)}</span>
            )}
          </div>
          <div>
            <h4>{bankName}</h4>
            {isInterestFree && (
              <Badge variant="secondary" className="mt-1">
                Faizsiz
              </Badge>
            )}
          </div>
        </div>
        <div className="text-right">
          <p className="text-muted-foreground text-sm">Limit</p>
          <p className="text-primary">{limit}</p>
        </div>
      </div>
      
      {apr && !isInterestFree && (
        <p className="text-sm text-muted-foreground mb-2">
          İllik faiz: {apr}
        </p>
      )}
      
      <div className="flex gap-2 flex-wrap">
        {terms.map((term) => (
          <Badge key={term} variant="outline" className="text-xs">
            {term} ay
          </Badge>
        ))}
      </div>
    </Card>
  );
}
